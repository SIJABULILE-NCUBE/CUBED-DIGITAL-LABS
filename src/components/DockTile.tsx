import ServiceIcon from "./ServiceIcon";

/**
 * The mini scene shown inside each hero dock tile, so the tiles read as
 * small designed panels rather than plain boxes with an icon dropped in.
 */
export default function DockTile({ id, active, accent }: { id: string; active: boolean; accent: string }) {
  const dim = active ? 0.85 : 0.4;

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      {/* faint scene behind the icon */}
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" style={{ opacity: dim }}>
        {id === "full-stack" && (
          <g stroke={accent} strokeWidth="1.4" fill="none">
            <rect x="14" y="20" width="72" height="16" rx="3" />
            <rect x="14" y="42" width="34" height="38" rx="3" />
            <rect x="54" y="42" width="32" height="17" rx="3" />
            <rect x="54" y="64" width="32" height="16" rx="3" />
          </g>
        )}
        {id === "cloud" && (
          <g stroke={accent} strokeWidth="1.4" fill="none">
            <path d="M30 62a12 12 0 010-24 16 16 0 0130-5 13 13 0 013 29H30z" />
            <path d="M50 44v22M43 60l7 8 7-8" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
        {id === "ai" && (
          <g stroke={accent} strokeWidth="1.3" fill="none">
            <circle cx="50" cy="50" r="9" />
            <circle cx="26" cy="30" r="4" /><circle cx="74" cy="30" r="4" />
            <circle cx="24" cy="70" r="4" /><circle cx="76" cy="70" r="4" />
            <path d="M30 33l13 11M70 33L57 44M28 67l14-10M72 67L58 57" />
          </g>
        )}
        {id === "staffing" && (
          <g stroke={accent} strokeWidth="1.4" fill="none">
            <circle cx="32" cy="38" r="8" /><circle cx="68" cy="38" r="8" /><circle cx="50" cy="30" r="9" />
            <path d="M18 76c0-9 7-15 14-15s14 6 14 15M54 76c0-9 7-15 14-15s14 6 14 15" strokeLinecap="round" />
          </g>
        )}
        {id === "secure" && (
          <g stroke={accent} strokeWidth="1.4" fill="none">
            <path d="M50 18l22 9v17c0 16-10 26-22 32-12-6-22-16-22-32V27z" />
            <path d="M40 50l7 8 14-16" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
        {id === "ecommerce" && (
          <g stroke={accent} strokeWidth="1.4" fill="none">
            <path d="M20 26h9l8 34h30l7-24H32" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="40" cy="72" r="5" /><circle cx="64" cy="72" r="5" />
          </g>
        )}
      </svg>

      <ServiceIcon
        id={id}
        className="relative z-[1] w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 transition-colors duration-300"
        style={{ color: active ? "#ffffff" : accent }}
      />
    </div>
  );
}
