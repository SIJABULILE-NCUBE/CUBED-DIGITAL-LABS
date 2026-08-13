import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import Seo from "../components/Seo";

export default function ThankYou() {
  return (
    <Layout>
      <Seo
        title="Thank You | Cubed Digital Labs"
        description="Your message has been received. We reply to every enquiry in less than 24 hours."
        path="/thank-you"
      />
      <PageHero
        eyebrow="message received"
        title="Thank you."
        description="Your message is with us. We reply to every enquiry in less than 24 hours, usually sooner."
      />
      <section className="px-5 pb-24">
        <div className="max-w-[620px] mx-auto glass-panel rounded-2xl px-8 py-10 text-center">
          <p className="text-inkDim text-[15px] leading-relaxed mb-7">
            If it is urgent, WhatsApp is the fastest way to reach us. Otherwise, sit tight and we will be in touch.
          </p>
          <div className="flex gap-3.5 flex-wrap justify-center">
            <a
              href="https://wa.me/27743314940"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue text-white px-6 py-3 rounded font-semibold text-sm"
            >
              WhatsApp us
            </a>
            <Link
              to="/work"
              className="border border-line text-ink px-6 py-3 rounded font-semibold text-sm hover:border-silverDim hover:bg-white/[.04]"
            >
              See our work
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
