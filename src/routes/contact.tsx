import { createFileRoute } from "@tanstack/react-router"
import { Container } from "@/components/layout/Container"
import { ContactForm } from "@/components/forms/ContactForm"
import { Card, CardContent } from "@/components/ui/card"
import { SITE_CONFIG } from "@/lib/config"
import { Mail, Phone, MapPin, Clock } from "lucide-react"

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      {
        title: "Contact Us | Independent Contractor Solutions",
      },
      {
        name: "description",
        content: "Get in touch with Independent Contractor Solutions. Send us an inquiry or call us directly.",
      },
    ],
  }),
})

function ContactPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="border-b border-border bg-muted/40 py-12 sm:py-16">
        <Container>
          <div className="text-center">
            <h1 className="font-heading text-4xl font-bold sm:text-5xl">Get in Touch</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Ready to work together? Contact us and let's discuss how we can help.
            </p>
          </div>
        </Container>
      </section>

      {/* Contact Section */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-12 md:grid-cols-3">
            {/* Contact Info Cards */}
            <div className="md:col-span-1 space-y-6">
              {/* Phone */}
              <Card>
                <CardContent className="flex gap-4 pt-6">
                  <Phone className="h-6 w-6 flex-shrink-0 text-primary" />
                  <div>
                    <h3 className="font-semibold">Phone</h3>
                    <a
                      href={`tel:${SITE_CONFIG.contact.phone}`}
                      className="mt-1 text-sm text-primary hover:underline"
                    >
                      {SITE_CONFIG.contact.phone}
                    </a>
                  </div>
                </CardContent>
              </Card>

              {/* Email */}
              <Card>
                <CardContent className="flex gap-4 pt-6">
                  <Mail className="h-6 w-6 flex-shrink-0 text-primary" />
                  <div>
                    <h3 className="font-semibold">Email</h3>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="mt-1 text-sm text-primary hover:underline break-all"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  </div>
                </CardContent>
              </Card>

              {/* Service Areas */}
              <Card>
                <CardContent className="flex gap-4 pt-6">
                  <MapPin className="h-6 w-6 flex-shrink-0 text-primary" />
                  <div>
                    <h3 className="font-semibold">Service Areas</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {SITE_CONFIG.contact.serviceAreas.join(", ")}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Response Time */}
              <Card>
                <CardContent className="flex gap-4 pt-6">
                  <Clock className="h-6 w-6 flex-shrink-0 text-primary" />
                  <div>
                    <h3 className="font-semibold">Response Time</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      We typically respond within 24 business hours.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="md:col-span-2">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
