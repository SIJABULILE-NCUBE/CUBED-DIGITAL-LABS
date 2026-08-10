interface MockupProps {
  id: string;
  accent: string;
}

export default function ServiceMockup({ id, accent }: MockupProps) {
  return (
    <svg viewBox="0 0 280 140" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`mg-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.5" />
          <stop offset="100%" stopColor={accent} stopOpacity="0.08" />
        </linearGradient>
      </defs>

      {/* window chrome */}
      <rect x="0" y="0" width="280" height="140" rx="10" style={{ fill: "var(--c-panel)" }} />
      <rect x="0" y="0" width="280" height="24" rx="10" fill="rgba(255,255,255,.04)" />
      <circle cx="16" cy="12" r="3" fill="#ef4444" opacity="0.7" />
      <circle cx="27" cy="12" r="3" fill="#f59e0b" opacity="0.7" />
      <circle cx="38" cy="12" r="3" fill="#22c55e" opacity="0.7" />
      <rect x="60" y="8" width="150" height="8" rx="4" fill="rgba(255,255,255,.08)" />

      {id === "full-stack" && (
        <g>
          <rect x="14" y="36" width="66" height="90" rx="6" fill="url(#mg-full-stack)" />
          <rect x="24" y="46" width="46" height="6" rx="3" fill={accent} opacity="0.5" />
          <rect x="24" y="58" width="34" height="5" rx="2.5" fill="rgba(255,255,255,.15)" />
          <rect x="24" y="68" width="40" height="5" rx="2.5" fill="rgba(255,255,255,.1)" />
          <rect x="24" y="78" width="30" height="5" rx="2.5" fill="rgba(255,255,255,.1)" />
          <rect x="90" y="36" width="176" height="42" rx="6" fill="url(#mg-full-stack)" />
          <rect x="102" y="48" width="60" height="6" rx="3" fill="rgba(255,255,255,.15)" />
          <rect x="102" y="58" width="120" height="5" rx="2.5" fill="rgba(255,255,255,.08)" />
          <rect x="90" y="86" width="84" height="40" rx="6" fill="url(#mg-full-stack)" />
          <rect x="182" y="86" width="84" height="40" rx="6" fill="url(#mg-full-stack)" />
        </g>
      )}

      {id === "cloud" && (
        <g>
          <path d="M60 90a20 20 0 010-40 26 26 0 0150-8 22 22 0 0128 22 18 18 0 01-2 26H60z" fill="url(#mg-cloud)" stroke={accent} strokeOpacity="0.4" strokeWidth="1.5" />
          <path d="M100 66l0 30M92 88l8 10 8-10" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <rect x="150" y="50" width="110" height="10" rx="5" fill="rgba(255,255,255,.08)" />
          <rect x="150" y="50" width="70" height="10" rx="5" fill={accent} opacity="0.55" />
          <rect x="150" y="68" width="110" height="10" rx="5" fill="rgba(255,255,255,.08)" />
          <rect x="150" y="68" width="40" height="10" rx="5" fill={accent} opacity="0.4" />
          <rect x="150" y="86" width="110" height="10" rx="5" fill="rgba(255,255,255,.08)" />
          <rect x="150" y="86" width="90" height="10" rx="5" fill={accent} opacity="0.5" />
        </g>
      )}

      {id === "ai" && (
        <g>
          <rect x="18" y="40" width="140" height="34" rx="14" fill="url(#mg-ai)" />
          <circle cx="34" cy="57" r="3" fill={accent} />
          <circle cx="46" cy="57" r="3" fill={accent} opacity="0.6" />
          <circle cx="58" cy="57" r="3" fill={accent} opacity="0.3" />
          <rect x="110" y="80" width="150" height="34" rx="14" fill="url(#mg-ai)" />
          <rect x="126" y="92" width="90" height="6" rx="3" fill="rgba(255,255,255,.18)" />
          <rect x="126" y="101" width="60" height="5" rx="2.5" fill="rgba(255,255,255,.1)" />
          <circle cx="230" cy="50" r="16" fill="none" stroke={accent} strokeWidth="2" opacity="0.5" />
          <circle cx="230" cy="50" r="4" fill={accent} />
        </g>
      )}

      {id === "staffing" && (
        <g>
          {[0, 1, 2].map((row) => (
            <g key={row} transform={`translate(20 ${40 + row * 30})`}>
              <circle cx="12" cy="10" r="10" fill="url(#mg-staffing)" stroke={accent} strokeOpacity="0.5" />
              <rect x="34" y="4" width="140" height="6" rx="3" fill="rgba(255,255,255,.14)" />
              <rect x="34" y="14" width="90" height="5" rx="2.5" fill="rgba(255,255,255,.08)" />
              <rect x="230" y="3" width="26" height="12" rx="6" fill={accent} opacity="0.35" />
            </g>
          ))}
        </g>
      )}

      {id === "secure" && (
        <g>
          <path d="M140 34l38 14v28c0 26-16 42-38 50-22-8-38-24-38-50V48l38-14z" fill="url(#mg-secure)" stroke={accent} strokeOpacity="0.5" strokeWidth="1.5" />
          <path d="M124 76l11 11 22-24" stroke={accent} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <rect x="14" y="112" width="70" height="8" rx="4" fill="rgba(255,255,255,.08)" />
          <rect x="196" y="112" width="70" height="8" rx="4" fill="rgba(255,255,255,.08)" />
        </g>
      )}
    </svg>
  );
}
