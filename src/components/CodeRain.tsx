import { useEffect, useRef } from "react";

const glyphs = "01{}<>/=+;()[]#*.:_-%$".split("");
const snippets = [
  "const", "let", "var", "=>", "async", "await", "function", "return", "import", "export", "default",
  "fetch(", "POST", "GET", "PUT", "PATCH", "DELETE", "try", "catch", "finally", "throw", "null", "true", "false", "undefined",
  "API", "REST", "GraphQL", "JSON", "XML", "YAML", "props", "state", "useState", "useEffect", "useMemo", "useRef",
  "useContext", "useReducer", "render()", "component", "hook", "context", "reducer", "dispatch",
  "<div>", "</div>", "<App/>", "<main>", "<form>", "className", "onClick", "onChange", "href", "src",
  "interface", "type", "enum", "extends", "implements", "generic", "readonly", "Partial<T>", "Record<K,V>",
  "SELECT", "INSERT", "UPDATE", "DELETE", "WHERE", "JOIN", "GROUP BY", "ORDER BY", "FROM", "INDEX",
  "schema", "migration", "query", "mutation", "transaction", "rollback", "primary key", "foreign key",
  "git commit", "git push", "git pull", "git merge", "git rebase", "branch", "npm run", "npm install",
  "yarn add", "pnpm", "build", "deploy", "rollout", "CI/CD", "pipeline", "docker", "kubernetes", "container",
  "status:200", "status:201", "status:301", "status:404", "status:500", "token", "auth", "JWT", "OAuth",
  "session", "cookie", "encrypt", "hash", "bcrypt", "SSL", "TLS", "HTTPS", "firewall", "POPIA", "GDPR",
  "endpoint", "webhook", "middleware", "cache", "redis", "queue", "cron", "cloud", "server", "serverless",
  "cluster", "load balancer", "CDN", "DNS", "uptime", "latency", "throughput", "scale", "replica",
  "AI", "LLM", "prompt", "model.predict", "train()", "embedding", "vector", "dataset", "neural", "inference",
  "fine-tune", "chatbot", "automation", "agent", "RAG",
  "React", "TypeScript", "JavaScript", "Node.js", "Next.js", "Python", "SQL", "PostgreSQL", "Supabase",
  "Vite", "Tailwind", "AWS", "Azure", "Netlify", "Vercel", "Git", "GitHub", "REST",
  "responsive", "accessible", "a11y", "SEO", "lighthouse", "bundle", "lazy load", "hydrate",
  "test()", "expect()", "assert", "mock", "coverage", "debug", "refactor", "lint", "format",
];

interface Column {
  x: number;
  y: number;
  speed: number;
  next: number;
  text: string;
  blueTint: boolean;
  phase: number;
}

function pick(): string {
  return Math.random() < 0.45
    ? snippets[Math.floor(Math.random() * snippets.length)]
    : glyphs[Math.floor(Math.random() * glyphs.length)];
}

export default function CodeRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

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
        blueTint: Math.random() < 0.62,
        phase: Math.random() * Math.PI * 2,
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
          c.blueTint = Math.random() < 0.62;
        }
        if (now > c.next) {
          c.text = pick();
          c.next = now + 2200 + Math.random() * 3200;
        }
        const fade = 1 - Math.min(1, Math.abs(c.y / H - 0.5) * 1.05);
        // each column pulses on its own cycle so words visibly light up as they fall
        const pulse = 0.72 + 0.28 * Math.sin(now / 900 + c.phase);
        const alpha = (0.34 + fade * 0.5) * pulse;
        ctx.fillStyle = c.blueTint
          ? `rgba(125,185,255,${alpha})`
          : `rgba(205,218,236,${alpha * 0.82})`;
        if (c.blueTint) {
          ctx.shadowColor = "rgba(96,165,250,1)";
          ctx.shadowBlur = 10 + fade * 12;
        } else {
          ctx.shadowColor = "rgba(190,205,225,0.55)";
          ctx.shadowBlur = 5;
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
      cols.forEach((c) => {
        ctx.fillStyle = c.blueTint ? "rgba(125,185,255,0.34)" : "rgba(205,218,236,0.24)";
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
