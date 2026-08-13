import { useEffect, useState } from "react";
import { services } from "../data/services";
import DockTile from "./DockTile";
import SoundToggle from "./SoundToggle";
import { useSound } from "../hooks/useSound";

const accents: Record<string, { tint: string; glow: string; icon: string }> = {
  "full-stack": { tint: "rgba(37,99,235,.28)", glow: "rgba(37,99,235,.55)", icon: "#93b8ff" },
  cloud: { tint: "rgba(6,182,212,.26)", glow: "rgba(6,182,212,.5)", icon: "#7fe3f4" },
  ai: { tint: "rgba(139,92,246,.30)", glow: "rgba(139,92,246,.55)", icon: "#c4a9ff" },
  staffing: { tint: "rgba(6,182,212,.22)", glow: "rgba(6,182,212,.45)", icon: "#8fe3d0" },
  secure: { tint: "rgba(37,99,235,.24)", glow: "rgba(139,92,246,.4)", icon: "#a8b8ff" },
  ecommerce: { tint: "rgba(139,92,246,.24)", glow: "rgba(6,182,212,.45)", icon: "#b9a6ff" },
};

export default function BounceCube() {
  const [activeIdx, setActiveIdx] = useState(0);
  const { enabled, toggle } = useSound();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = window.setInterval(() => {
      setActiveIdx((i) => (i + 1) % services.length);
    }, 2000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative w-full max-w-[1000px] mx-auto flex flex-col items-center gap-8">
      {/* the six disciplines, lighting up one after another */}
      <ul
        className="w-full flex justify-between items-start gap-1 sm:gap-2 px-[2%] list-none m-0 p-0"
        aria-label="What we build"
      >
        {services.map((s, i) => {
          const a = accents[s.id];
          const active = activeIdx === i;
          return (
            <li key={s.id} className="flex flex-col items-center gap-2.5 flex-1 min-w-0">
              <div
                className={`dock-glass w-14 h-14 sm:w-[70px] sm:h-[70px] md:w-[84px] md:h-[84px] rounded-2xl p-2 border transition-all duration-500 ${
                  active ? "-translate-y-3 border-white/80 scale-[1.22]" : "border-white/12"
                }`}
                style={{
                  background: active
                    ? `linear-gradient(160deg, rgba(255,255,255,.42), ${a.tint}, rgba(11,16,32,.82))`
                    : `linear-gradient(160deg, rgba(255,255,255,.08), ${a.tint}, rgba(11,16,32,.95))`,
                  boxShadow: active
                    ? `0 14px 38px rgba(0,0,0,.5), 0 0 34px rgba(255,255,255,.32), 0 0 70px ${a.glow}, 0 0 130px ${a.glow}, 0 0 190px ${a.glow}, inset 0 1px 0 rgba(255,255,255,.75)`
                    : `0 4px 14px rgba(0,0,0,.3), 0 0 12px ${a.glow}, inset 0 1px 0 rgba(255,255,255,.15)`,
                }}
              >
                <DockTile id={s.id} active={active} accent={a.icon} />
              </div>
              <div
                className={`text-[10px] sm:text-xs md:text-[13px] font-semibold text-center leading-tight px-0.5 transition-all duration-500 ${
                  active ? "text-white scale-105" : "text-inkDim"
                }`}
                style={active ? { textShadow: `0 0 14px ${a.glow}, 0 0 28px ${a.glow}` } : undefined}
              >
                {s.shortLabel}
              </div>
            </li>
          );
        })}
      </ul>

      <SoundToggle enabled={enabled} onToggle={toggle} />
    </div>
  );
}
