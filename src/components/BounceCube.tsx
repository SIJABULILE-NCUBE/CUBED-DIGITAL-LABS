import { useEffect, useRef, useState } from "react";
import { services } from "../data/services";
import ServiceIcon from "./ServiceIcon";

const corners = [
  "0 0 -33px", "66px 0 -33px", "66px 66px -33px", "0 66px -33px",
  "0 0 33px", "66px 0 33px", "66px 66px 33px", "0 66px 33px",
];

interface Point { x: number; y: number; }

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

    function apexPoint(): Point {
      const r = stage!.getBoundingClientRect();
      return { x: r.width / 2, y: r.height * 0.07 };
    }
    function groundPoint(i: number): Point {
      const item = dockRefs.current[i];
      if (!item) return apexPoint();
      const ir = item.getBoundingClientRect();
      const sr = stage!.getBoundingClientRect();
      return { x: ir.left + ir.width / 2 - sr.left, y: ir.top - sr.top - 6 };
    }

    let cur = apexPoint();
    wrap.style.transform = `translate(${cur.x - 33}px, ${cur.y - 33}px)`;

    const easeInQuad = (t: number) => t * t;
    const easeOutQuad = (t: number) => t * (2 - t);

    function moveTo(from: Point, to: Point, duration: number, ease: (t: number) => number, onDone: () => void) {
      const start = performance.now();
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
        wrap!.style.transform = `translate(${x - 33}px, ${y - 33}px)`;
        cube!.style.transform = `rotate3d(0.35, 1, 0.15, ${dir * t * 200}deg)`;

        const groundY = groundPoint(serviceIdx).y;
        const heightAbove = Math.max(0, groundY - y);
        const proximity = 1 - Math.min(1, heightAbove / (groundY * 0.85));
        shadow!.style.width = `${52 * (0.35 + proximity * 0.65)}px`;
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
      wrap!.style.transition = "transform .15s cubic-bezier(.3,0,.6,1)";
      wrap!.style.transform = `translate(${p.x - 33}px, ${p.y - 33}px) scale(1.28,0.7)`;
      timers.push(window.setTimeout(() => {
        wrap!.style.transition = "transform .13s ease-out";
        wrap!.style.transform = `translate(${p.x - 33}px, ${p.y - 33 - 13}px) scale(0.94,1.06)`;
      }, 150));
      timers.push(window.setTimeout(() => {
        wrap!.style.transition = "transform .15s cubic-bezier(.4,0,.5,1)";
        wrap!.style.transform = `translate(${p.x - 33}px, ${p.y - 33}px) scale(1.04,0.97)`;
      }, 280));
      timers.push(window.setTimeout(() => {
        wrap!.style.transition = "transform .1s ease-out";
        wrap!.style.transform = `translate(${p.x - 33}px, ${p.y - 33}px) scale(1,1)`;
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
    <div ref={stageRef} className="relative w-[min(680px,94vw)] h-[min(58vh,560px)] min-h-[380px] mx-auto mt-5">
      <div className="absolute left-[6%] right-[6%] bottom-[19%] h-px bg-gradient-to-r from-transparent via-white/[.18] to-transparent" />
      <div
        ref={shadowRef}
        className="absolute w-14 h-[13px] rounded-full bg-black/55 blur-[3px]"
        style={{ transform: "translate(-50%,-50%)", transition: "width .08s, opacity .08s" }}
      />

      <div ref={wrapRef} className="absolute w-[66px] h-[66px] top-0 left-0 z-[5]" style={{ willChange: "transform" }}>
        <div ref={cubeRef} className="cube-scene w-full h-full relative">
          <div className="cube-face w-[66px] h-[66px]" style={{ transform: "translateZ(33px)" }}>
            <span className="face-code">{"const\ncube =\n() => {}"}</span>
          </div>
          <div className="cube-face w-[66px] h-[66px]" style={{ transform: "rotateY(180deg) translateZ(33px)" }}>
            <span className="face-code">{"<div>\n  />\n</div>"}</span>
          </div>
          <div className="cube-face w-[66px] h-[66px]" style={{ transform: "rotateY(90deg) translateZ(33px)" }}>
            <span className="face-code">{"api.get(\n'/data'\n)"}</span>
          </div>
          <div className="cube-face w-[66px] h-[66px]" style={{ transform: "rotateY(-90deg) translateZ(33px)" }}>
            <span className="face-code">{"SELECT *\nFROM\nclients"}</span>
          </div>
          <div className="cube-face w-[66px] h-[66px]" style={{ transform: "rotateX(90deg) translateZ(33px)" }}>
            <span className="face-code">{"git push\norigin\nmain"}</span>
          </div>
          <div className="cube-face w-[66px] h-[66px]" style={{ transform: "rotateX(-90deg) translateZ(33px)" }}>
            <span className="face-code">{"return\n<App/>;"}</span>
          </div>
        </div>
        <div
          className="absolute inset-0 m-auto w-[30px] h-[30px] z-[6] pointer-events-none flex items-center justify-center"
          style={{ filter: "drop-shadow(0 0 8px rgba(217,181,106,.5))" }}
        >
          <svg viewBox="0 0 40 40" className="w-full h-full">
            <polygon points="20,2 36,11 36,29 20,38 4,29 4,11" fill="none" stroke="#d9b56a" strokeWidth="1.3" />
            <text x="20" y="26" textAnchor="middle" fontFamily="Space Grotesk" fontWeight={700} fontSize="16" fill="#d9b56a">C</text>
          </svg>
        </div>
      </div>

      <div className="absolute left-0 right-0 bottom-[6%] flex justify-center gap-2.5 md:gap-6">
        {services.map((s, i) => (
          <div
            key={s.id}
            ref={(el) => { dockRefs.current[i] = el; }}
            className="flex flex-col items-center gap-2"
          >
            <div
              className={`w-[38px] h-[38px] rounded-[9px] border flex items-center justify-center backdrop-blur-sm transition-all duration-300 ${
                activeIdx === i
                  ? "border-white/60 bg-white/10 text-white shadow-[0_0_24px_rgba(255,255,255,.4),inset_0_0_12px_rgba(255,255,255,.14)] -translate-y-[3px]"
                  : "border-line bg-black/40 text-inkDim"
              }`}
            >
              <ServiceIcon id={s.id} className="w-[18px] h-[18px]" />
            </div>
            <div className={`text-[9px] md:text-[10.5px] font-semibold text-center max-w-[52px] md:max-w-[70px] leading-tight transition-colors ${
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
