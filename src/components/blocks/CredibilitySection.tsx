import { Card, CardContent } from "@/components/ui/card"
import { Container } from "@/components/layout/Container"
import { SITE_CONFIG } from "@/lib/config"
import { Award } from "lucide-react"

export function CredibilitySection() {
  return (
    <section className="border-t border-border bg-muted/40 py-16 sm:py-20">
      <Container>
        <div className="text-center">
          <h2 className="font-heading text-3xl font-bold sm:text-4xl">Why Partner With Us</h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {/* Experience */}
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-4 font-semibold">Proven Experience</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {SITE_CONFIG.credentials.combinedExperience} of combined compliance and asset management expertise.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Network */}
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <svg
                    className="h-6 w-6 text-primary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.856-1.487M15 10a3 3 0 11-6 0 3 3 0 016 0zM4.318 20H4a2 2 0 01-2-2v-2a6 6 0 0112 0v2a2 2 0 01-2 2h-.318"
                    />
                  </svg>
                </div>
                <h3 className="mt-4 font-semibold">Collaborative Network</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Connect with vetted specialists who work together to solve your challenges.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Results */}
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <svg
                    className="h-6 w-6 text-primary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="mt-4 font-semibold">Focused Results</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Specialized expertise and accountability to deliver measurable outcomes for your business.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Team Callout */}
        <div className="mt-12 rounded-lg border border-border bg-card p-8 text-center">
          <h3 className="font-heading text-2xl font-bold">Meet Our Team</h3>
          <p className="mt-2 text-muted-foreground">
            Kevin Magley-Jones and Natalie Byrd bring together decades of experience to guide your business forward.
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {SITE_CONFIG.team.map((member) => (
              <div key={member.name}>
                <h4 className="font-semibold">{member.name}</h4>
                {member.credentials && (
                  <p className="text-sm text-primary">{member.credentials}</p>
                )}
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
