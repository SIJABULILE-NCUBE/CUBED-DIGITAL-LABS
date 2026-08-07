import Layout from "../components/Layout";
import PageHero from "../components/PageHero";

export default function Contact() {
  return (
    <Layout>
      <PageHero
        eyebrow="get in touch"
        title="Let's build something."
        description="Tell us about your business and what you need — a short discovery conversation is the first step for every project."
      />

      <section className="px-5 pb-10">
        <div className="max-w-[640px] mx-auto text-center rounded-2xl p-11 glass-panel">
          <h3 className="font-display font-semibold text-[clamp(22px,3vw,30px)] mb-3">Reach out directly</h3>
          <p className="text-inkDim text-[15px] mb-7">No forms, no waiting on a reply days later — call or message and hear back personally.</p>
          <div className="flex gap-3.5 flex-wrap justify-center">
            <a href="tel:+27743314940" className="bg-silver text-[#0a0b0d] px-6 py-3 rounded font-semibold text-sm">Call now</a>
            <a
              href="https://wa.me/27743314940"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-line text-ink px-6 py-3 rounded font-semibold text-sm hover:border-silverDim hover:bg-white/[.04]"
            >
              WhatsApp
            </a>
          </div>
          <div className="font-mono text-sm text-inkDim mt-5 tracking-wide">074 331 4940</div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-[800px] mx-auto mt-10">
          <div className="border border-line rounded-[10px] p-[18px] text-center bg-white/[.02] backdrop-blur-[10px]">
            <div className="font-mono text-[11px] text-silverDim uppercase tracking-wide mb-1.5">Based in</div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Krugersdorp%2C+South+Africa"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-ink font-semibold hover:text-gold inline-flex items-center gap-1.5"
            >
              Krugersdorp, South Africa
            </a>
          </div>
          <div className="border border-line rounded-[10px] p-[18px] text-center bg-white/[.02] backdrop-blur-[10px]">
            <div className="font-mono text-[11px] text-silverDim uppercase tracking-wide mb-1.5">Response time</div>
            <div className="text-sm text-ink font-semibold">Usually within a day</div>
          </div>
          <div className="border border-line rounded-[10px] p-[18px] text-center bg-white/[.02] backdrop-blur-[10px]">
            <div className="font-mono text-[11px] text-silverDim uppercase tracking-wide mb-1.5">First step</div>
            <div className="text-sm text-ink font-semibold">A short discovery call</div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
