import { useEffect, useRef, useState } from "react";
import { services } from "../data/services";
import ServiceIcon from "./ServiceIcon";

interface Point { x: number; y: number; }

function buildCorners(half: number): string[] {
  const s = `${half * 2}px`;
  const z = `${half}px`;
  return [
    `0 0 -${z}`, `${s} 0 -${z}`, `${s} ${s} -${z}`, `0 ${s} -${z}`,
    `0 0 ${z}`, `${s} 0 ${z}`, `${s} ${s} ${z}`, `0 ${s} ${z}`,
  ];
}

export default function BounceCube() {
  const stageRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const cubeRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const dockRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const stage = stageRef.current;
    const wrap = wrapRef.current;
    const cube = cubeRef.current;
    const shadow = shadowRef.current;
    if (!stage || !wrap || !cube || !shadow) return;

    let hopCount = 0;
    let serviceIdx = 0;
    let cancelled = false;
    const timers: number[] = [];
    let raf = 0;

    function getHalf(): number {
      return wrap!.getBoundingClientRect().width / 2;
    }
    function apexPoint(): Point {
      const r = stage!.getBoundingClientRect();
      return { x: r.width / 2, y: r.height * 0.1 };
    }
    function groundPoint(i: number): Point {
      const item = dockRefs.current[i];
      if (!item) return apexPoint();
      const ir = item.getBoundingClientRect();
      const sr = stage!.getBoundingClientRect();
      return { x: ir.left + ir.width / 2 - sr.left, y: ir.top - sr.top - 10 };
    }

    let cur = apexPoint();
    let half = getHalf();
    wrap.style.transform = `translate(${cur.x - half}px, ${cur.y - half}px)`;

    const easeInQuad = (t: number) => t * t;
    const easeOutQuad = (t: number) => t * (2 - t);

    function moveTo(from: Point, to: Point, duration: number, ease: (t: number) => number, onDone: () => void) {
      const start = performance.now();
      half = getHalf();
      const corners = buildCorners(half);
      cube!.style.transformOrigin = corners[hopCount % corners.length];
      hopCount++;
      const dir = hopCount % 2 === 0 ? 1 : -1;

      function frame(now: number) {
        if (cancelled) return;
        let t = (now - start) / duration;
        if (t > 1) t = 1;
        const lt = ease(t);
        const x = from.x + (to.x - from.x) * lt;
        const y = from.y + (to.y - from.y) * lt;
        wrap!.style.transform = `translate(${x - half}px, ${y - half}px)`;
        cube!.style.transform = `rotate3d(0.35, 1, 0.15, ${dir * t * 200}deg)`;

        const groundY = groundPoint(serviceIdx).y;
        const heightAbove = Math.max(0, groundY - y);
        const proximity = 1 - Math.min(1, heightAbove / (groundY * 0.85));
        const shadowMax = half * 1.7;
        shadow!.style.width = `${shadowMax * (0.35 + proximity * 0.65)}px`;
        shadow!.style.opacity = `${0.08 + proximity * 0.5}`;
        shadow!.style.left = `${x}px`;
        shadow!.style.top = `${groundY}px`;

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
      wrap!.style.transition = "transform .15s cubic-bezier(.3,0,.6,1)";
      wrap!.style.transform = `translate(${p.x - h}px, ${p.y - h}px) scale(1.28,0.7)`;
      timers.push(window.setTimeout(() => {
        wrap!.style.transition = "transform .13s ease-out";
        wrap!.style.transform = `translate(${p.x - h}px, ${p.y - h - h * 0.4}px) scale(0.94,1.06)`;
      }, 150));
      timers.push(window.setTimeout(() => {
        wrap!.style.transition = "transform .15s cubic-bezier(.4,0,.5,1)";
        wrap!.style.transform = `translate(${p.x - h}px, ${p.y - h}px) scale(1.04,0.97)`;
      }, 280));
      timers.push(window.setTimeout(() => {
        wrap!.style.transition = "transform .1s ease-out";
        wrap!.style.transform = `translate(${p.x - h}px, ${p.y - h}px) scale(1,1)`;
      }, 430));
      timers.push(window.setTimeout(() => {
        wrap!.style.transition = "";
        cb();
      }, 540));
    }

    function cycle() {
      if (cancelled) return;
      const apex = apexPoint();
      const ground = groundPoint(serviceIdx);

      moveTo(apex, ground, 520, easeInQuad, () => {
        setActiveIdx(serviceIdx);
        squashAt(ground, () => {
          timers.push(window.setTimeout(() => {
            moveTo(ground, apex, 480, easeOutQuad, () => {
              timers.push(window.setTimeout(() => {
                serviceIdx = (serviceIdx + 1) % services.length;
                cycle();
              }, 180));
            });
          }, 480));
        });
      });
    }

    const startTimer = window.setTimeout(cycle, 650);
    timers.push(startTimer);

    let resizeTimer: number;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        cur = apexPoint();
        half = getHalf();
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
      className="relative w-[min(820px,96vw)] h-[min(64vh,640px)] min-h-[440px] mx-auto mt-6"
    >
      <div className="absolute left-[6%] right-[6%] bottom-[21%] h-px bg-gradient-to-r from-transparent via-white/[.18] to-transparent" />
      <div
        ref={shadowRef}
        className="absolute h-4 rounded-full bg-black/55 blur-[4px]"
        style={{ transform: "translate(-50%,-50%)", transition: "width .08s, opacity .08s" }}
      />

      <div
        ref={wrapRef}
        className="absolute w-[92px] h-[92px] sm:w-[120px] sm:h-[120px] md:w-[145px] md:h-[145px] lg:w-[175px] lg:h-[175px] top-0 left-0 z-[5]"
        style={{ willChange: "transform" }}
      >
        <div ref={cubeRef} className="cube-scene w-full h-full relative">
          <div className="cube-face w-full h-full" style={{ transform: "translateZ(50%)" }}>
            <span className="face-code">{"const\ncube =\n() => {}"}</span>
          </div>
          <div className="cube-face w-full h-full" style={{ transform: "rotateY(180deg) translateZ(50%)" }}>
            <span className="face-code">{"<div>\n  />\n</div>"}</span>
          </div>
          <div className="cube-face w-full h-full" style={{ transform: "rotateY(90deg) translateZ(50%)" }}>
            <span className="face-code">{"api.get(\n'/data'\n)"}</span>
          </div>
          <div className="cube-face w-full h-full" style={{ transform: "rotateY(-90deg) translateZ(50%)" }}>
            <span className="face-code">{"SELECT *\nFROM\nclients"}</span>
          </div>
          <div className="cube-face w-full h-full" style={{ transform: "rotateX(90deg) translateZ(50%)" }}>
            <span className="face-code">{"git push\norigin\nmain"}</span>
          </div>
          <div className="cube-face w-full h-full" style={{ transform: "rotateX(-90deg) translateZ(50%)" }}>
            <span className="face-code">{"return\n<App/>;"}</span>
          </div>
        </div>
        <div
          className="absolute inset-0 m-auto w-[50%] h-[50%] z-[6] pointer-events-none flex items-center justify-center"
          style={{ filter: "drop-shadow(0 2px 10px rgba(0,0,0,.5)) drop-shadow(0 0 8px rgba(217,181,106,.35))" }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <linearGradient id="cGoldSide" x1="10%" y1="0%" x2="90%" y2="100%">
                <stop offset="0%" stopColor="#7a5a28" />
                <stop offset="100%" stopColor="#4a3618" />
              </linearGradient>
              <linearGradient id="cGoldFront" x1="10%" y1="0%" x2="90%" y2="100%">
                <stop offset="0%" stopColor="#f6e2ab" />
                <stop offset="45%" stopColor="#d9b56a" />
                <stop offset="100%" stopColor="#a5793a" />
              </linearGradient>
            </defs>
            {/* extruded side face, offset down-right to suggest depth */}
            <circle
              cx="52" cy="53" r="32" fill="none" stroke="url(#cGoldSide)" strokeWidth="17"
              strokeLinecap="round" strokeDasharray="168 400" transform="rotate(18 50 50)"
            />
            {/* front bevel face */}
            <circle
              cx="50" cy="50" r="32" fill="none" stroke="url(#cGoldFront)" strokeWidth="16"
              strokeLinecap="round" strokeDasharray="168 400" transform="rotate(18 50 50)"
            />
            {/* thin highlight along the front edge */}
            <circle
              cx="50" cy="50" r="32" fill="none" stroke="rgba(255,244,214,.55)" strokeWidth="1.5"
              strokeLinecap="round" strokeDasharray="168 400" transform="rotate(18 50 50)"
            />
          </svg>
        </div>
      </div>

      <div className="absolute left-0 right-0 bottom-[6%] flex justify-center items-start gap-3 sm:gap-6 md:gap-10 px-2">
        {services.map((s, i) => (
          <div
            key={s.id}
            ref={(el) => { dockRefs.current[i] = el; }}
            className="flex flex-col items-center gap-2 flex-1 max-w-[120px]"
          >
            <div
              className={`w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl border flex items-center justify-center transition-all duration-300 ${
                activeIdx === i
                  ? "border-white/60 bg-white/10 text-white shadow-[0_0_28px_rgba(255,255,255,.4),inset_0_0_14px_rgba(255,255,255,.14)] -translate-y-1"
                  : "border-line bg-black/50 text-inkDim"
              }`}
            >
              <ServiceIcon id={s.id} className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
            </div>
            <div className={`text-[10px] sm:text-xs font-semibold text-center leading-tight transition-colors ${
              activeIdx === i ? "text-ink" : "text-inkDim"
            }`}>
              {s.shortLabel}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
