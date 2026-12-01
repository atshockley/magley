# Project Agent Guidance

## Project Mission
Build a polished, professional, modern website for the business represented by the supplied notes and references. The site should communicate expertise, trust, practical solutions, professionalism, and the company's ability to connect people and businesses with useful services and opportunities. It must support lead generation—not merely serve as a static brochure.

The website will be deployed to **Vercel**. Development will begin from an existing **shadcn-based template** and use the **TanStack ecosystem where appropriate**.

## Source-of-Truth Business Context
Use the information below as source material. Do not invent credentials, service guarantees, business history, coverage, client types, or claims. If information is uncertain, flag it for confirmation or use clearly marked placeholder content during development.

### Business philosophy and positioning supplied by the owner
- The business is building a collaborative network of independent businesses, entrepreneurs, and professionals.
- The vision emphasizes vertical integration, relationships, referrals, hard work, shared opportunities, and qualified specialists.
- The business does not intend to do everything in-house; it seeks relationships with reputable businesses that specialize in their fields.
- Values stated in the source material: word-of-mouth and relationship-driven business; referrals that benefit participants; vertical integration and shared opportunities; independent companies working together; profitability, accountability, and professionalism; protecting reputations and delivering results.
- The stated aspiration is that businesses in the network create opportunities for one another and grow together.
- Source slogan/positioning language includes: “One Network. One Vision. One Common Goal.” and “One network. Multiple businesses. Shared opportunities. One common goal.” This language may be adapted or refined as branding is developed.

### People and credibility information supplied
- Kevin Magley-Jones
- Natalie Byrd, HCCP
- The materials claim **over 30 years of combined compliance and asset management experience**. Confirm the exact claim and attribution before publishing.
- Natalie Byrd's materials state that she completed the Hondros College Real Estate Program. Confirm exact wording before publication.
- Materials state a 2017 “Turn Around Property of the Year” award. Confirm awarding organization, award name, and recipient before publication.
- References are reportedly available. Confirm before presenting this as a current claim.

### Services mentioned in the source material
Organize these services into clear, customer-oriented categories. Avoid presenting an unstructured wall of service names.

**Property, leasing, and operations**
- Marketing and leasing support
- Open houses and property tours
- Asset management support/consulting
- Property operations support/solutions
- Lease administration and renewals
- Tenant communication and follow-up
- Expense tracking and reporting

**Compliance and housing-related expertise**
- HUD file compliance
- Tax Credit OHFA file reviews
- Shop reports and audits
- Compliance consulting
- Training related to customer service and fair housing

**Financial and administrative support**
- Budgeting and financial reports
- Basic bookkeeping for small businesses
- Payroll assistance and reporting
- Invoice and bill management
- Administrative support and data entry

**Other capabilities mentioned**
- Credit recovery
- Rent collections
- Staffing and head hunting
- Consulting
- Marketing

Do not imply that all services are offered in all locations, that the company is licensed for any service requiring a license, or that a service has a specific regulatory status unless confirmed.

### Service area supplied
- Cincinnati
- Dayton
- Oxford
- Indianapolis

Confirm service-area coverage by service before making detailed coverage promises.

### Contact information supplied in the reference materials
- Phone: **513-509-2948**
- Email: **pmkevinjones@gmail.com**
- Website/domain shown in reference: **IndependentContractorSolutions.com**

Treat these as supplied reference details; verify ownership, spelling, preferred public contact details, and domain status before launch. The lead requirement is explicit: inquiries should reach the business owner's **email and cell phone**. Do not assume the email/phone notification mechanism or credentials; determine and implement an appropriate production solution.

### Testing vs. Production Email/SMS Destinations
**IMPORTANT FOR PHASE 2 IMPLEMENTATION:**

During development and testing, lead form submissions should be routed to:
- **Email:** pulpfuture.com (test inbox)
- **SMS:** 513-783-5756 (developer test phone)

When ready to deploy to production, switch to Kevin's actual contact information:
- **Email:** pmkevinjones@gmail.com (or preferred production email)
- **Phone:** 513-509-2948 (confirmed production SMS destination)

**Implementation approach:**
1. Use environment variables to control routing: `LEAD_EMAIL` and `LEAD_PHONE`
2. Set test values in `.env.local` for development
3. Set production values in Vercel environment variables before launch
4. Never hardcode email/phone addresses; always read from environment
5. Clearly document the switch from test to production in deployment checklist

**Before production deployment, verify:**
- [ ] `LEAD_EMAIL` is set to Kevin's production email
- [ ] `LEAD_PHONE` is set to Kevin's production phone (513-509-2948)
- [ ] SendGrid is configured with production API key
- [ ] Twilio is configured with production credentials
- [ ] Test a lead submission to confirm delivery to production addresses

