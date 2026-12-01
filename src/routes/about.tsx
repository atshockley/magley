import { createFileRoute } from "@tanstack/react-router"
import { Container } from "@/components/layout/Container"
import { Card, CardContent } from "@/components/ui/card"
import { SITE_CONFIG } from "@/lib/config"
import { Award, Users, Target } from "lucide-react"

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      {
        title: "About Us | Independent Contractor Solutions",
      },
      {
        name: "description",
        content:
          "Learn about Independent Contractor Solutions, our team, our experience, and our collaborative approach to business.",
      },
    ],
  }),
})

function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="border-b border-border bg-muted/40 py-12 sm:py-16">
        <Container>
          <div className="text-center">
            <h1 className="font-heading text-4xl font-bold sm:text-5xl">About Us</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Building relationships, delivering results, creating opportunities.
            </p>
          </div>
        </Container>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="font-heading text-3xl font-bold">Our Philosophy</h2>
              <p className="mt-4 text-muted-foreground">
                Independent Contractor Solutions operates on a simple belief: when independent businesses and
                professionals work together, everyone wins. We're not trying to do everything ourselves. Instead, we
                build relationships with vetted specialists who excel in their fields.
              </p>
              <p className="mt-4 text-muted-foreground">
                By fostering collaboration, referrals, and shared opportunities, we create a network where businesses
                grow together and clients receive expert solutions tailored to their needs.
              </p>
            </div>

            <div className="space-y-6">
              <Card>
                <CardContent className="flex gap-4 pt-6">
                  <Target className="h-6 w-6 flex-shrink-0 text-primary" />
                  <div>
                    <h3 className="font-semibold">Our Goal</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      One network. One vision. One common goal—serving our clients with expertise, professionalism,
                      and accountability.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex gap-4 pt-6">
                  <Users className="h-6 w-6 flex-shrink-0 text-primary" />
                  <div>
                    <h3 className="font-semibold">Our Network</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      We partner with independent businesses and specialized professionals across multiple
                      disciplines.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex gap-4 pt-6">
                  <Award className="h-6 w-6 flex-shrink-0 text-primary" />
                  <div>
                    <h3 className="font-semibold">Our Values</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Word-of-mouth trust, professionalism, accountability, shared opportunities, and results that
                      matter.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </Container>
      </section>

      {/* Team Section */}
      <section className="border-t border-border bg-muted/40 py-16 sm:py-20">
        <Container>
          <div className="text-center">
            <h2 className="font-heading text-3xl font-bold">Our Team</h2>
            <p className="mt-2 text-muted-foreground">
              Experienced leaders guiding our network and your success.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {SITE_CONFIG.team.map((member) => (
              <Card key={member.name}>
                <CardContent className="pt-6">
                  <div className="text-center">
                    {/* Placeholder avatar */}
                    <div className="mx-auto h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center">
                      <div className="text-2xl font-bold text-primary">
                        {member.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                    </div>
                    <h3 className="mt-4 font-heading text-xl font-bold">{member.name}</h3>
                    {member.credentials && (
                      <p className="text-sm font-semibold text-primary">{member.credentials}</p>
                    )}
                    <p className="mt-1 text-sm font-medium text-foreground">{member.role}</p>
                    <p className="mt-3 text-sm text-muted-foreground">{member.bio}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Experience & Credentials */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="text-center">
            <h2 className="font-heading text-3xl font-bold">Experience & Credentials</h2>
          </div>

          <div className="mt-12 max-w-2xl mx-auto space-y-6">
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-heading text-xl font-bold text-primary">
                  {SITE_CONFIG.credentials.combinedExperience}
                </h3>
                <p className="mt-2 text-muted-foreground">
                  Combined compliance and asset management experience across the network.
                </p>
              </CardContent>
            </Card>

            {SITE_CONFIG.credentials.awards.map((award, idx) => (
              <Card key={idx}>
                <CardContent className="pt-6">
                  <h3 className="font-semibold flex items-center gap-2">
                    <Award className="h-4 w-4 text-primary" />
                    {award.title}
                  </h3>
                  <p className="mt-2 text-xs text-muted-foreground italic">{award.note}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
