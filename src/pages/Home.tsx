import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import BounceCube from "../components/BounceCube";
import DailyTip from "../components/DailyTip";
import ServiceIcon from "../components/ServiceIcon";
import { services } from "../data/services";

const creds = [
  { n: "10+ yrs", d: "Financial services & credit risk experience, brought into how every build is planned." },
  { n: "NQF 6", d: "Forensic & Investigative Auditing qualification — a due-diligence mindset applied to client systems." },
  { n: "RE5 · NCA", d: "Regulatory certifications from a career in banking and credit." },
  { n: "100%", d: "Direct access to the person actually building your site — no account managers, no hand-offs." },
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
          <Link to="/contact" className="bg-silver text-[#0a0b0d] px-6 py-3 rounded font-semibold text-sm">
            Start a project →
          </Link>
          <Link to="/services" className="border border-line text-ink px-6 py-3 rounded font-semibold text-sm hover:border-silverDim hover:bg-white/[.04]">
            See what we build
          </Link>
        </div>
      </section>

      <section className="px-5 pt-10 pb-24">
        <div className="text-center mb-12">
          <div className="font-mono text-xs tracking-[.18em] uppercase text-silverDim mb-5 flex items-center justify-center gap-2.5">
            <span className="w-6 h-px bg-line" />why cubed<span className="w-6 h-px bg-line" />
          </div>
          <h2 className="font-display font-semibold text-[clamp(24px,3.2vw,36px)]">Built on more than code</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-[10px] overflow-hidden max-w-[1120px] mx-auto">
          {creds.map((c) => (
            <div key={c.n} className="bg-panel backdrop-blur-[14px] p-6">
              <div className="font-display font-bold text-[22px] text-gold mb-1.5">{c.n}</div>
              <div className="text-[13px] text-inkDim leading-relaxed">{c.d}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 pb-24">
        <div className="text-center mb-12">
          <div className="font-mono text-xs tracking-[.18em] uppercase text-silverDim mb-5 flex items-center justify-center gap-2.5">
            <span className="w-6 h-px bg-line" />what we do<span className="w-6 h-px bg-line" />
          </div>
          <h2 className="font-display font-semibold text-[clamp(24px,3.2vw,36px)]">Five disciplines. One studio.</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-line border border-line rounded-[10px] overflow-hidden max-w-[1120px] mx-auto">
          {services.map((s) => (
            <div key={s.id} className="bg-panel backdrop-blur-[14px] p-[30px_24px] hover:shadow-[0_0_30px_rgba(91,157,255,.08)] transition-shadow">
              <ServiceIcon id={s.id} className="w-9 h-9 mb-5 text-silver" />
              <h3 className="font-display font-semibold text-[16.5px] mb-2">{s.title}</h3>
              <p className="text-[13.5px] text-inkDim leading-relaxed">{s.description}</p>
              <span className="inline-block mt-3.5 font-mono text-[10.5px] tracking-wide text-gold border border-gold/40 px-2.5 py-1 rounded-full">
                {s.tag}
              </span>
            </div>
          ))}
        </div>
        <div className="text-center mt-9">
          <Link to="/services" className="border border-line text-ink px-6 py-3 rounded font-semibold text-sm hover:border-silverDim hover:bg-white/[.04]">
            See full service details →
          </Link>
        </div>
      </section>

      <section className="px-5 pb-24">
        <DailyTip />
      </section>
    </Layout>
  );
}