## Content and Brand Direction
The reference images are **content sources only**, not design requirements. Extract relevant business information, but do not copy their flyer layouts, typography, color scheme, logo treatment, slogans, visual clutter, or overall design.

Branding, naming, colors, typography, logo, and marketing copy may be redesigned. Do not treat the current flyer identity as final or immutable.

Design goal: a clean, contemporary, credible professional-services brand with intentional visual hierarchy, excellent readability, a strong sense of expertise, and a warm human presence. The website should feel established and trustworthy without appearing dated or overly corporate.

Prefer:
- Thoughtful whitespace and consistent spacing
- Strong typographic hierarchy
- Restrained, purposeful color
- High-quality and relevant imagery
- Clear navigation and concise copy
- Useful, accessible interactions
- Responsive layouts designed for mobile as well as desktop
- A distinctive brand identity rather than a generic template appearance

Avoid:
- Flyer-like layouts and overcrowded content
- Excessive badges, icons, decorative borders, or ornamental effects
- Heavy metallic/gold effects or gradients unless justified by a deliberate brand system
- Generic stock-photo-heavy presentation
- Common AI-generated website clichés
- Unnecessary animation or motion
- Large, unstructured lists of every service on the homepage
- Fake testimonials, fabricated statistics, invented clients, or unsupported claims

Do not finalize branding before reviewing the business content and considering a cohesive direction. Use real business/people imagery supplied or approved by the owner; do not invent portraits or imply stock people are the owners.

## Design and UI System
- Establish a coherent design system: color tokens, typography, spacing, radii, borders, shadows, and responsive behavior.
- Use semantic design tokens and theme variables rather than scattering raw values throughout components.
- Keep visual consistency across pages, navigation, forms, buttons, cards, and calls to action.
- Make primary actions visually obvious and secondary actions appropriately quiet.
- Prioritize clarity and conversion over decorative complexity.
- Use a consistent icon system. Icons should support meaning and never replace clear text labels.
- Make the design accessible: adequate contrast, readable type sizes, keyboard navigation, visible focus states, reduced-motion support, semantic structure, and properly labeled controls.

## shadcn Ecosystem Guidance
Treat **shadcn as a broad component, pattern, block, and design ecosystem—not merely the components already installed in the template**.

Before creating custom UI:
1. Inspect the project's current shadcn configuration, installed components, theme, and conventions.
2. Consult the broader shadcn documentation/ecosystem for relevant components, blocks, examples, composition patterns, and accessibility approaches.
3. Determine whether an appropriate shadcn component or pattern can be added or adapted.
4. Prefer shadcn foundations and conventions when they are a good fit, but customize them to meet the project's design requirements.
5. Do not install or add components indiscriminately; only add what the implementation needs.
6. Avoid reimplementing existing component functionality without a clear reason.
7. Do not allow the finished site to look like an unmodified shadcn demo. Components are a foundation, not the brand.

Use existing installed components first when they are suitable; add or adapt ecosystem components when useful. Preserve accessibility and maintain consistent variants and styling.

## Technology and Framework Rules
- First inspect the actual starter template, framework, dependency versions, scripts, configuration, and existing code. Do not assume a framework or replace the template's architecture without a strong reason.
- Use TypeScript when supported by the template. Prefer precise types and avoid unnecessary `any`.
- Use the existing styling system and its conventions; do not introduce competing styling approaches without justification.
- Deployment target is Vercel. Consider build, runtime, environment-variable, asset, and deployment constraints as implementation decisions are made.
- Use TanStack libraries where they provide a meaningful benefit and are compatible with the chosen framework/template. Evaluate relevant tools such as:
  - TanStack Query for server state, fetching, caching, and mutations
  - TanStack Form for complex forms and form state when appropriate
  - TanStack Table for tabular/structured data when appropriate
  - TanStack Router only when appropriate for the framework and existing routing architecture
  - Other TanStack tools when they materially improve the implementation
- Do not add TanStack libraries merely to check a box. Avoid duplicating capabilities already provided by the framework or an existing dependency. Make a brief, reasoned technology choice when the choice materially affects architecture.
- Never replace an established routing or data architecture solely to use a library. For example, evaluate framework-native routing when working in a framework that provides it.
- Avoid unnecessary dependencies. For each added dependency, have a clear use case and verify compatibility.

## Architecture and Code Organization
Respect the template's existing architecture when it is sound. Adapt rather than perform a wholesale rewrite.

Maintain clear boundaries between:
- Routes/pages and page-level composition
- Shared layouts and navigation
- Reusable UI primitives
- Business/domain-specific components
- Data/configuration/content
- Utilities and hooks
- Server-only code and client-side code, where the framework distinguishes them

