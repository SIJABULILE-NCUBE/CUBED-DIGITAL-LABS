import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import Seo from "../components/Seo";

export default function NotFound() {
  return (
    <Layout>
      <Seo
        title="Page Not Found | Cubed Digital Labs"
        description="That page does not exist. Head back to the homepage or get in touch."
        path="/404"
      />
      <section className="px-5 pt-[150px] pb-24 text-center">
        <div className="font-mono text-xs tracking-[.18em] uppercase text-silverDim mb-5">error 404</div>
        <h1 className="font-display font-bold text-[clamp(56px,12vw,120px)] text-gradient-gold leading-none mb-4">
          404
        </h1>
        <h2 className="font-display font-semibold text-[clamp(20px,3vw,28px)] text-ink mb-4">
          This page went missing.
        </h2>
        <p className="max-w-[520px] mx-auto text-inkDim text-[15px] leading-relaxed mb-9">
          The link may be broken or the page may have moved. Nothing is broken on your side.
        </p>
        <div className="flex gap-3.5 flex-wrap justify-center">
          <Link to="/" className="bg-blue text-white px-6 py-3 rounded font-semibold text-sm">
            Back to homepage
          </Link>
          <Link
            to="/contact"
            className="border border-line text-ink px-6 py-3 rounded font-semibold text-sm hover:border-silverDim hover:bg-white/[.04]"
          >
            Get in touch
          </Link>
        </div>
      </section>
    </Layout>
  );
}
