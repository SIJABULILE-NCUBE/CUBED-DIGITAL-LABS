export default function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <header className="relative z-[2] px-5 pt-[150px] pb-[60px] text-center">
      <div className="font-mono text-xs tracking-[.18em] uppercase text-silverDim mb-5 flex items-center justify-center gap-2.5">
        <span className="w-6 h-px bg-line" />
        {eyebrow}
        <span className="w-6 h-px bg-line" />
      </div>
      <h1 className="font-display font-bold text-[clamp(32px,5.5vw,56px)] text-gradient-silver leading-[1.05]">
        {title}
      </h1>
      <p className="max-w-[600px] mx-auto mt-4 text-inkDim text-[16px] leading-relaxed">{description}</p>
    </header>
  );
}
