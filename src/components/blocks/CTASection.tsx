import { Link } from "@tanstack/react-router"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/layout/Container"
import { ArrowRight } from "lucide-react"

export function CTASection() {
  return (
    <section className="border-t border-border bg-primary/5 py-16 sm:py-20">
      <Container className="text-center">
        <h2 className="font-heading text-3xl font-bold sm:text-4xl">Ready to Get Started?</h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Contact us today to discuss how we can help your business thrive.
        </p>
        <div className="mt-8 flex justify-center">
          <Link to="/contact">
            <Button size="lg" className="gap-2">
              Send us an Inquiry <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </Container>
    </section>
  )
}
