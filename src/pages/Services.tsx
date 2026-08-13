import Layout from "../components/Layout";
import Seo from "../components/Seo";
import PageHero from "../components/PageHero";
import ServiceCard from "../components/ServiceCard";
import SlowSiteCalculator from "../components/SlowSiteCalculator";
import { services, addOns } from "../data/services";
import { interestingFacts } from "../data/facts";

export default function Services() {
  return (
    <Layout>
      <Seo
        title="Services | Cubed Digital Labs"
        description="Six disciplines: full stack engineering, cloud, AI-powered solutions, digital staffing, secure-by-design builds and e-commerce."
        path="/services"
      />
      <PageHero
        eyebrow="what we do"
        title="Six disciplines. One lab."
        description="Every engagement draws from the same six pillars. Pick one, or combine them into a full build."
      />

      <section className="px-5 pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-line border border-line rounded-[10px] overflow-hidden max-w-[1120px] mx-auto">
          {services.map((s) => (
            <ServiceCard key={s.id} service={s} />
          ))}
        </div>
      </section>

      <section className="px-5 pb-24">
        <div className="text-center mb-12">
          <div className="font-mono text-xs tracking-[.18em] uppercase text-silverDim mb-5 flex items-center justify-center gap-2.5">
            <span className="w-6 h-px bg-line" />add-on &amp; recurring<span className="w-6 h-px bg-line" />
          </div>
          <h2 className="font-display font-semibold text-[clamp(24px,3.2vw,36px)]">Beyond the initial build</h2>
        </div>
        <div className="max-w-[800px] mx-auto flex flex-col gap-px bg-line border border-line rounded-[10px] overflow-hidden">
          {addOns.map((a, i) => (
            <div key={a.title} className="bg-panel backdrop-blur-sm p-[22px_26px] flex gap-4.5 items-start">
              <span className="font-mono text-gold text-[13px] shrink-0 pt-0.5">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h4 className="font-display font-semibold text-[15.5px] mb-1">{a.title}</h4>
                <p className="text-[13.5px] text-inkDim leading-relaxed">{a.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 pb-16">
        <div className="text-center mb-12">
          <div className="font-mono text-xs tracking-[.18em] uppercase text-silverDim mb-5 flex items-center justify-center gap-2.5">
            <span className="w-6 h-px bg-line" />interesting facts<span className="w-6 h-px bg-line" />
          </div>
          <h2 className="font-display font-semibold text-[clamp(24px,3.2vw,36px)]">Worth knowing before you build</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-line border border-line rounded-[10px] overflow-hidden max-w-[1120px] mx-auto">
          {interestingFacts.map((f) => (
            <div key={f.label} className="bg-panel p-6">
              <div className="font-display font-bold text-2xl text-gold mb-2">{f.stat}</div>
              <div className="text-[13px] text-inkDim leading-relaxed">{f.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 pb-24">
        <div className="text-center mb-12">
          <div className="font-mono text-xs tracking-[.18em] uppercase text-silverDim mb-5 flex items-center justify-center gap-2.5">
            <span className="w-6 h-px bg-line" />try it yourself<span className="w-6 h-px bg-line" />
          </div>
          <h2 className="font-display font-semibold text-[clamp(24px,3.2vw,36px)]">What a slow site actually costs you</h2>
        </div>
        <SlowSiteCalculator />
      </section>
    </Layout>
  );
}
