import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import Seo from "../components/Seo";

const sections = [
  {
    h: "Who we are",
    p: "Cubed Digital Labs is a web development lab based in Wilrogate, Krugersdorp, Gauteng, South Africa. You can reach us at info@cubeddigital.co.za or on 074 331 4940.",
  },
  {
    h: "What information we collect",
    p: "If you contact us through the form on this site, we collect the name, email address, and message you choose to give us. If you contact us by phone, WhatsApp or email, we hold whatever you send us in that message. We do not collect any other personal information from visitors browsing this site.",
  },
  {
    h: "Why we collect it",
    p: "Only to respond to your enquiry and, if you become a client, to deliver the work you have asked for. We do not sell your information, and we do not share it with third parties for marketing.",
  },
  {
    h: "Website analytics",
    p: "We use a privacy-focused analytics tool that does not use cookies and does not track individuals across websites. It tells us how many people visited a page and which pages are popular. It does not build a profile of you.",
  },
  {
    h: "How long we keep it",
    p: "Enquiries are kept only as long as needed to respond and, where relevant, for the duration of a project and any period we are legally required to keep business records. After that they are deleted.",
  },
  {
    h: "How we protect it",
    p: "Access to enquiries is limited to the people who need it to respond to you. Data sent through this site travels over an encrypted connection.",
  },
  {
    h: "Your rights under POPIA",
    p: "Under South Africa's Protection of Personal Information Act, you may ask what personal information we hold about you, ask us to correct it, or ask us to delete it. Email info@cubeddigital.co.za and we will respond. If you are not satisfied, you may lodge a complaint with the Information Regulator of South Africa.",
  },
  {
    h: "Changes to this policy",
    p: "If this policy changes, the updated version will be posted on this page.",
  },
];

export default function Privacy() {
  return (
    <Layout>
      <Seo
        title="Privacy Policy | Cubed Digital Labs"
        description="How Cubed Digital Labs collects, uses and protects your personal information, and your rights under POPIA."
        path="/privacy"
      />
      <PageHero
        eyebrow="your data"
        title="Privacy Policy"
        description="Plain language, no legal maze. Here is exactly what we collect, why, and what you can ask us to do about it."
      />
      <section className="px-5 pb-24">
        <div className="max-w-[760px] mx-auto glass-panel rounded-2xl px-7 py-9 md:px-10 md:py-11 text-left">
          {sections.map((s) => (
            <div key={s.h} className="mb-7 last:mb-0">
              <h2 className="font-display font-semibold text-[17px] mb-2 text-ink">{s.h}</h2>
              <p className="text-inkDim text-[14.5px] leading-relaxed">{s.p}</p>
            </div>
          ))}
          <p className="text-silverDim text-[12px] mt-9 font-mono">Last updated: August 2026</p>
        </div>
      </section>
    </Layout>
  );
}
