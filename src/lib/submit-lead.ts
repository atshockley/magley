/**
 * Server-side lead submission handler using TanStack Start server functions
 */

import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'
import { checkRateLimit } from './rate-limit'

type SendGridMailService = any

let sgMailInstance: SendGridMailService | null = null

// eslint-disable-next-line @typescript-eslint/no-require-imports
async function getSendGridClient(): Promise<SendGridMailService | null> {
  if (sgMailInstance) {
    return sgMailInstance
  }

  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports, @typescript-eslint/consistent-type-imports
    const sgMail = require('@sendgrid/mail')
    const MailService = sgMail.MailService
    sgMailInstance = new MailService()
    return sgMailInstance
  } catch (error) {
    console.warn('@sendgrid/mail not installed:', error)
    return null
  }
}

// eslint-disable-next-line @typescript-eslint/no-require-imports
async function getTwilioClient(): Promise<any> {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports, @typescript-eslint/consistent-type-imports
    const twilio = require('twilio')
    return twilio
  } catch (error) {
    console.warn('twilio not installed:', error)
    return null
  }
}

export interface SubmitLeadResponse {
  success: boolean
  error?: string
  message?: string
}

function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  }
  return text.replace(/[&<>"']/g, (char) => map[char])
}

async function sendEmailNotification(formData: z.infer<typeof leadFormValidator>): Promise<{ success: boolean; error?: string }> {
  try {
    const apiKey = process.env.SENDGRID_API_KEY
    const fromEmail = process.env.SENDGRID_FROM_EMAIL
    const toEmail =
      process.env.LEAD_EMAIL || 'contact@independentcontractorsolutions.com'

    // Test mode: log instead of sending if no real API key
    if (!apiKey || apiKey.startsWith('test-')) {
      console.log('📧 [TEST MODE] Email notification:', {
        to: toEmail,
        from: fromEmail || 'noreply@independentcontractorsolutions.com',
        subject: `New Lead Inquiry: ${formData.name}`,
        name: formData.name,
        email: formData.email,
      })
      return { success: true }
    }

    const sgMail = await getSendGridClient()
    if (!sgMail) {
      console.warn('SendGrid service not available')
      return { success: false, error: 'Email service unavailable' }
    }

    sgMail.setApiKey(apiKey)

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">New Lead Inquiry</h2>
        <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Name:</strong> ${escapeHtml(formData.name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(formData.email)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(formData.phone)}</p>
          ${formData.organization ? `<p><strong>Organization:</strong> ${escapeHtml(formData.organization)}</p>` : ''}
          ${formData.serviceInterest ? `<p><strong>Service Interest:</strong> ${escapeHtml(formData.serviceInterest)}</p>` : ''}
          ${formData.message ? `<p><strong>Message:</strong></p><p>${escapeHtml(formData.message).replace(/\n/g, '<br>')}</p>` : ''}
        </div>
        <p style="color: #999; font-size: 12px;">
          Submitted: ${new Date().toISOString()}
        </p>
      </div>
    `

    const msg = {
      to: toEmail,
      from: fromEmail || 'noreply@independentcontractorsolutions.com',
      replyTo: formData.email,
      subject: `New Lead Inquiry: ${formData.name}`,
      html: htmlContent,
    }

    await sgMail.send(msg)
    console.log(`Email sent to ${toEmail} for lead ${formData.name}`)
    return { success: true }
  } catch (error) {
    console.error('SendGrid error:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown email error',
    }
  }
}

async function sendSmsNotification(formData: z.infer<typeof leadFormValidator>): Promise<{ success: boolean; error?: string }> {
  try {
    const accountSid = process.env.TWILIO_ACCOUNT_SID
    const authToken = process.env.TWILIO_AUTH_TOKEN
    const fromPhone = process.env.TWILIO_PHONE_NUMBER
    const toPhone = process.env.LEAD_PHONE || '+15135092948'

    // Test mode: log instead of sending if no real credentials
    if (!accountSid || !authToken || accountSid.startsWith('test-')) {
      console.log('📱 [TEST MODE] SMS notification:', {
        to: toPhone,
        from: fromPhone,
        body: `New Lead: ${formData.name} (${formData.phone}). Service: ${formData.serviceInterest || 'General'}. Email: ${formData.email}`,
      })
      return { success: true }
    }

    const TwilioClient = await getTwilioClient()
    if (!TwilioClient) {
      console.warn('Twilio service not available')
      return { success: false, error: 'SMS service unavailable' }
    }

    const client = TwilioClient(accountSid, authToken)

    const smsBody = `New Lead: ${formData.name} (${formData.phone}). Service: ${formData.serviceInterest || 'General'}. Email: ${formData.email}`

    const message = await client.messages.create({
      body: smsBody,
      from: fromPhone,
      to: toPhone,
    })

    console.log(`SMS sent to ${toPhone} with SID ${message.sid}`)
    return { success: true }
  } catch (error) {
    console.error('Twilio error:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown SMS error',
    }
  }
}

// Define validator using zod
const leadFormValidator = z.object({
  name: z.string().trim().min(1, 'Name is required'),
  email: z.string().trim().email('Invalid email address'),
  phone: z.string().trim().min(1, 'Phone is required'),
  organization: z.string().trim().optional().default(''),
  serviceInterest: z.string().trim().optional().default(''),
  message: z.string().trim().optional().default(''),
})

export const submitLeadForm = createServerFn({ method: 'POST' })
  .validator(leadFormValidator)
  .handler(async (ctx): Promise<SubmitLeadResponse> => {
    try {
      const formData = ctx.data

      const clientIp = 'server-fn'
      
      if (!checkRateLimit(clientIp)) {
        return {
          success: false,
          error: 'Too many submissions. Please try again later.',
        }
      }

      const emailResult = await sendEmailNotification(formData)
      const smsResult = await sendSmsNotification(formData)

      console.log('Lead submission processed:', {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        timestamp: new Date().toISOString(),
        emailSent: emailResult.success,
        smsSent: smsResult.success,
      })

      if (!emailResult.success && !smsResult.success) {
        return {
          success: false,
          error:
            'Failed to process submission. Please try again or contact us directly.',
        }
      }

      return {
        success: true,
        message:
          'Thank you for your inquiry. We will be in touch with you as soon as possible.',
      }
    } catch (error) {
      console.error('Lead submission error:', error)
      return {
        success: false,
        error: error instanceof Error ? error.message : 'An unexpected error occurred.',
      }
    }
  })
