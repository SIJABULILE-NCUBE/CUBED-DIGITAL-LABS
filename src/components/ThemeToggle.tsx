import { useTheme } from "../context/ThemeContext";

const options = [
  { id: "light" as const, label: "Light" },
  { id: "dark" as const, label: "Dark" },
  { id: "system" as const, label: "System" },
];

function Icon({ id }: { id: "light" | "dark" | "system" }) {
  if (id === "light") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
        <circle cx="12" cy="12" r="4.2" />
        <path d="M12 2.5v2.5M12 19v2.5M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M2.5 12h2.5M19 12h2.5M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === "dark") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
        <path d="M20 14.5A8.5 8.5 0 019.5 4a8.5 8.5 0 1010.5 10.5z" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
      <rect x="3" y="4.5" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16.5V20" strokeLinecap="round" />
    </svg>
  );
}

export default function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { theme, setTheme } = useTheme();

  return (
    <div
      className={`inline-flex items-center gap-0.5 rounded-full border border-line bg-panel p-0.5 ${compact ? "" : ""}`}
      role="radiogroup"
      aria-label="Theme"
    >
      {options.map((opt) => {
        const active = theme === opt.id;
        return (
          <button
            key={opt.id}
            role="radio"
            aria-checked={active}
            onClick={() => setTheme(opt.id)}
            title={opt.label}
            className={`flex items-center justify-center gap-1.5 rounded-full transition-all duration-200 ${
              compact ? "w-8 h-8" : "px-3 py-1.5"
            } ${
              active
                ? "bg-blue text-white"
                : "text-inkDim hover:text-ink"
            }`}
          >
            <Icon id={opt.id} />
            {!compact && <span className="text-[11.5px] font-semibold">{opt.label}</span>}
          </button>
        );
      })}
    </div>
  );
}
