import { useEffect, useRef } from "react";
import { useTheme } from "../context/ThemeContext";

const glyphs = "01{}<>/=+;()[]#*.:_-%$".split("");
const snippets = [
  "const", "let", "var", "=>", "async", "await", "function", "return", "import", "export", "default",
  "fetch(", "POST", "GET", "PUT", "DELETE", "try", "catch", "finally", "null", "true", "false", "undefined",
  "API", "REST", "GraphQL", "JSON", "props", "useState", "useEffect", "useContext", "render()", "component",
  "<div>", "</div>", "<App/>", "className", "interface", "type", "extends", "implements",
  "SELECT", "INSERT", "UPDATE", "WHERE", "JOIN", "FROM", "INDEX", "schema", "migration",
  "git commit", "git push", "npm run", "yarn add", "build", "deploy", "CI/CD", "docker",
  "status:200", "status:404", "status:500", "token", "auth", "JWT", "OAuth", "POPIA", "encrypt",
  "SSL", "HTTPS", "firewall", "endpoint", "webhook", "cache", "cloud", "server", "cluster", "container",
  "AI", "LLM", "model.predict", "train()", "embedding", "vector", "dataset", "neural",
  "React", "TypeScript", "Node.js", "Python", "SQL", "Supabase", "Vite", "Tailwind", "AWS", "Azure",
];

interface Column {
  x: number;
  y: number;
  speed: number;
  next: number;
  text: string;
  blueTint: boolean;
}

function pick(): string {
  return Math.random() < 0.45
    ? snippets[Math.floor(Math.random() * snippets.length)]
    : glyphs[Math.floor(Math.random() * glyphs.length)];
}

export default function CodeRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  const themeRef = useRef(resolvedTheme);
  themeRef.current = resolvedTheme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cols: Column[] = [];
    let W = 0, H = 0;
    const fontSize = 15;
    let raf = 0;

    function resize() {
      if (!canvas) return;
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
      const count = Math.max(16, Math.floor(W / 62));
      cols = new Array(count).fill(0).map((_, i) => ({
        x: (W / count) * i + (W / count) * 0.5,
        y: Math.random() * -H,
        speed: 0.3 + Math.random() * 0.5,
        next: performance.now() + Math.random() * 4000,
        text: pick(),
        blueTint: Math.random() < 0.55,
      }));
    }

    function frame() {
      if (!ctx) return;
      ctx.clearRect(0, 0, W, H);
      ctx.font = `${fontSize}px 'JetBrains Mono', monospace`;
      ctx.textAlign = "center";
      const now = performance.now();
      cols.forEach((c) => {
        c.y += c.speed;
        if (c.y > H + 40) {
          c.y = -40;
          c.text = pick();
          c.blueTint = Math.random() < 0.55;
        }
        if (now > c.next) {
          c.text = pick();
          c.next = now + 2200 + Math.random() * 3200;
        }
        const fade = 1 - Math.min(1, Math.abs(c.y / H - 0.5) * 1.05);
        const isLight = themeRef.current === "light";
        const alpha = (0.16 + fade * 0.34) * (isLight ? (c.blueTint ? 0.85 : 0.65) : 1);
        ctx.fillStyle = c.blueTint
          ? (isLight ? `rgba(29,78,216,${alpha})` : `rgba(56,140,255,${alpha})`)
          : (isLight ? `rgba(71,85,105,${alpha * 0.85})` : `rgba(148,163,184,${alpha * 0.85})`);
        if (c.blueTint && !isLight) {
          ctx.shadowColor = "rgba(37,99,235,0.75)";
          ctx.shadowBlur = fade > 0.5 ? 12 : 6;
        } else {
          ctx.shadowBlur = 0;
        }
        ctx.fillText(c.text, c.x, c.y);
      });
      raf = requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener("resize", resize);

    if (!reduceMotion) {
      raf = requestAnimationFrame(frame);
    } else {
      ctx.font = `${fontSize}px 'JetBrains Mono', monospace`;
      ctx.textAlign = "center";
      const isLight = themeRef.current === "light";
      cols.forEach((c) => {
        ctx.fillStyle = c.blueTint
          ? (isLight ? "rgba(29,78,216,0.22)" : "rgba(59,130,246,0.18)")
          : (isLight ? "rgba(71,85,105,0.14)" : "rgba(148,163,184,0.14)");
        ctx.fillText(c.text, c.x, Math.random() * H);
      });
    }

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={canvasRef} id="codeRain" />;
}
