import { useEffect, useRef } from "react";

interface Cube {
  x: number; y: number; size: number;
  vx: number; vy: number;
  rot: number; vrot: number;
  hue: number; alpha: number;
  phase: number;
}

/** Small wireframe cubes drifting slowly behind the hero content. */
export default function FloatingCubes() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0, H = 0, raf = 0;
    let cubes: Cube[] = [];

    function resize() {
      const parent = canvas!.parentElement;
      W = canvas!.width = parent ? parent.clientWidth : window.innerWidth;
      H = canvas!.height = parent ? parent.clientHeight : window.innerHeight;
      // Spread cubes over a jittered grid so they cover the whole hero evenly
      // instead of clumping to one side, which pure random placement tends to do.
      const cols = Math.max(6, Math.round(W / 150));
      const rows = Math.max(4, Math.round(H / 150));
      const cellW = W / cols;
      const cellH = H / rows;
      cubes = [];
      for (let cx = 0; cx < cols; cx++) {
        for (let cy = 0; cy < rows; cy++) {
          cubes.push({
            x: cellW * (cx + 0.15 + Math.random() * 0.7),
            y: cellH * (cy + 0.15 + Math.random() * 0.7),
            size: 5 + Math.random() * 10,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.26,
            rot: Math.random() * Math.PI,
            vrot: (Math.random() - 0.5) * 0.007,
            hue: Math.random() < 0.5 ? 213 : 189,
            alpha: 0.45 + Math.random() * 0.45,
            phase: Math.random() * Math.PI * 2,
          });
        }
      }
    }

    function drawCube(c: Cube, time = 0) {
      const s = c.size;
      const d = s * 0.42; // depth offset for the back face
      // slow twinkle so the cubes visibly light up rather than sitting flat
      const twinkle = 0.68 + 0.32 * Math.sin(time / 1100 + c.phase);
      const a = Math.min(1, c.alpha * twinkle);
      ctx!.save();
      ctx!.translate(c.x, c.y);
      ctx!.rotate(c.rot);
      ctx!.strokeStyle = `hsla(${c.hue}, 100%, 78%, ${a})`;
      ctx!.lineWidth = 1.1;
      ctx!.shadowColor = `hsla(${c.hue}, 100%, 68%, ${a})`;
      ctx!.shadowBlur = 10;

      // front face
      ctx!.strokeRect(-s / 2, -s / 2, s, s);
      // back face
      ctx!.strokeRect(-s / 2 + d, -s / 2 - d, s, s);
      // connecting edges
      ctx!.beginPath();
      ctx!.moveTo(-s / 2, -s / 2); ctx!.lineTo(-s / 2 + d, -s / 2 - d);
      ctx!.moveTo(s / 2, -s / 2); ctx!.lineTo(s / 2 + d, -s / 2 - d);
      ctx!.moveTo(-s / 2, s / 2); ctx!.lineTo(-s / 2 + d, s / 2 - d);
      ctx!.moveTo(s / 2, s / 2); ctx!.lineTo(s / 2 + d, s / 2 - d);
      ctx!.stroke();
      ctx!.restore();
    }

    function frame() {
      ctx!.clearRect(0, 0, W, H);
      const time = performance.now();
      cubes.forEach((c) => {
        c.x += c.vx; c.y += c.vy; c.rot += c.vrot;
        const m = c.size * 2;
        if (c.x < -m) c.x = W + m;
        if (c.x > W + m) c.x = -m;
        if (c.y < -m) c.y = H + m;
        if (c.y > H + m) c.y = -m;
        drawCube(c, time);
      });
      raf = requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener("resize", resize);
    if (!reduce) raf = requestAnimationFrame(frame);
    else cubes.forEach((c) => drawCube(c, 0));

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }} />;
}
