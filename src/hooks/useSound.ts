import { useCallback, useEffect, useRef, useState } from "react";

const STORAGE_KEY = "cubed-sound";

let sharedCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (sharedCtx) return sharedCtx;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  sharedCtx = new Ctor();
  return sharedCtx;
}

/**
 * All sound is generated with the Web Audio API, so no audio files are needed.
 *
 * IMPORTANT: the AudioContext must be created and resumed synchronously inside a
 * real click handler. Doing it inside a React state updater does not work, because
 * React runs updaters during render, outside the user-gesture call stack, and the
 * browser then leaves audio permanently suspended.
 */
export function useSound() {
  const [enabled, setEnabled] = useState(false);
  const enabledRef = useRef(false);
  enabledRef.current = enabled;

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) === "on") setEnabled(true);
    } catch {
      /* storage unavailable, stay off */
    }
  }, []);

  const toggle = useCallback(() => {
    // unlock audio synchronously, while still inside the click
    const ctx = getCtx();
    ctx?.resume().catch(() => {});
    setEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const canPlay = useCallback(() => {
    if (!enabledRef.current) return null;
    const ctx = sharedCtx;
    if (!ctx || ctx.state !== "running") return null;
    return ctx;
  }, []);

  /** Short dry keyboard click for the typing phase. */
  const click = useCallback(() => {
    const ctx = canPlay();
    if (!ctx) return;
    const now = ctx.currentTime;
    const dur = 0.035;
    const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      // noise burst decaying fast: reads as a key press rather than a beep
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 3);
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 2200;
    filter.Q.value = 1.1;
    const gain = ctx.createGain();
    gain.gain.value = 0.16;
    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start(now);
  }, [canPlay]);

  /** Low wooden knock for blocks landing. */
  const brick = useCallback(() => {
    const ctx = canPlay();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.exponentialRampToValueAtTime(70, now + 0.12);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.14, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.25);

    // a little click of grit on impact
    const nb = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.05), ctx.sampleRate);
    const nd = nb.getChannelData(0);
    for (let i = 0; i < nd.length; i++) nd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / nd.length, 4);
    const ns = ctx.createBufferSource();
    ns.buffer = nb;
    const ng = ctx.createGain();
    ng.gain.value = 0.05;
    ns.connect(ng).connect(ctx.destination);
    ns.start(now);
  }, [canPlay]);

  /** Rising sweep for the "scale forever" phase. */
  const scaleUp = useCallback(() => {
    const ctx = canPlay();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(1400, now + 1.1);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.07, now + 0.25);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.3);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 1.35);
  }, [canPlay]);

  return { enabled, toggle, click, brick, scaleUp };
}