Architecture principles:
- Organize code around responsibilities and domain boundaries, not arbitrary abstractions.
- Keep components focused and reasonably sized.
- Extract reusable components when there is genuine reuse or a meaningful shared responsibility.
- Avoid both duplication and premature abstraction.
- Avoid “god components,” giant files, tangled state, and deeply nested conditional rendering.
- Use clear naming and predictable file organization.
- Centralize repeated business content/configuration when this makes it easier to maintain.
- Keep data, presentation, and business logic appropriately separated.
- Prefer simple, readable solutions over cleverness.
- Do not create elaborate enterprise architecture for a small business website.

## Website Information Architecture and UX
The following is an initial direction, not a rigid sitemap. Use the content and user goals to decide whether sections belong on one page or separate pages.

Potential pages/sections:
- Home: positioning, overview of capabilities, credibility, approach, service area, and strong lead-generation CTA
- Services: organized service categories and clear descriptions
- About: people, experience, qualifications, business philosophy, and network approach
- Network/Partners: explain collaborative relationships, referrals, and shared opportunities if the owner confirms this is a public-facing business objective
- Contact: inquiry form and direct contact information

The homepage should quickly communicate:
1. Who the business is
2. What it does
3. Who it helps (confirm target audiences rather than inventing them)
4. Why it is credible
5. How visitors can contact it

Keep navigation clear and restrained. Do not create pages simply to increase page count.

## Lead Generation and Contact Requirements
Lead generation is a primary website objective.
- Provide an easy-to-find contact path and clear calls to action.
- Make the supplied phone number tap-to-call on mobile when verified.
- Display the verified email address in an accessible way.
- Provide a professional inquiry form with fields appropriate to the finalized business needs. Possible fields include name, email, phone, organization, service of interest, and message; do not collect unnecessary personal data.
- Validate input on both client and server where appropriate.
- Form submission must perform a real action. Never present a nonfunctional form as complete.
- Lead notifications must reach the business owner's email and cell phone, as requested. Select an appropriate notification provider/workflow after confirming requirements and credentials; never hardcode secrets.
- Include clear submitting, success, and failure states. Do not falsely show success if delivery/submission failed.
- Consider spam protection, abuse prevention, and rate limiting appropriate to the implementation.
- Handle sensitive contact data responsibly and avoid unnecessary logging.
- If feasible and appropriate, design the lead-processing path so a provider failure does not silently lose an inquiry; make the failure mode visible and documented.
- Do not claim that leads are being delivered to email/SMS until the integration is implemented, configured, and tested.

## Production Quality Requirements

### Accessibility
- Use semantic HTML and appropriate heading hierarchy.
- All form controls must have accessible labels and understandable errors.
- Support keyboard interaction and visible focus states.
- Maintain sufficient color contrast.
- Respect reduced-motion preferences.
- Do not communicate meaning by color alone.

### Responsive behavior
- Design mobile-first and verify common mobile, tablet, and desktop widths.
- Prevent horizontal overflow.
- Ensure navigation, forms, content, cards, images, and CTAs work on touch devices.
- Do not merely shrink desktop layouts; consider mobile composition intentionally.

### SEO and content
- Use appropriate page titles and metadata.
- Use descriptive headings and semantic page structure.
- Provide appropriate image alt text; decorative images should not create unnecessary screen-reader noise.
- Ensure content is original, accurate, useful, and based on confirmed business information.
- Avoid keyword stuffing and unsupported SEO claims.

### Performance
- Optimize image dimensions, formats, loading, and delivery.
- Avoid unnecessary client-side JavaScript and client components where the framework supports server rendering.
- Avoid unnecessary network requests, expensive effects, and duplicate dependencies.
- Keep Core Web Vitals and real-world performance in mind.

### Security and privacy
- Keep secrets and credentials in environment variables or the appropriate secure configuration mechanism.
- Never commit secrets.
- Validate and sanitize data at appropriate boundaries.
- Use secure, production-appropriate integrations.
- Collect only data necessary for the business purpose.

### Quality checks
- Use the project's existing lint, type-check, test, and build scripts.
- Fix relevant errors rather than suppressing or ignoring them without justification.
- Verify the production build before considering work complete when practical.
- Check important pages and interactions for responsive and accessibility issues.
- Do not claim tests, lint, type checking, or builds passed unless they were actually run and passed.

## Agent Workflow
### Before making changes
1. Inspect the repository and starter template.
2. Read existing project instructions and conventions.
3. Inspect framework, dependencies, package scripts, routing, styling, theme, and shadcn setup.
4. Identify existing components and functionality that can be reused.
5. Review the relevant shadcn ecosystem resources before implementing custom UI.
6. Identify unclear business facts, missing content, integrations, and decisions that materially affect implementation.
7. Summarize a concise implementation plan before large or architectural changes.

