export interface Service {
  id: string;
  label: string;
  shortLabel: string;
  title: string;
  description: string;
  tag: "core" | "new";
  icon: string; // SVG path content
  details: string[];
}

export const services: Service[] = [
  {
    id: "full-stack",
    label: "Full Stack Engineering",
    shortLabel: "Full Stack",
    title: "Full Stack Engineering",
    description:
      "Custom websites and web apps: React and TypeScript front ends connected to real databases and APIs, not a drag-and-drop template.",
    tag: "core",
    icon: "M4 6h16v12H4z M8 10l-2 2 2 2M16 10l2 2-2 2",
    details: [
      "A front end built in React and TypeScript, not a page builder, so it can grow with your business instead of hitting a wall.",
      "A real backend and database behind it when your site needs to do more than display information.",
      "Clean, documented code, so any future developer (including a future hire of yours) can pick it up without guessing.",
    ],
  },
  {
    id: "cloud",
    label: "Cloud Solutions",
    shortLabel: "Cloud",
    title: "Cloud Solutions",
    description:
      "Hosting setup, deployment pipelines, domain and DNS configuration, and performance optimisation.",
    tag: "core",
    icon: "M6 18a4 4 0 010-8 5 5 0 019.6-1.5A4.5 4.5 0 0118.5 18H6z",
    details: [
      "Hosting and deployment configured properly the first time, so your site doesn't slow down as traffic grows.",
      "Domain and DNS setup handled end to end, including connecting your own registered domain.",
      "Performance checked before launch, not left for visitors to discover.",
    ],
  },
  {
    id: "ai",
    label: "AI-Powered Solutions",
    shortLabel: "AI-Powered",
    title: "AI-Powered Solutions",
    description:
      "Chatbots, content or workflow automation, and AI features embedded directly into your site.",
    tag: "new",
    icon: "M12 2v3M12 19v3M2 12h3M19 12h3",
    details: [
      "AI features chosen because they solve a real problem for your visitors or your team, not added for the sake of it.",
      "Chat and enquiry assistants that can answer common questions or capture leads outside business hours.",
      "Workflow automation for repetitive tasks, so time gets spent on the work only a person can do.",
    ],
  },
  {
    id: "staffing",
    label: "Digital Staffing",
    shortLabel: "Digital Staffing",
    title: "Digital Staffing",
    description:
      "Ongoing developer support retained by you, a builder on call rather than a one-off vendor.",
    tag: "core",
    icon: "M3 20c0-3 3-5 6-5s6 2 6 5M14 15c2 0 5 1.4 5 5",
    details: [
      "A developer you can call on for changes, new features, or fixes, without starting a new vendor search each time.",
      "Priced monthly or by day rate, depending on how much ongoing support your business needs.",
      "Useful for businesses that have outgrown a once-off build but aren't ready for a full-time hire.",
    ],
  },
  {
    id: "secure",
    label: "Secure by Design",
    shortLabel: "Secure by Design",
    title: "Secure by Design",
    description:
      "Security-conscious development practices applied to every build, with deeper specialist review planned as the lab grows.",
    tag: "core",
    icon: "M12 2l7 3v6c0 5-3 8-7 11-4-3-7-6-7-11V5z",
    details: [
      "A documented security checklist applied before every launch, covering the common ways small business sites get compromised.",
      "POPIA-aware handling of any customer data your site collects, treated as standard rather than an add-on.",
      "Deeper, specialist-led security review planned as a formal service line as the lab grows.",
    ],
  },
  {
    id: "ecommerce",
    label: "E-Commerce Solutions",
    shortLabel: "E-Commerce",
    title: "E-Commerce Solutions",
    description:
      "Online stores built to actually sell: secure checkout, multi-currency support, and stock that stays in sync.",
    tag: "core",
    icon: "",
    details: [
      "Product catalogues, carts, and checkout flows built around how your customers actually buy.",
      "Payment integration handled with the care a financial-services background demands, including fraud-aware checkout design.",
      "Multi-currency and shipping logic where you sell across borders, so pricing never surprises a customer at the last step.",
    ],
  },
];

export const addOns = [
  {
    title: "Security audits & hardening",
    description:
      "A documented internal checklist applied to existing sites, standalone or bundled with a new build.",
  },
  {
    title: "Maintenance retainers",
    description:
      "A monthly fee covering updates, backups, and uptime monitoring, so nothing breaks quietly.",
  },
  {
    title: "Site migrations & speed audits",
    description:
      "Quick, well-priced wins for businesses stuck with a slow or outdated site.",
  },
  {
    title: "E-commerce compliance consulting",
    description:
      "POPIA-aware data handling and fraud-aware checkout flows, drawing on a credit-risk background.",
  },
  {
    title: "Digital starter packages",
    description:
      "Domain, hosting, and a 5-page site bundled into one simple, fixed-price offer for businesses starting from zero.",
  },
];
