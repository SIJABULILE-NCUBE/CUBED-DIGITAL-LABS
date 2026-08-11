import type { CSSProperties } from "react";

export default function ServiceIcon({ id, className, style }: { id: string; className?: string; style?: CSSProperties }) {
  const common = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, className, style };

  switch (id) {
    case "full-stack":
      return (
        <svg {...common}>
          <path d="M4 6h16v12H4z" />
          <path d="M8 10l-2 2 2 2M16 10l2 2-2 2" />
        </svg>
      );
    case "cloud":
      return (
        <svg {...common}>
          <path d="M6 18a4 4 0 010-8 5 5 0 019.6-1.5A4.5 4.5 0 0118.5 18H6z" />
        </svg>
      );
    case "ai":
      return (
        <svg {...common}>
          <rect x="8" y="8" width="8" height="8" rx="1" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
        </svg>
      );
    case "staffing":
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3" />
          <circle cx="17" cy="9" r="2.4" />
          <path d="M3 20c0-3 3-5 6-5s6 2 6 5M14 15c2 0 5 1.4 5 5" />
        </svg>
      );
    case "secure":
      return (
        <svg {...common}>
          <path d="M12 2l7 3v6c0 5-3 8-7 11-4-3-7-6-7-11V5z" />
        </svg>
      );
    case "ecommerce":
      return (
        <svg {...common}>
          <path d="M4 5h2l2.2 9.5a1.5 1.5 0 001.5 1.2h7.4a1.5 1.5 0 001.5-1.2L20 8H7" />
          <circle cx="10" cy="19" r="1.3" />
          <circle cx="17.5" cy="19" r="1.3" />
        </svg>
      );
    default:
      return null;
  }
}
