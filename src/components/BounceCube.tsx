import { useEffect, useRef, useState } from "react";
import { services } from "../data/services";
import ServiceIcon from "./ServiceIcon";

interface Point { x: number; y: number; }

const pivots = ["0% 0%", "100% 0%", "100% 100%", "0% 100%", "50% 50%"];

const accents: Record<string, { tint: string; glow: string; icon: string }> = {
  "full-stack": { tint: "rgba(37,99,235,.28)", glow: "rgba(37,99,235,.55)", icon: "#93b8ff" },
  cloud: { tint: "rgba(6,182,212,.26)", glow: "rgba(6,182,212,.5)", icon: "#7fe3f4" },
  ai: { tint: "rgba(139,92,246,.30)", glow: "rgba(139,92,246,.55)", icon: "#c4a9ff" },
  staffing: { tint: "rgba(6,182,212,.22)", glow: "rgba(6,182,212,.45)", icon: "#8fe3d0" },
  secure: { tint: "rgba(37,99,235,.24)", glow: "rgba(139,92,246,.4)", icon: "#a8b8ff" },
};

export default function BounceCube() {
  const stageRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const dockRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const stage = stageRef.current;
    const wrap = wrapRef.current;
    const img = imgRef.current;
    const shadow = shadowRef.current;
    if (!stage || !wrap || !img || !shadow) return;

    let hopCount = 0;
    let serviceIdx = 0;
    let cancelled = false;
    const timers: number[] = [];
    let raf = 0;

    function getHalf(): number {
      return wrap!.getBoundingClientRect().width / 2;
    }
    function groundPoint(i: number): Point {
      const item = dockRefs.current[i];
      const sr = stage!.getBoundingClientRect();
      if (!item) return { x: sr.width / 2, y: sr.height * 0.7 - half };
      const ir = item.getBoundingClientRect();
      const touchOverlap = 10; // cube's bottom edge dips slightly into the icon top — a touch, not a cover
      return { x: ir.left + ir.width / 2 - sr.left, y: ir.top - sr.top - half + touchOverlap };
    }

    let half = getHalf();
    let cur = groundPoint(0);
    wrap.style.transform = `translate(${cur.x - half}px, ${cur.y - half}px)`;

    const easeInOutQuad = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

    function moveTo(from: Point, to: Point, duration: number, onDone: () => void) {
      const start = performance.now();
      img!.style.transformOrigin = pivots[hopCount % pivots.length];
      hopCount++;
      const dir = hopCount % 2 === 0 ? 1 : -1;
      const dist = Math.hypot(to.x - from.x, to.y - from.y);
      const hopHeight = Math.min(130, 55 + dist * 0.35);

      function frame(now: number) {
        if (cancelled) return;
        let t = (now - start) / duration;
        if (t > 1) t = 1;
        const lt = easeInOutQuad(t);
        const x = from.x + (to.x - from.x) * lt;
        const yLinear = from.y + (to.y - from.y) * lt;
        const arc = -4 * hopHeight * t * (1 - t);
        const y = yLinear + arc;
        wrap!.style.transform = `translate(${x - half}px, ${y - half}px)`;
        img!.style.transform = `rotate3d(0.15, 1, 0.08, ${dir * t * 360}deg)`;

        const proximity = 1 - Math.min(1, Math.abs(arc) / hopHeight);
        const shadowMax = half * 1.7;
        shadow!.style.width = `${shadowMax * (0.5 + proximity * 0.5)}px`;
        shadow!.style.opacity = `${0.14 + proximity * 0.4}`;
        shadow!.style.left = `${x}px`;
        shadow!.style.top = `${to.y + half - 10}px`;

        if (t < 1) {
          raf = requestAnimationFrame(frame);
        } else {
          cur = to;
          onDone();
        }
      }
      raf = requestAnimationFrame(frame);
    }

    function squashAt(p: Point, cb: () => void) {
      const h = half;
      wrap!.style.transition = "transform .12s ease-out";
      wrap!.style.transform = `translate(${p.x - h}px, ${p.y - h}px) scale(1.15,0.86)`;
      timers.push(window.setTimeout(() => {
        wrap!.style.transition = "transform .4s cubic-bezier(.34,1.35,.64,1)";
        wrap!.style.transform = `translate(${p.x - h}px, ${p.y - h}px) scale(1,1)`;
      }, 120));
      timers.push(window.setTimeout(() => {
        wrap!.style.transition = "";
        cb();
      }, 520));
    }

    function cycle() {
      if (cancelled) return;
      half = getHalf();
      const nextIdx = (serviceIdx + 1) % services.length;
      const from = groundPoint(serviceIdx);
      const to = groundPoint(nextIdx);

      moveTo(from, to, 900, () => {
        serviceIdx = nextIdx;
        setActiveIdx(serviceIdx);
        squashAt(to, () => {
          timers.push(window.setTimeout(cycle, 800));
        });
      });
    }

    // land on Full Stack immediately, then start walking the sequence
    setActiveIdx(0);
    const startTimer = window.setTimeout(cycle, 900);
    timers.push(startTimer);

    let resizeTimer: number;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        half = getHalf();
        cur = groundPoint(serviceIdx);
      }, 200);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      timers.forEach((id) => clearTimeout(id));
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className="relative w-[min(1000px,97vw)] h-[min(66vh,680px)] min-h-[480px] mx-auto mt-6"
    >
      <div className="absolute left-[4%] right-[4%] bottom-[19%] h-px bg-gradient-to-r from-transparent via-white/[.18] to-transparent" />
      <div
        ref={shadowRef}
        className="absolute h-5 rounded-full bg-black/60 blur-[5px]"
        style={{ transform: "translate(-50%,-50%)", transition: "width .08s, opacity .08s" }}
      />

      <div
        ref={wrapRef}
        className="absolute w-[130px] h-[130px] sm:w-[170px] sm:h-[170px] md:w-[210px] md:h-[210px] lg:w-[260px] lg:h-[260px] top-0 left-0 z-[5]"
        style={{ willChange: "transform" }}
      >
        <div
          ref={imgRef}
          className="w-full h-full"
          style={{
            backgroundImage: "url(/cube-logo-crushed.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            mixBlendMode: "screen",
            filter: "drop-shadow(0 6px 20px rgba(0,0,0,.5)) drop-shadow(0 0 22px rgba(37,99,235,.35))",
          }}
        />
      </div>

      <div className="absolute left-0 right-0 bottom-[5%] flex justify-between items-start px-[2%]">
        {services.map((s, i) => {
          const a = accents[s.id];
          const active = activeIdx === i;
          return (
            <div
              key={s.id}
              ref={(el) => { dockRefs.current[i] = el; }}
              className="flex flex-col items-center gap-2.5 flex-1"
            >
              <div
                className={`dock-glass w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-2xl flex items-center justify-center transition-all duration-300 border ${
                  active ? "-translate-y-1.5 border-white/40" : "border-white/12"
                }`}
                style={{
                  // the hero dock stays dark-glass in both themes deliberately —
                  // it's a branded visual centerpiece, not body content, so it keeps
                  // its own consistent look rather than flattening out in light mode
                  background: active
                    ? `linear-gradient(160deg, rgba(255,255,255,.18), ${a.tint}, rgba(11,16,32,.92))`
                    : `linear-gradient(160deg, rgba(255,255,255,.08), ${a.tint}, rgba(11,16,32,.95))`,
                  boxShadow: active
                    ? `0 8px 24px rgba(0,0,0,.4), 0 0 30px ${a.glow}, inset 0 1px 0 rgba(255,255,255,.3)`
                    : `0 4px 14px rgba(0,0,0,.3), 0 0 14px ${a.glow}, inset 0 1px 0 rgba(255,255,255,.15)`,
                }}
              >
                <ServiceIcon
                  id={s.id}
                  className="w-7 h-7 sm:w-9 sm:h-9 md:w-10 md:h-10 relative z-[1]"
                  style={{ color: active ? "#ffffff" : a.icon }}
                />
              </div>
              <div className={`text-[11px] sm:text-sm font-semibold text-center leading-tight transition-colors ${
                active ? "text-ink" : "text-inkDim"
              }`}>
                {s.shortLabel}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
