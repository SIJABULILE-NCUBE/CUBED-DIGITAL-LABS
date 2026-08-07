import { techStack } from "../data/techStack";
import TechIcon from "./TechIcon";

export default function TechStack() {
  return (
    <div className="relative z-[2] px-5 md:px-10 py-12 border-t border-line">
      <div className="text-center font-mono text-[10.5px] tracking-[.14em] uppercase text-silverDim mb-8">
        Some of the modern technologies we build with
      </div>
      <div className="flex flex-wrap items-center justify-between gap-y-7 max-w-[1120px] mx-auto">
        {techStack.map((t, i) => (
          <div
            key={t.id}
            className="flex items-center gap-2.5 text-inkDim hover:text-ink transition-colors"
            style={{ animation: `dockBreathe 4s ease-in-out ${i * 0.3}s infinite` }}
          >
            <TechIcon id={t.id} className="w-6 h-6 md:w-7 md:h-7" style={{ color: t.color }} />
            <span className="text-[14px] md:text-[15px] font-semibold">{t.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
