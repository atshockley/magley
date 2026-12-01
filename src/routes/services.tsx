import { createFileRoute } from "@tanstack/react-router"
import { Container } from "@/components/layout/Container"
import { Card, CardContent } from "@/components/ui/card"
import { SITE_CONFIG } from "@/lib/config"
import * as Icons from "lucide-react"
import type { LucideIcon } from "lucide-react"

export const Route = createFileRoute("/services")({
  component: ServicesPage,
  head: () => ({
    meta: [
      {
        title: "Services | Independent Contractor Solutions",
      },
      {
        name: "description",
        content:
          "Explore our comprehensive services in property management, compliance, financial administration, and specialized consulting.",
      },
    ],
  }),
})

function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="border-b border-border bg-muted/40 py-12 sm:py-16">
        <Container>
          <div className="text-center">
            <h1 className="font-heading text-4xl font-bold sm:text-5xl">Our Services</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Comprehensive, specialized solutions tailored to your business needs.
            </p>
          </div>
        </Container>
      </section>

      {/* Services Grid */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="space-y-16">
            {SITE_CONFIG.serviceCategories.map((category) => {
              // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
              const IconComponent = (Icons[category.icon as keyof typeof Icons] ?? Icons.Briefcase) as LucideIcon
              return (
                <div key={category.id}>
                  <div className="flex items-center gap-4">
                    <div className="rounded-lg bg-primary/10 p-3">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h2 className="font-heading text-2xl font-bold">{category.name}</h2>
                      <p className="text-muted-foreground">{category.description}</p>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-4 md:grid-cols-2">
                    {category.services.map((service, idx) => (
                      <Card key={idx}>
                        <CardContent className="pt-6">
                          <h3 className="font-semibold">{service}</h3>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Service Area Note */}
          <div className="mt-16 rounded-lg border border-border bg-card p-6">
            <h3 className="font-semibold">Service Areas</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              We serve: {SITE_CONFIG.contact.serviceAreas.join(", ")}.
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              Service availability may vary by location. Contact us to confirm coverage for your specific needs.
            </p>
          </div>
        </Container>
      </section>
    </>
  )
}
