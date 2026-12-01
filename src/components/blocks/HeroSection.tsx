import { Link } from "@tanstack/react-router"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/layout/Container"
import { SITE_CONFIG } from "@/lib/config"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background to-muted py-16 sm:py-20 md:py-28">
      <Container className="flex flex-col items-center text-center">
        <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          Connect with Independent Professionals
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          {SITE_CONFIG.tagline}
        </p>
        <p className="mt-4 max-w-2xl text-base text-muted-foreground">
          Building a collaborative network of specialized businesses and entrepreneurs working together to deliver
          expert solutions in property management, compliance, financial administration, and more.
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Link to="/contact">
            <Button size="lg" className="gap-2">
              Get Started <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link to="/services">
            <Button size="lg" variant="outline">
              Explore Services
            </Button>
          </Link>
        </div>
      </Container>
    </section>
  )
}
