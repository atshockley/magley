import { createFileRoute } from "@tanstack/react-router"
import { HeroSection } from "@/components/blocks/HeroSection"
import { ServiceCategories } from "@/components/blocks/ServiceCategories"
import { CredibilitySection } from "@/components/blocks/CredibilitySection"
import { CTASection } from "@/components/blocks/CTASection"

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      {
        name: "description",
        content:
          "Connect with Independent Contractor Solutions for expert services in property management, compliance, financial administration, and more.",
      },
    ],
  }),
})

function HomePage() {
  return (
    <>
      <HeroSection />
      <ServiceCategories />
      <CredibilitySection />
      <CTASection />
    </>
  )
}
