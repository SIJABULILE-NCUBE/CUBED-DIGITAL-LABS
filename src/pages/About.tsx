import Layout from "../components/Layout";
import PageHero from "../components/PageHero";

const values = [
  { h: "Precision", d: "Every build is planned and risk-assessed before a line of code is written." },
  { h: "Security by default", d: "Client and customer data is protected, not an afterthought bolted on at the end." },
  { h: "Plain-language partnership", d: "You understand what you're paying for and why, at every step." },
  { h: "Long-term thinking", d: "Architecture choices favour maintainability and growth over shortcuts that look fine on launch day." },
];

const steps = [
  { i: "01", h: "Discovery", d: "Your brief, goals, and scope confirmed in writing before anything is built." },
  { i: "02", h: "Design", d: "Visual direction and structure agreed before development starts." },
  { i: "03", h: "Build", d: "Front-end and back-end development, with regular check-ins." },
  { i: "04", h: "Security review", d: "A hardening checklist applied before anything goes live." },
  { i: "05", h: "Launch", d: "Deployment, domain/DNS setup, and a full handover." },
  { i: "06", h: "Support", d: "An optional maintenance retainer keeps things running after launch." },
];

const industries = ["Small & Medium Businesses", "E-commerce & Retail", "Community Organisations", "Professional Services", "Startups", "Financial Services"];

export default function About() {
  return (
    <Layout>
      <PageHero
        eyebrow="about the lab"
        title="Why Cubed"
        description="Technology treated with the same rigour as any other business risk: understood properly, tested properly, and built to last."
      />

      <section className="px-5 pb-24 max-w-[640px] mx-auto text-center">
        <p className="text-inkDim text-base leading-[1.75] mb-4">
          Cubed Digital Labs is a Krugersdorp-based full-stack development lab. It was founded on a simple observation: most small businesses either overpay for a corporate agency they don't need, or underpay for a template site that can't grow with them. Cubed sits deliberately in between: real engineering, without the overhead.
        </p>
        <p className="text-inkDim text-base leading-[1.75] mb-4">
          That approach is shaped by a career that started outside of software entirely. Years spent in financial services and credit risk, plus a qualification in Forensic and Investigative Auditing, built a habit of asking "what could go wrong here, and how would we know?" before asking "how do we build this?" That question gets asked on every project, technical or not.
        </p>
        <p className="text-inkDim text-base leading-[1.75]">
          Cubed is currently a solo, founder-led lab. That's a deliberate choice for now. It means every client works directly with the person actually writing the code, not a rotating account team.
        </p>
      </section>

      <section className="px-5 pb-24">
        <div className="text-center mb-12">
          <div className="font-mono text-xs tracking-[.18em] uppercase text-silverDim mb-5 flex items-center justify-center gap-2.5">
            <span className="w-6 h-px bg-line" />mission &amp; values<span className="w-6 h-px bg-line" />
          </div>
          <h2 className="font-display font-semibold text-[clamp(24px,3.2vw,36px)]">What guides the work</h2>
        </div>
        <p className="max-w-[640px] mx-auto text-center text-inkDim text-[15.5px] leading-[1.7] mb-10">
          To give small and growing businesses access to the same standard of engineering, security, and strategic thinking usually reserved for large corporate digital teams, delivered personally, transparently, and at a fair price.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-[900px] mx-auto">
          {values.map((v) => (
            <div key={v.h} className="border-l-2 border-gold pl-4 text-left">
              <h4 className="font-display font-semibold text-[15px] mb-1.5">{v.h}</h4>
              <p className="text-[13.5px] text-inkDim leading-relaxed">{v.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 pb-24">
        <div className="text-center mb-12">
          <div className="font-mono text-xs tracking-[.18em] uppercase text-silverDim mb-5 flex items-center justify-center gap-2.5">
            <span className="w-6 h-px bg-line" />how we work<span className="w-6 h-px bg-line" />
          </div>
          <h2 className="font-display font-semibold text-[clamp(24px,3.2vw,36px)]">The process, start to finish</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[18px] max-w-[1120px] mx-auto">
          {steps.map((s) => (
            <div key={s.i} className="border border-line rounded-xl p-6 bg-panel backdrop-blur-sm shadow-[inset_0_1px_0_rgba(255,255,255,.05)]">
              <span className="font-mono text-gold text-xs tracking-wide block mb-2.5">{s.i}</span>
              <h4 className="font-display font-semibold text-[15.5px] mb-1.5">{s.h}</h4>
              <p className="text-[13px] text-inkDim leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 pb-24">
        <div className="text-center mb-12">
          <div className="font-mono text-xs tracking-[.18em] uppercase text-silverDim mb-5 flex items-center justify-center gap-2.5">
            <span className="w-6 h-px bg-line" />who we build for<span className="w-6 h-px bg-line" />
          </div>
          <h2 className="font-display font-semibold text-[clamp(24px,3.2vw,36px)]">Industries</h2>
        </div>
        <div className="flex flex-wrap gap-2.5 justify-center max-w-[800px] mx-auto">
          {industries.map((tag) => (
            <span key={tag} className="font-mono text-[12.5px] text-inkDim border border-line px-4 py-2 rounded-full">
              {tag}
            </span>
          ))}
        </div>
      </section>

      <section className="px-5 pb-24 max-w-[640px] mx-auto text-center">
        <div className="font-mono text-xs tracking-[.18em] uppercase text-silverDim mb-4">based in</div>
        <p className="text-ink text-lg font-semibold mb-2">Wilrogate, Krugersdorp</p>
        <a
          href="https://www.google.com/maps/search/?api=1&query=Wilrogate%2C+Krugersdorp%2C+Gauteng%2C+South+Africa"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-gold text-sm font-semibold hover:underline"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M12 21s7-6.5 7-11.5a7 7 0 10-14 0C5 14.5 12 21 12 21z" />
            <circle cx="12" cy="9.5" r="2.5" />
          </svg>
          Open in Google Maps
        </a>
      </section>
    </Layout>
  );
}
