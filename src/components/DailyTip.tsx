import { useMemo } from "react";
import { getTodaysTip } from "../data/tips";

export default function DailyTip() {
  const tip = useMemo(() => getTodaysTip(), []);

  return (
    <div className="max-w-[680px] mx-auto rounded-2xl px-9 py-9 text-center relative overflow-hidden glass-panel">
      <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[.14em] uppercase text-gold
                       border border-gold/35 px-3 py-1.5 rounded-full mb-4">
        ✦ Did you know?
      </div>
      <h3 className="font-display font-semibold text-[clamp(19px,2.4vw,24px)] mb-3.5">{tip.t}</h3>
      <p className="text-inkDim text-[15px] leading-relaxed">{tip.d}</p>
      <div className="mt-5 font-mono text-[11px] text-silverDim tracking-wide">Updates daily at 06:00 SAST</div>
    </div>
  );
}
