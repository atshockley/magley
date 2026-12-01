/**
 * Site-wide configuration and business information
 * Centralized source for content, contact details, and metadata
 */

export const SITE_CONFIG = {
  name: "Independent Contractor Solutions",
  tagline: "One Network. One Vision. One Common Goal.",
  description:
    "Connect with a collaborative network of independent businesses, entrepreneurs, and professionals offering specialized services in property management, compliance, financial administration, and more.",
  url: "https://independentcontractorsolutions.com",

  // Contact information
  contact: {
    phone: "513-509-2948",
    email: "pmkevinjones@gmail.com",
    // Service areas
    serviceAreas: ["Cincinnati", "Dayton", "Oxford", "Indianapolis"],
  },

  // Team information
  team: [
    {
      name: "Kevin Magley-Jones",
      role: "Founder & Network Lead",
      bio: "Kevin brings strategic vision and relationship-building expertise to connect independent professionals and create shared opportunities.",
      // image: "/images/kevin.jpg", // To be provided by owner
    },
    {
      name: "Natalie Byrd",
      credentials: "HCCP",
      role: "Compliance & Asset Management Specialist",
      bio: "Natalie specializes in HUD file compliance, tax credit audits, and asset management with deep expertise in housing regulations and property operations.",
      // image: "/images/natalie.jpg", // To be provided by owner
    },
  ],

  // Business credentials and claims
  credentials: {
    combinedExperience: "30+ years",
    combinedExperienceNote:
      "Combined compliance and asset management experience (verify exact attribution before publishing)",
    awards: [
      {
        title: "2017 Turn Around Property of the Year",
        note: "Confirm awarding organization and exact recipient before publication",
      },
    ],
  },

  // Service categories - organized by customer need
  serviceCategories: [
    {
      id: "property-leasing",
      name: "Property, Leasing & Operations",
      icon: "Building2",
      description:
        "Complete support for property management, leasing, and operations.",
      services: [
        "Marketing and leasing support",
        "Open houses and property tours",
        "Asset management support and consulting",
        "Property operations support and solutions",
        "Lease administration and renewals",
        "Tenant communication and follow-up",
        "Expense tracking and reporting",
      ],
    },
    {
      id: "compliance",
      name: "Compliance & Housing Expertise",
      icon: "CheckCircle2",
      description:
        "Specialized compliance consulting and audit support for housing providers.",
      services: [
        "HUD file compliance",
        "Tax Credit OHFA file reviews",
        "Shop reports and audits",
        "Compliance consulting",
        "Training: customer service and fair housing",
      ],
    },
    {
      id: "financial",
      name: "Financial & Administrative Support",
      icon: "DollarSign",
      description:
        "Bookkeeping, financial reporting, and administrative services for small businesses.",
      services: [
        "Budgeting and financial reports",
        "Basic bookkeeping for small businesses",
        "Payroll assistance and reporting",
        "Invoice and bill management",
        "Administrative support and data entry",
      ],
    },
    {
      id: "other",
      name: "Additional Capabilities",
      icon: "Briefcase",
      description:
        "Specialized services including credit recovery, collections, and staffing.",
      services: [
        "Credit recovery",
        "Rent collections",
        "Staffing and head hunting",
        "Consulting",
        "Marketing support",
      ],
    },
  ],

  // Legal/metadata
  legal: {
    privacyPolicyUrl: "/privacy", // To be created
    termsUrl: "/terms", // To be created
  },
}

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
]
