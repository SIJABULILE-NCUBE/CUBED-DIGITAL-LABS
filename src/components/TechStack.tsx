import { techStack } from "../data/techStack";
import TechIcon from "./TechIcon";

export default function TechStack() {
  return (
    <div className="relative z-[2] px-5 py-10 border-t border-line">
      <div className="text-center font-mono text-[10.5px] tracking-[.14em] uppercase text-silverDim mb-6">
        Technologies we build with
      </div>
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 max-w-[600px] mx-auto">
        {techStack.map((t) => (
          <div key={t.id} className="flex items-center gap-2 text-inkDim hover:text-ink transition-colors">
            <TechIcon id={t.id} className="w-[18px] h-[18px]" style={{ color: t.color }} />
            <span className="text-[12.5px] font-medium">{t.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
