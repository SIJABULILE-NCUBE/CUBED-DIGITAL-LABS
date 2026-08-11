import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import BounceCube from "../components/BounceCube";
import DailyTip from "../components/DailyTip";
import ServiceCard from "../components/ServiceCard";
import { services } from "../data/services";

const creds = [
  { n: "Engineering first", d: "Modern React and TypeScript builds wired to real databases and APIs, written to be maintained and extended rather than replaced in a year." },
  { n: "Risk assessed before it ships", d: "Every build is pressure-tested for what could go wrong, drawn from years of professional risk assessment. Problems get found before your customers do." },
  { n: "Evidence over assumption", d: "An investigative and audit background means requirements get verified rather than assumed. It is how bad specs and quiet bugs get caught early." },
  { n: "Compliance-aware by default", d: "Experience in tightly regulated environments means POPIA, data handling and disclosure are designed in from the start, not bolted on before launch." },
  { n: "Plain business language", d: "Client-facing and facilitation experience, so scope, cost and trade-offs are explained in terms you can act on, without the jargon." },
  { n: "Direct access", d: "You deal with the person actually building your site, at every stage. No account handlers, no hand-offs." },
];

export default function Home() {
  return (
    <Layout>
      <section className="hero-section relative z-[2] min-h-screen flex flex-col items-center justify-start text-center px-5 pt-[120px] pb-16">
        <div className="relative z-[1] w-full flex flex-col items-center">
        <div className="font-mono text-xs tracking-[.18em] uppercase text-silverDim mb-5 flex items-center gap-2.5">
          <span className="w-6 h-px bg-line" />
          cubeddigital.co.za
          <span className="w-6 h-px bg-line" />
        </div>
        <h1 className="font-display font-bold leading-[1.02] text-[clamp(36px,6.5vw,80px)] text-gradient-silver">
          Code today.<br />
          <span className="text-gradient-gold">Build tomorrow.</span> Scale forever.
        </h1>
        <p className="max-w-[560px] mx-auto mt-5 text-inkDim text-base leading-relaxed">
          Full-stack engineering, cloud, and AI-powered builds for businesses who want a website that actually works as hard as they do.
        </p>

        <BounceCube />

        <div className="flex gap-3.5 flex-wrap justify-center mt-6">
          <Link to="/contact" className="bg-blue text-white px-6 py-3 rounded font-semibold text-sm">
            Start a project
          </Link>
          <Link to="/services" className="border border-line text-ink px-6 py-3 rounded font-semibold text-sm hover:border-silverDim hover:bg-white/[.04]">
            See what we build
          </Link>
        </div>
        </div>
      </section>

      <section className="px-5 pb-24">
        <div className="text-center mb-12">
          <div className="font-mono text-sm tracking-[.2em] uppercase text-silverDim mb-6 flex items-center justify-center gap-3">
            <span className="w-8 h-px bg-line" />what we do<span className="w-8 h-px bg-line" />
          </div>
          <h2 className="font-display font-bold text-[clamp(34px,5vw,56px)] leading-tight">Six disciplines. One lab.</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-line border border-line rounded-[10px] overflow-hidden max-w-[1120px] mx-auto">
          {services.map((s) => (
            <ServiceCard key={s.id} service={s} />
          ))}
        </div>
        <div className="text-center mt-9">
          <Link to="/services" className="border border-line text-ink px-6 py-3 rounded font-semibold text-sm hover:border-silverDim hover:bg-white/[.04]">
            See full service details
          </Link>
        </div>
      </section>

      <section className="px-5 pb-16">
        <DailyTip />
      </section>

      <section className="px-5 pb-20">
        <div className="max-w-[1120px] mx-auto">
          <div className="text-center mb-8">
            <div className="font-mono text-[11px] tracking-[.18em] uppercase text-silverDim">the thinking behind the work</div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-line border border-line rounded-[10px] overflow-hidden">
            {creds.map((c) => (
              <div key={c.n} className="bg-panel p-5 text-center sm:text-left">
                <div className="font-display font-semibold text-[14.5px] text-gold mb-1.5">{c.n}</div>
                <div className="text-[12px] text-inkDim leading-relaxed">{c.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
