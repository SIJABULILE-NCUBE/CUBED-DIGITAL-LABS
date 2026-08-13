import { useEffect, useRef, useState } from "react";

/**
 * Reads a passage aloud using the browser's built-in speech synthesis,
 * so nothing extra has to be hosted or downloaded.
 */
export default function ListenButton({ text }: { text: string }) {
  const [speaking, setSpeaking] = useState(false);
  const [supported, setSupported] = useState(true);
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    setSupported(typeof window !== "undefined" && "speechSynthesis" in window);
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  function toggle() {
    if (!supported) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.96;
    u.pitch = 1;
    // prefer a South African or British English voice where one is available
    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find((v) => /en-ZA/i.test(v.lang)) ||
      voices.find((v) => /en-GB/i.test(v.lang)) ||
      voices.find((v) => /^en/i.test(v.lang));
    if (preferred) u.voice = preferred;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    utterRef.current = u;
    window.speechSynthesis.speak(u);
    setSpeaking(true);
  }

  if (!supported) return null;

  return (
    <button
      onClick={toggle}
      aria-label={speaking ? "Stop reading this section aloud" : "Listen to this section read aloud"}
      title={speaking ? "Stop" : "Listen"}
      className="inline-flex items-center justify-center w-11 h-11 rounded-full border transition-all"
      style={{
        color: "#E7DEFF",
        borderColor: "rgba(167,139,250,.55)",
        background: "linear-gradient(155deg, rgba(139,92,246,.28), rgba(30,20,60,.6))",
        boxShadow: "0 0 22px rgba(139,92,246,.35), inset 0 1px 0 rgba(255,255,255,.25)",
      }}
    >
      {speaking ? (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
          <rect x="6" y="5" width="4" height="14" rx="1" />
          <rect x="14" y="5" width="4" height="14" rx="1" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5" aria-hidden="true">
          <path d="M11 5L6 9H3v6h3l5 4V5z" strokeLinejoin="round" />
          <path d="M15.5 8.5a5 5 0 010 7M18.5 6a9 9 0 010 12" strokeLinecap="round" />
        </svg>
      )}
    </button>
  );
}
