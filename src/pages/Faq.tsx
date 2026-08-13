import Layout from "../components/Layout";
import Seo from "../components/Seo";
import PageHero from "../components/PageHero";
import FaqAccordion, { type FaqEntry } from "../components/FaqAccordion";

const faqs: FaqEntry[] = [
  {
    q: "You don't have client reviews yet, why should I trust you?",
    a: "Because it's true, and pretending otherwise would be the bigger warning sign. What you can verify instead: a live, deployed client site you can open right now, working products built from scratch, and active projects in progress. All of it is listed on the Work page. Check it before you decide anything.",
  },
  {
    q: "Are you a freelancer or a company?",
    a: "Cubed Digital Labs is in the process of registering as a private company (Pty Ltd) in South Africa. Until that's finalised, projects are contracted directly and clearly, so you'll always know exactly who you're working with.",
  },
  {
    q: "What exactly can you build?",
    a: "Six disciplines: full stack engineering, cloud solutions, AI-powered solutions, digital staffing, secure-by-design builds, and e-commerce. Most projects combine two or three of them. The Services page breaks down what each one includes.",
  },
  {
    q: "Can you build me an online store?",
    a: "Yes. E-commerce is one of the six core disciplines: product catalogues, carts, and checkout flows, with payment integration handled carefully and multi-currency support where you sell across borders.",
  },
  {
    q: "What if I don't know exactly what I need?",
    a: "Most people don't, and that's what the discovery call is for. You explain the problem in plain terms: what's not working, what you wish your site could do, and the technical scoping happens from there.",
  },
  {
    q: "How is pricing worked out?",
    a: "Fixed-price quotes based on project scope, agreed in writing before work starts, so there are no surprise invoices. Ongoing work such as maintenance and digital staffing is billed monthly.",
  },
  {
    q: "Do you handle hosting and domains too?",
    a: "Yes, cloud and deployment setup is one of the six core disciplines. You'll always retain ownership of your own domain and hosting accounts.",
  },
  {
    q: "What technologies do you build with?",
    a: "Primarily React, TypeScript, JavaScript, Tailwind CSS, Node.js, Next.js and SQL databases, chosen per project rather than forced on every build. The full stack is listed at the bottom of every page.",
  },
  {
    q: "What about security and data protection?",
    a: "Every build goes through a documented security checklist before launch, and POPIA-aware data handling is treated as standard, not an upsell. Deeper specialist-led security review is planned as the lab grows.",
  },
  {
    q: "Can you maintain a site after it's built?",
    a: "Yes, optional monthly retainers cover updates, backups, and uptime monitoring, so the relationship doesn't end at launch.",
  },
  {
    q: "Where are you based, and do you work remotely?",
    a: "Wilrogate in Krugersdorp, Gauteng. Projects are delivered remotely across South Africa, and in-person conversations are easy to arrange for clients on the West Rand and greater Johannesburg.",
  },
  {
    q: "How do I get started?",
    a: "Call, message on WhatsApp, or email info@cubeddigital.co.za. A short discovery conversation is the first step for every project. Details are on the Contact page.",
  },
];
export default function Faq() {
  return (
    <Layout>
      <Seo
        title="FAQ | Cubed Digital Labs"
        description="Straight answers on pricing, timelines, hosting, security, POPIA and how to get started with Cubed Digital Labs."
        path="/faq"
      />
      <PageHero
        eyebrow="questions"
        title="Frequently asked"
        description="Straight answers, including the ones people are usually too polite to ask directly."
      />
      <section className="px-5 pb-24">
        <FaqAccordion items={faqs} />
      </section>
    </Layout>
  );
}
