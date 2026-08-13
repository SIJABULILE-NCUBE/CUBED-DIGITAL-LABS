import { useEffect, useRef, useState } from "react";

const LINES = [
  { text: "Code today.", cls: "hero-silver" },
  { text: "Build tomorrow.", cls: "hero-gold" },
  { text: "Scale forever.", cls: "hero-silver" },
];

const SCRAMBLE = "!<>-_\\/[]{}=+*^?#01;()".split("");
const PHASE_MS = 3000;

interface Props {
  onKey: () => void;
  onDone: () => void;
}

/**
 * Each line takes 3 seconds. Characters start as scrambled code glyphs and
 * resolve into the real letter one by one, with a keyboard click as each
 * letter locks in. Original headline colours are preserved on every line.
 */
export default function HeroHeadline({ onKey, onDone }: Props) {
  const [display, setDisplay] = useState<string[]>(["", "", ""]);
  const [caretLine, setCaretLine] = useState(0);
  const [finished, setFinished] = useState(false);
  const raf = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(LINES.map((l) => l.text));
      setFinished(true);
      onDone();
      return;
    }

    const timers: number[] = [];
    const settled = [0, 0, 0]; // how many characters have locked in per line

    function scheduleLine(li: number) {
      const line = LINES[li];
      const lineStart = li * PHASE_MS;
      const revealDur = PHASE_MS - 400;
      const perChar = revealDur / line.text.length;

      timers.push(window.setTimeout(() => setCaretLine(li), lineStart));

      // schedule the "lock in" of each character
      for (let i = 0; i < line.text.length; i++) {
        timers.push(
          window.setTimeout(() => {
            settled[li] = i + 1;
            if (line.text[i] !== " ") onKey();
          }, lineStart + i * perChar + perChar)
        );
      }

      // scramble animation for this line's duration
      const start = performance.now() + lineStart;
      const end = start + revealDur;

      function tick(now: number) {
        if (now < start) {
          raf.current = requestAnimationFrame(tick);
          return;
        }
        const s = settled[li];
        let out = "";
        for (let i = 0; i < line.text.length; i++) {
          if (i < s || line.text[i] === " ") out += line.text[i];
          else out += SCRAMBLE[Math.floor(Math.random() * SCRAMBLE.length)];
        }
        setDisplay((d) => {
          const next = [...d];
          next[li] = out;
          return next;
        });
        if (now < end + 50) raf.current = requestAnimationFrame(tick);
        else {
          setDisplay((d) => {
            const next = [...d];
            next[li] = line.text;
            return next;
          });
        }
      }
      raf.current = requestAnimationFrame(tick);
    }

    // start each line in sequence
    for (let li = 0; li < LINES.length; li++) {
      timers.push(window.setTimeout(() => scheduleLine(li), 0));
    }

    timers.push(
      window.setTimeout(() => {
        setFinished(true);
        onDone();
      }, PHASE_MS * LINES.length)
    );

    return () => {
      timers.forEach(clearTimeout);
      cancelAnimationFrame(raf.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <h1 className="font-display font-bold leading-[1.02] text-[clamp(36px,6.5vw,80px)]">
      {LINES.map((line, li) => (
        <span key={li}>
          <span className={line.cls}>{display[li]}</span>
          {!finished && caretLine === li && <span className="hero-caret" aria-hidden="true" />}
          {li === 0 && <br />}
          {li === 1 && " "}
        </span>
      ))}
      <span className="sr-only">Code today. Build tomorrow. Scale forever.</span>
    </h1>
  );
}
