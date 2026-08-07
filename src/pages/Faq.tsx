import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import FaqAccordion, { type FaqEntry } from "../components/FaqAccordion";

const faqs: FaqEntry[] = [
  {
    q: "You don't have client reviews yet — why should I trust you?",
    a: "Because it's true, and pretending otherwise would be a worse sign than the honesty. Cubed Digital Labs is a newly founded studio. What you can verify instead: a live, deployed client site (see the Work page), real working products built from scratch, and a founder background in financial risk and forensic auditing — a field built entirely on not taking claims at face value. You're welcome to check all of it yourself before deciding anything.",
  },
  {
    q: "Are you a freelancer or a company?",
    a: "Cubed Digital Labs is in the process of registering as a private company (Pty Ltd) in South Africa. Until that's finalised, projects are contracted directly and clearly — you'll always know exactly who you're working with.",
  },
  {
    q: "What if I don't know exactly what I need?",
    a: "Most people don't, and that's what the discovery call is for. You explain the problem in plain terms — what's not working, what you wish your site could do — and the technical scoping happens from there.",
  },
  {
    q: "How is pricing worked out?",
    a: "Fixed-price quotes based on project scope, agreed in writing before work starts, so there are no surprise invoices. Ongoing work (maintenance, digital staffing) is billed monthly.",
  },
  {
    q: "Do you handle hosting and domains too?",
    a: "Yes — cloud and deployment setup is one of the five core service pillars. You'll always retain ownership of your own domain and hosting accounts.",
  },
  {
    q: "What about security and data protection?",
    a: "Every build goes through a documented security checklist before launch, and POPIA-aware data handling is treated as standard, not an upsell. Deeper specialist-led security review is planned as the studio grows.",
  },
  {
    q: "Can you maintain a site after it's built?",
    a: "Yes — optional monthly retainers cover updates, backups, and uptime monitoring, so the relationship doesn't end at launch.",
  },
  {
    q: "How do I get started?",
    a: "Message on WhatsApp or call directly — see the Contact page. A short discovery conversation is the first step for every project.",
  },
];

export default function Faq() {
  return (
    <Layout>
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