### While implementing
- Work incrementally and make focused changes.
- Preserve working existing code unless change is necessary.
- Reuse existing components and project conventions.
- Keep the project buildable and avoid unrelated edits.
- Do not invent business facts, credentials, client testimonials, metrics, or legal claims.
- Use placeholder content only when clearly identified and appropriate for development.
- Explain significant architectural choices briefly.
- Ask for clarification when a missing decision materially affects correctness, business claims, architecture, or integrations; otherwise use a conservative, clearly stated assumption.

### After implementing
1. Review changes for maintainability and consistency.
2. Verify responsive behavior and key interaction states.
3. Check accessibility basics.
4. Run relevant linting, type checking, tests, and build commands available in the repository.
5. Address errors and report any remaining limitations.
6. Summarize what was changed, how it was validated, and what requires owner input or environment configuration.

## Decision-Making Principles
When requirements are unclear, prioritize in this order:
1. Accuracy of business information
2. User/customer clarity
3. Lead-generation effectiveness
4. Accessibility
5. Maintainability
6. Performance
7. Visual quality and brand consistency
8. Simplicity

Do not make the website more complicated than the business needs. Favor a focused, trustworthy, high-quality experience over features that add complexity without clear value.

## Launch Readiness / Owner Confirmation Checklist
Before publishing, confirm:
- [ ] Final business name and preferred brand identity
- [ ] Logo/brand assets or decision to create a new identity
- [ ] Public phone number and email address are correct
- [ ] Domain ownership, DNS, and domain preference are confirmed
- [ ] Services and descriptions are accurate
- [ ] Licenses/credentials and award details are verified where applicable
- [ ] Combined experience claim is confirmed
- [ ] Service area and service-specific coverage are confirmed
- [ ] Owner-approved photographs and biographies
- [ ] Lead form fields and notification destinations
- [ ] Email and SMS notification provider configured and tested
- [ ] Spam protection and abuse controls configured
- [ ] Privacy policy and any required disclosures reviewed
- [ ] Environment variables configured in Vercel
- [ ] Production build and deployment verified
- [ ] Mobile, tablet, and desktop layouts reviewed
- [ ] Accessibility and basic SEO checks completed

---

## Current Project Status
This document establishes initial project guidance based on the business notes and reference images. It is not a substitute for inspecting the actual starter template. The coding agent must inspect the repository before deciding on framework-specific implementation, folder structure, dependencies, routing, data fetching, or deployment configuration.

## Demo Mode and Lightweight Appearance Customization

The initial website may be presented as a demo before the business's final branding decisions are made. A lightweight demo-only appearance customization panel is desirable if it can be implemented without creating a disproportionate amount of complexity.

### Goal
Allow the presenter to demonstrate alternative visual identities live without building a full admin system, CMS, authentication flow, or backend configuration service.

### Suggested scope
- A clearly identified demo-only control (for example, `Customize Demo`) that opens an accessible shadcn Sheet/Drawer or similarly appropriate panel.
- A small set of curated theme presets that change the site's semantic design tokens, such as primary/accent colors, backgrounds, foregrounds, borders, and other theme variables as needed.
- Limited custom color controls, if they can be implemented cleanly.
- A logo preview/upload control for demo purposes, with a clear reset/default action.
- Optional limited typography presets only if they can be implemented simply and do not require excessive dependencies or font-loading complexity.
- A reset action that returns the demo to its default appearance.
- Persist demo choices locally in the browser if useful for presentation continuity (for example, local storage); do not create a backend persistence requirement for this feature.

### Architecture and implementation constraints
- Keep this feature lightweight and isolated. Do not build a real admin dashboard, authentication, permissions, CMS, database, or server-side branding configuration for the demo customization feature.
- Use centralized semantic theme tokens/CSS variables so changing a preset updates the site consistently. Do not scatter conditional color values across components.
- Keep demo customization state and behavior separate from business content and production lead-processing logic.
- Treat uploaded logo/image files as local demo previews only unless a real storage requirement is later approved. Clearly communicate that demo uploads are not permanently saved or published.
- Ensure theme controls are accessible, keyboard-operable, labeled, and responsive.
- Make the panel easy to disable or remove before production launch, and ensure the public production experience does not accidentally expose demo controls.
- Avoid turning every design property into a control. Prioritize a few high-impact choices that are useful during a presentation.
- If the feature's complexity begins to grow beyond these boundaries, recommend simplifying or removing it rather than expanding into an admin system.

This is an optional demo affordance, not a requirement to build a full customization platform. Evaluate it against the current template and implement only a maintainable, proportionate version.
