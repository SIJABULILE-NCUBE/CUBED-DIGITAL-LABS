import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import BounceCube from "../components/BounceCube";
import DailyTip from "../components/DailyTip";
import ServiceCard from "../components/ServiceCard";
import { services } from "../data/services";

const creds = [
  { n: "10+ years", d: "in financial services, with a specialisation in credit risk." },
  { n: "6 years", d: "focused on forensic and investigative auditing (NQF 6)." },
  { n: "RE5 · NCA", d: "regulatory certification from a career in banking and credit." },
  { n: "Direct access", d: "to the person actually building your site, at every stage." },
];

export default function Home() {
  return (
    <Layout>
      <section className="relative z-[2] min-h-screen flex flex-col items-center justify-start text-center px-5 pt-[120px] pb-10">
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
            Start a project →
          </Link>
          <Link to="/services" className="border border-line text-ink px-6 py-3 rounded font-semibold text-sm hover:border-silverDim hover:bg-white/[.04]">
            See what we build
          </Link>
        </div>
      </section>

      <section className="px-5 pb-24">
        <div className="text-center mb-12">
          <div className="font-mono text-xs tracking-[.18em] uppercase text-silverDim mb-5 flex items-center justify-center gap-2.5">
            <span className="w-6 h-px bg-line" />what we do<span className="w-6 h-px bg-line" />
          </div>
          <h2 className="font-display font-semibold text-[clamp(24px,3.2vw,36px)]">Five disciplines. One lab.</h2>
          <p className="text-inkDim text-sm mt-3">Tap any card to see exactly what's included.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-line border border-line rounded-[10px] overflow-hidden max-w-[1120px] mx-auto">
          {services.map((s) => (
            <ServiceCard key={s.id} service={s} />
          ))}
        </div>
        <div className="text-center mt-9">
          <Link to="/services" className="border border-line text-ink px-6 py-3 rounded font-semibold text-sm hover:border-silverDim hover:bg-white/[.04]">
            See full service details →
          </Link>
        </div>
      </section>

      <section className="px-5 pb-16">
        <DailyTip />
      </section>

      <section className="px-5 pb-20">
        <div className="max-w-[1120px] mx-auto">
          <div className="text-center mb-8">
            <div className="font-mono text-[11px] tracking-[.18em] uppercase text-silverDim">background</div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-[10px] overflow-hidden">
            {creds.map((c) => (
              <div key={c.n} className="bg-panel p-5 text-center sm:text-left">
                <div className="font-display font-semibold text-[15px] text-gold mb-1">{c.n}</div>
                <div className="text-[12px] text-inkDim leading-relaxed">{c.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
