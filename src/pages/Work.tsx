import Layout from "../components/Layout";
import PageHero from "../components/PageHero";

interface Project {
  status: "live" | "portfolio" | "capstone" | "progress";
  statusLabel: string;
  title: string;
  description: string;
  stack: string;
  link?: string;
}

const projects: Project[] = [
  {
    status: "live",
    statusLabel: "Live",
    title: "House of Laundry",
    description:
      "A full e-commerce build for a real laundry business — seven pages, cart functionality, custom themed animations, and dark mode, taken from client brief through to deployment.",
    stack: "React · Tailwind CSS · Netlify",
    link: "https://house-of-laundry.netlify.app",
  },
  {
    status: "portfolio",
    statusLabel: "Portfolio project",
    title: "CreditWise AI",
    description:
      'A personal finance web app with a distinctive "ledger" visual identity — built to bring a credit-risk background directly into a working product.',
    stack: "React 19 · TypeScript · Vite",
  },
  {
    status: "capstone",
    statusLabel: "Capstone project",
    title: "Neighbourloan",
    description:
      "A neighbourhood tool-lending marketplace with a built-in Trust Score system — a founder-track capstone that weaves risk-scoring logic into the product itself.",
    stack: "React · TypeScript · Vite",
  },
  {
    status: "progress",
    statusLabel: "In progress",
    title: "E-commerce build",
    description:
      "A multi-currency online store currently in development for a retail client, with backend and CMS decisions being scoped against the client's actual workflow.",
    stack: "React · TypeScript",
  },
  {
    status: "progress",
    statusLabel: "In progress",
    title: "Corporate site with animated intro",
    description: "A business website currently in build, featuring a custom animated hero sequence designed specifically for the brand.",
    stack: "React · Custom animation",
  },
  {
    status: "progress",
    statusLabel: "In progress",
    title: "Programme & calendar management app",
    description: "A custom scheduling and programme-management tool currently in build for a community organisation, replacing manual calendar coordination.",
    stack: "React · TypeScript · Supabase",
  },
];

const statusStyles: Record<Project["status"], string> = {
  live: "text-[#8fe3a8] border border-[#8fe3a8]/40",
  portfolio: "text-[#8fe3a8] border border-[#8fe3a8]/40",
  capstone: "text-[#8fe3a8] border border-[#8fe3a8]/40",
  progress: "text-gold border border-gold/40",
};

export default function Work() {
  return (
    <Layout>
      <PageHero
        eyebrow="selected work"
        title="What's been built so far"
        description="Cubed Digital Labs is a young studio — here's the real work behind it, shown honestly rather than padded out."
      />

      <section className="px-5 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-[1120px] mx-auto">
          {projects.map((p) => (
            <div key={p.title} className="border border-line rounded-2xl bg-panel backdrop-blur-[14px] p-7 shadow-[0_8px_24px_rgba(0,0,0,.3),inset_0_1px_0_rgba(255,255,255,.05)]">
              <span className={`inline-block font-mono text-[10px] tracking-wide uppercase px-2.5 py-1 rounded-full mb-4 ${statusStyles[p.status]}`}>
                {p.statusLabel}
              </span>
              <h3 className="font-display font-semibold text-lg mb-2.5">{p.title}</h3>
              <p className="text-[13.5px] text-inkDim leading-relaxed mb-3.5">{p.description}</p>
              <div className="font-mono text-[11px] text-silverDim mb-4">{p.stack}</div>
              {p.link && (
                <a href={p.link} target="_blank" rel="noopener noreferrer" className="text-[13px] font-semibold text-gold inline-flex items-center gap-1.5 hover:underline">
                  Visit the live site →
                </a>
              )}
            </div>
          ))}
        </div>

        <p className="max-w-[720px] mx-auto mt-11 text-center text-sm text-inkDim leading-[1.7] border-t border-line pt-8">
          Cubed Digital Labs hasn't worked with dozens of companies yet — and would rather say that plainly than pad this page with reviews that don't exist. What's here is real: a live deployed client site, working products built from scratch, and active projects in progress. If you want to be one of the first client case studies on this page, that's exactly what "Start a project" is for.
        </p>
      </section>
    </Layout>
  );
}
