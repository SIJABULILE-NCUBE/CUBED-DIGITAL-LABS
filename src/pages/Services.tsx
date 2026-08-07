import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import ServiceIcon from "../components/ServiceIcon";
import SlowSiteCalculator from "../components/SlowSiteCalculator";
import { services, addOns } from "../data/services";

export default function Services() {
  return (
    <Layout>
      <PageHero
        eyebrow="what we do"
        title="Five disciplines. One studio."
        description="Every engagement draws from the same five pillars — pick one, or combine them into a full build."
      />

      <section className="px-5 pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-line border border-line rounded-[10px] overflow-hidden max-w-[1120px] mx-auto">
          {services.map((s) => (
            <div key={s.id} className="bg-panel backdrop-blur-[14px] p-[30px_24px]">
              <ServiceIcon id={s.id} className="w-9 h-9 mb-5 text-silver" />
              <h3 className="font-display font-semibold text-[16.5px] mb-2">{s.title}</h3>
              <p className="text-[13.5px] text-inkDim leading-relaxed">{s.description}</p>
              <span className="inline-block mt-3.5 font-mono text-[10.5px] tracking-wide text-gold border border-gold/40 px-2.5 py-1 rounded-full">
                {s.tag}
              </span>
            </div>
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
            <div key={a.title} className="bg-panel backdrop-blur-[14px] p-[22px_26px] flex gap-4.5 items-start">
              <span className="font-mono text-gold text-[13px] shrink-0 pt-0.5">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h4 className="font-display font-semibold text-[15.5px] mb-1">{a.title}</h4>
                <p className="text-[13.5px] text-inkDim leading-relaxed">{a.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 pb-24">
        <div className="text-center mb-12">
          <div className="font-mono text-xs tracking-[.18em] uppercase text-silverDim mb-5 flex items-center justify-center gap-2.5">
            <span className="w-6 h-px bg-line" />interesting fact<span className="w-6 h-px bg-line" />
          </div>
          <h2 className="font-display font-semibold text-[clamp(24px,3.2vw,36px)]">What a slow site actually costs you</h2>
        </div>
        <SlowSiteCalculator />
      </section>
    </Layout>
  );
}
