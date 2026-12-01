import { Link } from "@tanstack/react-router"
import { NAV_LINKS } from "@/lib/config"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <nav className="flex h-16 items-center justify-between">
          {/* Logo / Brand */}
          <Link
            to="/"
            className="flex items-center gap-2 font-heading text-xl font-bold text-foreground hover:opacity-80"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded bg-primary text-primary-foreground">
              ICS
            </div>
            <span className="hidden sm:inline">ICS</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="rounded px-3 py-2 text-sm font-medium text-foreground hover:bg-muted"
                activeProps={{
                  className: "bg-muted",
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="flex gap-2">
            <Link to="/contact">
              <Button size="sm" variant="default">
                Get Started
              </Button>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}
