export interface Service {
  id: string;
  label: string;
  shortLabel: string;
  title: string;
  description: string;
  tag: "core" | "new";
  icon: string; // SVG path content
}

export const services: Service[] = [
  {
    id: "full-stack",
    label: "Full Stack Engineering",
    shortLabel: "Full Stack",
    title: "Full Stack Engineering",
    description:
      "Custom websites and web apps — React and TypeScript front ends connected to real databases and APIs, not a drag-and-drop template.",
    tag: "core",
    icon: "M4 6h16v12H4z M8 10l-2 2 2 2M16 10l2 2-2 2",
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
    // rect handled separately in icon component for this one
  },
  {
    id: "staffing",
    label: "Digital Staffing",
    shortLabel: "Digital Staffing",
    title: "Digital Staffing",
    description:
      "Ongoing developer support retained by you — a builder on call rather than a one-off vendor.",
    tag: "core",
    icon: "M3 20c0-3 3-5 6-5s6 2 6 5M14 15c2 0 5 1.4 5 5",
  },
  {
    id: "secure",
    label: "Secure by Design",
    shortLabel: "Secure by Design",
    title: "Secure by Design",
    description:
      "Security-conscious development practices applied to every build, with deeper specialist review planned as the studio grows.",
    tag: "core",
    icon: "M12 2l7 3v6c0 5-3 8-7 11-4-3-7-6-7-11V5z",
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
      "A monthly fee covering updates, backups, and uptime monitoring — so nothing breaks quietly.",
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
