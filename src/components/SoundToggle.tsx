export default function SoundToggle({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      aria-pressed={enabled}
      aria-label={enabled ? "Turn sound off" : "Turn sound on"}
      title={enabled ? "Sound on" : "Sound off"}
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11.5px] font-semibold transition-all ${
        enabled
          ? "border-gold/60 text-gold bg-gold/10"
          : "border-line text-inkDim hover:text-ink hover:border-silverDim"
      }`}
    >
      {enabled ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
          <path d="M11 5L6 9H3v6h3l5 4V5z" strokeLinejoin="round" />
          <path d="M15.5 8.5a5 5 0 010 7M18.5 6a9 9 0 010 12" strokeLinecap="round" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
          <path d="M11 5L6 9H3v6h3l5 4V5z" strokeLinejoin="round" />
          <path d="M16 9.5l5 5M21 9.5l-5 5" strokeLinecap="round" />
        </svg>
      )}
      {enabled ? "Sound on" : "Sound off"}
    </button>
  );
}
