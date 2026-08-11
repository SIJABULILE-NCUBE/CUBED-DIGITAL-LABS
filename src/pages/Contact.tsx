import Layout from "../components/Layout";
import PageHero from "../components/PageHero";

export default function Contact() {
  return (
    <Layout>
      <PageHero
        eyebrow="get in touch"
        title="Let's build something."
        description="Tell us about your business and what you need. A short discovery conversation is the first step for every project."
      />

      <section className="px-5 pb-10">
        <div className="max-w-[640px] mx-auto text-center rounded-2xl p-11 glass-panel">
          <h3 className="font-display font-semibold text-[clamp(22px,3vw,30px)] mb-3">Reach out directly</h3>
          <p className="text-inkDim text-[15px] mb-7">No forms, no waiting on a reply days later. Call or message and hear back personally.</p>
          <div className="flex gap-3.5 flex-wrap justify-center">
            <a href="tel:+27743314940" className="bg-blue text-white px-6 py-3 rounded font-semibold text-sm">Call now</a>
            <a
              href="https://wa.me/27743314940"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-line text-ink px-6 py-3 rounded font-semibold text-sm hover:border-silverDim hover:bg-white/[.04]"
            >
              WhatsApp
            </a>
            <a
              href="mailto:info@cubeddigital.co.za"
              className="border border-line text-ink px-6 py-3 rounded font-semibold text-sm hover:border-silverDim hover:bg-white/[.04]"
            >
              Email us
            </a>
          </div>
          <div className="font-mono text-sm text-inkDim mt-5 tracking-wide">074 331 4940</div>
          <div className="font-mono text-sm text-inkDim mt-1.5 tracking-wide">info@cubeddigital.co.za</div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-[800px] mx-auto mt-10">
          <div className="border border-line rounded-[10px] p-[18px] text-center bg-panel backdrop-blur-sm">
            <div className="font-mono text-[11px] text-silverDim uppercase tracking-wide mb-1.5">Based in</div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Wilrogate%2C+Krugersdorp%2C+Gauteng%2C+South+Africa"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-ink font-semibold hover:text-gold inline-flex items-center gap-1.5"
            >
              Wilrogate, Krugersdorp
            </a>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Wilrogate%2C+Krugersdorp%2C+Gauteng%2C+South+Africa"
              target="_blank"
              rel="noopener noreferrer"
              className="block mt-2 text-[12px] text-gold font-semibold hover:underline"
            >
              Get directions
            </a>
          </div>
          <div className="border border-line rounded-[10px] p-[18px] text-center bg-panel backdrop-blur-sm">
            <div className="font-mono text-[11px] text-silverDim uppercase tracking-wide mb-1.5">Response time</div>
            <div className="text-sm text-ink font-semibold">Usually within a day</div>
          </div>
          <div className="border border-line rounded-[10px] p-[18px] text-center bg-panel backdrop-blur-sm">
            <div className="font-mono text-[11px] text-silverDim uppercase tracking-wide mb-1.5">First step</div>
            <div className="text-sm text-ink font-semibold">A short discovery call</div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
