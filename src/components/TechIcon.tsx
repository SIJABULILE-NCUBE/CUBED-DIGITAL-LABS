import type { CSSProperties } from "react";

export default function TechIcon({ id, className, style }: { id: string; className?: string; style?: CSSProperties }) {
  const common = { className, viewBox: "0 0 24 24", style };

  switch (id) {
    case "html":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M4 3l1.5 17L12 22l6.5-2L20 3H4z" />
          <path d="M7 7h10l-.4 4.5H9.8M7.4 11.5l.3 3.5 4.3 1.2 4.3-1.2.3-3.5" />
        </svg>
      );
    case "css":
      // simple wind/wave mark standing in for Tailwind
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M4 9c1.5-2.5 3.5-2.5 5 0s3.5 2.5 5 0 3.5-2.5 5 0" />
          <path d="M4 15c1.5-2.5 3.5-2.5 5 0s3.5 2.5 5 0 3.5-2.5 5 0" />
        </svg>
      );
    case "js":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.7">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M9 9v7a1.8 1.8 0 01-3.4.8" strokeLinecap="round" />
          <path d="M14 9v5.2a1.9 1.9 0 003.8 0c0-1-1-1.4-1.9-1.7-.9-.3-1.9-.7-1.9-1.7a1.7 1.7 0 013.4-.3" strokeLinecap="round" />
        </svg>
      );
    case "ts":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.7">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M7.5 9h5M10 9v8" strokeLinecap="round" />
          <path d="M14.2 15.3a1.9 1.9 0 003.6-.6c0-1-1-1.4-1.9-1.7-.9-.3-1.9-.7-1.9-1.7a1.7 1.7 0 013.4-.3" strokeLinecap="round" />
        </svg>
      );
    case "react":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.4">
          <ellipse cx="12" cy="12" rx="9" ry="3.6" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
          <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
        </svg>
      );
    case "vite":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
          <path d="M20 4L12 21 4 4l8 3.2L20 4z" />
        </svg>
      );
    case "nextjs":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.7">
          <circle cx="12" cy="12" r="9" />
          <path d="M9 8v8M9 8l6.5 8M15.5 8v5.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "node":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
          <path d="M12 2.5L20 7v10l-8 4.5-8-4.5V7l8-4.5z" />
          <path d="M9 12.2c0-1 1-1.4 1.9-1.7.9-.3 1.9-.7 1.9-1.7a1.9 1.9 0 00-3.6.6M9.2 14.5a1.9 1.9 0 003.6-.6c0-1-1-1.4-1.9-1.7" strokeLinecap="round" />
        </svg>
      );
    case "sql":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.7">
          <ellipse cx="12" cy="6" rx="7" ry="2.6" />
          <path d="M5 6v6c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6V6" />
          <path d="M5 12v6c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6v-6" />
        </svg>
      );
    default:
      return null;
  }
}
