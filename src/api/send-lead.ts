/**
 * Lead submission handler with SendGrid email and Twilio SMS notifications
 * This is a Vercel serverless function.
 *
 * Required environment variables:
 * - LEAD_EMAIL: destination email address
 * - LEAD_PHONE: destination phone number (E.164 format, e.g., +15135092948)
 * - SENDGRID_API_KEY: SendGrid API key
 * - SENDGRID_FROM_EMAIL: sender email address
 * - TWILIO_ACCOUNT_SID: Twilio account ID
 * - TWILIO_AUTH_TOKEN: Twilio auth token
 * - TWILIO_PHONE_NUMBER: Twilio phone number (E.164 format)
 */

import { checkRateLimit, getClientIp } from '../lib/rate-limit'

// Type-safe SendGrid import
type SendGridMailService = any

// Store loaded instances
let sgMailInstance: SendGridMailService | null = null

/**
 * Get SendGrid mail service instance
 */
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

/**
 * Get Twilio client instance
 */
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

interface LeadFormData {
  name: string
  email: string
  phone: string
  organization?: string
  serviceInterest?: string
  message?: string
}

interface ValidationError {
  field: string
  message: string
}

/**
 * Validate lead form data
 */
function validateFormData(data: unknown): {
  valid: boolean
  errors: ValidationError[]
  data?: LeadFormData
} {
  if (!data || typeof data !== 'object') {
    return {
      valid: false,
      errors: [{ field: 'body', message: 'Invalid request body' }],
    }
  }

  const form = data as Record<string, unknown>
  const errors: ValidationError[] = []

  // Required fields
  const nameValue = form.name
  if (typeof nameValue !== 'string' || !nameValue.trim()) {
    errors.push({ field: 'name', message: 'Name is required' })
  }

  const emailValue = form.email
  if (typeof emailValue !== 'string' || !emailValue.trim()) {
    errors.push({ field: 'email', message: 'Email is required' })
  } else {
    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(emailValue)) {
      errors.push({ field: 'email', message: 'Invalid email address' })
    }
  }

  const phoneValue = form.phone
  if (typeof phoneValue !== 'string' || !phoneValue.trim()) {
    errors.push({ field: 'phone', message: 'Phone is required' })
  }

  // Optional fields (just type check if provided)
  if (form.organization && typeof form.organization !== 'string') {
    errors.push({ field: 'organization', message: 'Invalid organization' })
  }

  if (form.serviceInterest && typeof form.serviceInterest !== 'string') {
    errors.push({
      field: 'serviceInterest',
      message: 'Invalid service interest',
    })
  }

  if (form.message && typeof form.message !== 'string') {
    errors.push({ field: 'message', message: 'Invalid message' })
  }

  if (errors.length > 0) {
    return { valid: false, errors }
  }

  return {
    valid: true,
    errors: [],
    data: {
      name: (nameValue as string).trim(),
      email: (emailValue as string).trim(),
      phone: (phoneValue as string).trim(),
      organization:
        typeof form.organization === 'string'
          ? form.organization.trim()
          : undefined,
      serviceInterest:
        typeof form.serviceInterest === 'string'
          ? form.serviceInterest.trim()
          : undefined,
      message:
        typeof form.message === 'string' ? form.message.trim() : undefined,
    },
  }
}

/**
 * Send email via SendGrid
 */
async function sendEmailNotification(
  formData: LeadFormData
): Promise<{ success: boolean; error?: string }> {
  try {
    const sgMail = await getSendGridClient()
    if (!sgMail) {
      console.warn('SendGrid service not available')
      return { success: false, error: 'Email service unavailable' }
    }

    const apiKey = process.env.SENDGRID_API_KEY
    const fromEmail = process.env.SENDGRID_FROM_EMAIL
    const toEmail =
      process.env.LEAD_EMAIL || 'contact@independentcontractorsolutions.com'

    if (!apiKey) {
      console.error('SENDGRID_API_KEY not configured')
      return { success: false, error: 'Email service not configured' }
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

/**
 * Send SMS via Twilio
 */
async function sendSmsNotification(
  formData: LeadFormData
): Promise<{ success: boolean; error?: string }> {
  try {
    const TwilioClient = await getTwilioClient()
    if (!TwilioClient) {
      console.warn('Twilio service not available')
      return { success: false, error: 'SMS service unavailable' }
    }

    const accountSid = process.env.TWILIO_ACCOUNT_SID
    const authToken = process.env.TWILIO_AUTH_TOKEN
    const fromPhone = process.env.TWILIO_PHONE_NUMBER
    const toPhone = process.env.LEAD_PHONE || '+15135092948'

    if (!accountSid || !authToken || !fromPhone) {
      console.error('Twilio credentials not configured')
      return { success: false, error: 'SMS service not configured' }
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

/**
 * Escape HTML to prevent XSS
 */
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

/**
 * Handle POST requests
 */
export async function POST(req: Request) {
  try {
    // Rate limiting
    const clientIp = getClientIp(req)
    if (!checkRateLimit(clientIp)) {
      return Response.json(
        {
          success: false,
          error: 'Too many submissions. Please try again later.',
        },
        { status: 429 }
      )
    }

    // Parse and validate request
    let formData: unknown
    try {
      formData = await req.json()
    } catch {
      return Response.json(
        { success: false, error: 'Invalid request format' },
        { status: 400 }
      )
    }

    const validation = validateFormData(formData)
    if (!validation.valid) {
      return Response.json(
        {
          success: false,
          errors: validation.errors,
        },
        { status: 400 }
      )
    }

    const data = validation.data!

    // Send notifications (don't fail if one fails, but log the error)
    const emailResult = await sendEmailNotification(data)
    const smsResult = await sendSmsNotification(data)

    // Log submission
    console.log('Lead submission processed:', {
      name: data.name,
      email: data.email,
      phone: data.phone,
      timestamp: new Date().toISOString(),
      emailSent: emailResult.success,
      smsSent: smsResult.success,
    })

    // If both failed, return error
    if (!emailResult.success && !smsResult.success) {
      return Response.json(
        {
          success: false,
          error:
            'Failed to process submission. Please try again or contact us directly.',
        },
        { status: 500 }
      )
    }

    // Return success (even if one notification failed)
    return Response.json(
      {
        success: true,
        message:
          'Thank you for your inquiry. We will be in touch shortly with you as soon as possible.',
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Lead submission error:', error)
    return Response.json(
      {
        success: false,
        error: 'An unexpected error occurred. Please try again later.',
      },
      { status: 500 }
    )
  }
}
