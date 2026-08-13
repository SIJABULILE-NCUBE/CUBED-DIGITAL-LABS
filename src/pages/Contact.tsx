import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import Seo from "../components/Seo";

function encode(data: Record<string, string>) {
  return Object.keys(data)
    .map((k) => encodeURIComponent(k) + "=" + encodeURIComponent(data[k]))
    .join("&");
}

export default function Contact() {
  const navigate = useNavigate();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  function update(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSending(true);
    setError("");
    try {
      // Netlify Forms: posts back to the site itself, so no backend is needed
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({ "form-name": "contact", ...form }),
      });
      if (!res.ok) throw new Error("failed");
      navigate("/thank-you");
    } catch {
      // Netlify Forms only works on the deployed site, so fall back to opening the
      // visitor's email app with everything already filled in. Nothing is lost.
      const subject = encodeURIComponent(`Project enquiry from ${form.name || "website"}`);
      const body = encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone || "not given"}\n\n${form.message}`
      );
      window.location.href = `mailto:info@cubeddigital.co.za?subject=${subject}&body=${body}`;
      setError("Opening your email app so you can send this directly. If nothing happened, email info@cubeddigital.co.za or WhatsApp us.");
      setSending(false);
    }
  }

  const field =
    "w-full bg-bg border border-line rounded-md px-3 py-2.5 text-ink text-sm focus:outline-none focus:border-gold";
  const labelCls = "block text-xs text-inkDim mb-1.5 font-mono";

  return (
    <Layout>
      <Seo
        title="Contact | Cubed Digital Labs"
        description="Start a project with Cubed Digital Labs in Krugersdorp. Call, WhatsApp, email info@cubeddigital.co.za, or send a message. We reply in less than 24 hours."
        path="/contact"
      />
      <PageHero
        eyebrow="get in touch"
        title="Let's build something."
        description="Tell us about your business and what you need. A short discovery conversation is the first step for every project."
      />

      <section className="px-5 pb-10">
        <div className="max-w-[640px] mx-auto text-center rounded-2xl p-11 glass-panel">
          <h3 className="font-display font-semibold text-[clamp(22px,3vw,30px)] mb-3">Reach out directly</h3>
          <p className="text-inkDim text-[15px] mb-7">
            Call or message and hear back personally, usually the same day.
          </p>
          <div className="flex gap-5 flex-wrap justify-center">
            <a href="tel:+27743314940" className="contact-orb contact-orb-phone" aria-label="Call Cubed Digital Labs on 074 331 4940">
              <span className="contact-orb-glass">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                  <path d="M6.5 3h3l1.5 4.5-2 1.5a12.5 12.5 0 006 6l1.5-2L21 14.5v3a2 2 0 01-2.2 2A17 17 0 013.9 5.2 2 2 0 016 3z" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="contact-orb-label">Call now</span>
            </a>

            <a href="https://wa.me/27743314940" target="_blank" rel="noopener noreferrer" className="contact-orb contact-orb-wa" aria-label="Message us on WhatsApp">
              <span className="contact-orb-glass">
                <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                  <path d="M16.001 3C9.373 3 4 8.373 4 15c0 2.386.7 4.61 1.912 6.482L4 29l7.727-1.877A11.94 11.94 0 0 0 16.001 27C22.628 27 28 21.627 28 15S22.628 3 16.001 3zm0 21.818c-1.99 0-3.845-.58-5.406-1.578l-.388-.243-4.585 1.114 1.135-4.47-.253-.406A9.77 9.77 0 0 1 5.19 15c0-5.965 4.845-10.818 10.811-10.818S26.81 9.035 26.81 15 21.968 24.818 16.001 24.818zm5.955-8.107c-.326-.163-1.928-.951-2.227-1.06-.299-.109-.517-.163-.734.163-.218.326-.844 1.06-1.035 1.278-.19.218-.38.245-.706.082-.326-.163-1.377-.507-2.622-1.611-.969-.863-1.623-1.93-1.813-2.256-.19-.326-.02-.502.143-.664.147-.146.326-.38.489-.57.163-.19.217-.326.326-.544.109-.218.054-.408-.027-.57-.082-.163-.734-1.766-1.006-2.42-.265-.637-.535-.55-.734-.56l-.625-.011c-.218 0-.57.082-.869.408-.299.326-1.14 1.114-1.14 2.717 0 1.603 1.167 3.152 1.33 3.37.163.218 2.297 3.507 5.566 4.918.778.336 1.385.537 1.858.687.78.248 1.49.213 2.052.129.626-.094 1.928-.788 2.2-1.55.272-.762.272-1.415.19-1.55-.081-.136-.299-.218-.625-.38z" />
                </svg>
              </span>
              <span className="contact-orb-label">WhatsApp</span>
            </a>

            <a href="mailto:info@cubeddigital.co.za" className="contact-orb contact-orb-mail" aria-label="Email info@cubeddigital.co.za">
              <span className="contact-orb-glass">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
                  <path className="mail-flap" d="M3 7l9 6.5L21 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="contact-orb-label">Email us</span>
            </a>
          </div>
          <div className="font-mono text-sm text-inkDim mt-5 tracking-wide">074 331 4940</div>
          <div className="font-mono text-sm text-inkDim mt-1.5 tracking-wide">info@cubeddigital.co.za</div>
        </div>

        <form
          name="contact"
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          onSubmit={handleSubmit}
          className="max-w-[640px] mx-auto mt-8 glass-panel rounded-2xl px-7 py-8 md:px-9 md:py-9 text-left"
        >
          <input type="hidden" name="form-name" value="contact" />
          <p className="hidden">
            <label>
              Leave this empty: <input name="bot-field" />
            </label>
          </p>

          <h3 className="font-display font-semibold text-lg mb-1.5 text-center">Or send us a message</h3>
          <p className="text-inkDim text-[13.5px] mb-6 text-center">
            Tell us briefly what you need. We reply in less than 24 hours.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="name" className={labelCls}>Your name</label>
              <input id="name" name="name" type="text" required autoComplete="name"
                value={form.name} onChange={(e) => update("name", e.target.value)} className={field} />
            </div>
            <div>
              <label htmlFor="email" className={labelCls}>Email address</label>
              <input id="email" name="email" type="email" required autoComplete="email"
                value={form.email} onChange={(e) => update("email", e.target.value)} className={field} />
            </div>
          </div>
          <div className="mb-4">
            <label htmlFor="phone" className={labelCls}>Phone number (optional)</label>
            <input id="phone" name="phone" type="tel" autoComplete="tel"
              value={form.phone} onChange={(e) => update("phone", e.target.value)} className={field} />
          </div>
          <div className="mb-5">
            <label htmlFor="message" className={labelCls}>What do you need?</label>
            <textarea id="message" name="message" rows={4} required
              value={form.message} onChange={(e) => update("message", e.target.value)}
              className={field + " resize-y"} />
          </div>

          {error && (
            <p className="text-[13px] text-red-300 mb-4" role="alert">{error}</p>
          )}

          <button type="submit" disabled={sending}
            className="w-full bg-blue text-white px-6 py-3 rounded font-semibold text-sm disabled:opacity-60">
            {sending ? "Sending..." : "Send message"}
          </button>
          <p className="text-[11.5px] text-silverDim mt-4 text-center leading-relaxed">
            We use your details only to reply to this enquiry. See our{" "}
            <Link to="/privacy" className="text-gold hover:underline">privacy policy</Link>.
          </p>
        </form>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-[800px] mx-auto mt-10">
          <div className="border border-line rounded-[10px] p-[18px] text-center bg-panel backdrop-blur-sm">
            <div className="font-mono text-[11px] text-silverDim uppercase tracking-wide mb-1.5">Based in</div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Wilrogate%2C+Krugersdorp%2C+Gauteng%2C+South+Africa"
              target="_blank" rel="noopener noreferrer"
              className="text-sm text-ink font-semibold hover:text-gold inline-flex items-center gap-1.5"
            >
              Wilrogate, Krugersdorp
            </a>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Wilrogate%2C+Krugersdorp%2C+Gauteng%2C+South+Africa"
              target="_blank" rel="noopener noreferrer"
              className="block mt-2 text-[12px] text-gold font-semibold hover:underline"
            >
              Get directions
            </a>
          </div>
          <div className="border border-line rounded-[10px] p-[18px] text-center bg-panel backdrop-blur-sm">
            <div className="font-mono text-[11px] text-silverDim uppercase tracking-wide mb-1.5">Response time</div>
            <div className="text-sm text-ink font-semibold">Less than 24 hours</div>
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
