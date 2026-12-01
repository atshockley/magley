import { Link } from "@tanstack/react-router"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Container } from "@/components/layout/Container"
import { Button } from "@/components/ui/button"
import { SITE_CONFIG } from "@/lib/config"
import * as Icons from "lucide-react"
import type { LucideIcon } from "lucide-react"

export function ServiceCategories() {
  return (
    <section className="border-t border-border py-16 sm:py-20">
      <Container>
        <div className="text-center">
          <h2 className="font-heading text-3xl font-bold sm:text-4xl">Our Services</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Comprehensive solutions across property management, compliance, financial administration, and more.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {SITE_CONFIG.serviceCategories.map((category) => {
            // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
            const IconComponent = (Icons[category.icon as keyof typeof Icons] ?? Icons.Briefcase) as LucideIcon
            return (
              <Card key={category.id} className="flex flex-col hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-primary/10 p-2">
                      <IconComponent className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{category.name}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col">
                  <CardDescription className="mb-4 flex-1">
                    {category.description}
                  </CardDescription>
                  <Link to="/services">
                    <Button variant="ghost" size="sm" className="w-full">
                      Learn More
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="mt-12 text-center">
          <Link to="/services">
            <Button size="lg" variant="outline">
              View All Services
            </Button>
          </Link>
        </div>
      </Container>
    </section>
  )
}
