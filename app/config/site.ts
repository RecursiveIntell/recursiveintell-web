export const site = {
  name: "RecursiveIntell",
  url: "https://recursiveintell.com",
  description:
    "AI consulting, automation and custom software for small businesses in North Alabama and remote teams. Explore Josh Stevenson’s engineering work, demos and pricing.",
} as const;

// Single owner for every public website contact and mailto destination.
export const contactEmail = "josh@recursiveintell.com" as const;

export const contact = {
  name: "Josh Stevenson",
  role: "Founder / AI Systems Engineer",
  email: contactEmail,
  phoneDisplay: "(256) 470-2816",
  phoneHref: "tel:+12564702816",
  textHref:
    "sms:+12564702816?&body=Hi%20Josh%2C%20I%20want%20to%20talk%20about%20a%20repeated%20task%20or%20AI%20system.",
  careerHref: `mailto:${contactEmail}?subject=Engineering%20role%20for%20Josh%20Stevenson`,
  introHref: `mailto:${contactEmail}?subject=RecursiveIntell%20project%20inquiry&body=The%20task%20or%20system%3A%20%0AWho%20uses%20it%3A%20%0AWhat%20happens%20today%3A%20%0AWhat%20a%20useful%20result%20would%20look%20like%3A%20`,
} as const;

export const businessNavigation = [
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/pricing", label: "Pricing" },
] as const;

export const navigationGroups = [
  {
    label: "Resources",
    links: [
      ["/demos", "Interactive demos"],
      ["/tools", "Free tools"],
      ["/guides", "Business guides"],
      ["/how-we-work", "How we work"],
      ["/compare", "Compare options"],
      ["/integrations", "Software connections"],
      ["/data-and-ownership", "Data & ownership"],
      ["/faq", "Common questions"],
    ],
  },
  {
    label: "Engineering",
    links: [
      ["/work", "Selected work"],
      ["/research", "Public research"],
      ["/systems", "Systems"],
      ["/evidence", "Evidence"],
      ["/services/technical", "Technical consulting"],
      ["/portfolio", "Public repositories"],
      ["/ares", "Ares"],
      ["/mnemes", "Mnemes"],
      ["/workshop", "Circuit Workshop"],
      ["/about", "About RecursiveIntell"],
      ["/josh", "Meet Josh"],
    ],
  },
] as const;
