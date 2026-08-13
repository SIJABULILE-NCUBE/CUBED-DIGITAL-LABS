import { useMemo } from "react";
import { getTodaysTip } from "../data/tips";

export default function DailyTip() {
  const tip = useMemo(() => getTodaysTip(), []);

  return (
    <div className="tip-card max-w-[720px] mx-auto rounded-2xl px-9 py-10 text-center relative overflow-hidden">
      <div className="tip-badge inline-flex items-center gap-2 text-[11px] tracking-[.14em] uppercase px-3.5 py-1.5 rounded-full mb-5 font-mono">
        <span aria-hidden="true">✦</span> Did you know?
      </div>
      <h3 className="font-display font-bold text-[clamp(20px,2.6vw,27px)] mb-3.5 tip-title">{tip.t}</h3>
      <p className="text-[15px] leading-relaxed tip-body">{tip.d}</p>
    </div>
  );
}
