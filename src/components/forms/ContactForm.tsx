import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { SITE_CONFIG } from "@/lib/config"
import { Mail, Loader2, CheckCircle2, AlertCircle } from "lucide-react"

type FormState = "idle" | "submitting" | "success" | "error"

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle")
  const [errorMessage, setErrorMessage] = useState("")

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    serviceInterest: "",
    message: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setState("submitting")
    setErrorMessage("")

    try {
      // Validate required fields
      if (!formData.name.trim()) {
        throw new Error("Name is required")
      }
      if (!formData.email.trim()) {
        throw new Error("Email is required")
      }
      if (!formData.phone.trim()) {
        throw new Error("Phone is required")
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(formData.email)) {
        throw new Error("Please enter a valid email address")
      }

      // Send to API
      const response = await fetch("/api/send-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.message || "Failed to submit form. Please try again.")
      }

      setState("success")
      setFormData({
        name: "",
        email: "",
        phone: "",
        organization: "",
        serviceInterest: "",
        message: "",
      })

      // Reset success state after 5 seconds
      setTimeout(() => setState("idle"), 5000)
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "An unexpected error occurred")
      setState("error")
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Send us an Inquiry</CardTitle>
        <CardDescription>Tell us about your needs. We'll get back to you soon.</CardDescription>
      </CardHeader>
      <CardContent>
        {state === "success" ? (
          <div className="rounded-lg bg-green-50 dark:bg-green-950 p-4 flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-green-900 dark:text-green-100">Message sent!</h3>
              <p className="text-sm text-green-800 dark:text-green-200 mt-1">
                Thank you for reaching out. We'll be in touch shortly.
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {state === "error" && (
              <div className="rounded-lg bg-red-50 dark:bg-red-950 p-4 flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-red-900 dark:text-red-100">Error</h3>
                  <p className="text-sm text-red-800 dark:text-red-200 mt-1">{errorMessage}</p>
                </div>
              </div>
            )}

            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="name">Name *</Label>
              <Input
                id="name"
                name="name"
                type="text"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                disabled={state === "submitting"}
                required
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={handleChange}
                disabled={state === "submitting"}
                required
              />
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label htmlFor="phone">Phone *</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                placeholder="(513) 509-2948"
                value={formData.phone}
                onChange={handleChange}
                disabled={state === "submitting"}
                required
              />
            </div>

            {/* Organization */}
            <div className="space-y-2">
              <Label htmlFor="organization">Organization</Label>
              <Input
                id="organization"
                name="organization"
                type="text"
                placeholder="Your company name"
                value={formData.organization}
                onChange={handleChange}
                disabled={state === "submitting"}
              />
            </div>

            {/* Service Interest */}
            <div className="space-y-2">
              <Label htmlFor="serviceInterest">Service of Interest</Label>
              <select
                id="serviceInterest"
                name="serviceInterest"
                value={formData.serviceInterest}
                onChange={handleChange}
                disabled={state === "submitting"}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
              >
                <option value="">Select a service...</option>
                {SITE_CONFIG.serviceCategories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Message */}
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                name="message"
                placeholder="Tell us more about your needs..."
                value={formData.message}
                onChange={handleChange}
                disabled={state === "submitting"}
              />
            </div>

            {/* Submit Button */}
            <Button type="submit" size="lg" className="w-full gap-2" disabled={state === "submitting"}>
              {state === "submitting" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Mail className="h-4 w-4" />
                  Send Inquiry
                </>
              )}
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  )
}
