import { useRef, useState } from "react";

export interface FaqEntry {
  q: string;
  a: string;
}

function FaqItem({ entry, open, onToggle }: { entry: FaqEntry; open: boolean; onToggle: () => void }) {
  const answerRef = useRef<HTMLDivElement>(null);

  return (
    <div className="glass-panel-item bg-panel backdrop-blur-[14px]">
      <button
        onClick={onToggle}
        className="w-full text-left bg-transparent border-none text-ink font-display font-semibold text-[15px]
                   px-6 py-[22px] cursor-pointer flex justify-between items-center gap-4"
      >
        {entry.q}
        <span className={`text-xl text-gold font-normal shrink-0 transition-transform duration-300 ${open ? "rotate-45" : ""}`}>+</span>
      </button>
      <div
        ref={answerRef}
        className="overflow-hidden transition-[max-height] duration-300 ease-in-out"
        style={{ maxHeight: open && answerRef.current ? answerRef.current.scrollHeight : 0 }}
      >
        <p className="px-6 pb-[22px] text-sm text-inkDim leading-relaxed">{entry.a}</p>
      </div>
    </div>
  );
}

export default function FaqAccordion({ items }: { items: FaqEntry[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <div className="max-w-[800px] mx-auto flex flex-col gap-px bg-line border border-line rounded-[10px] overflow-hidden">
      {items.map((item, i) => (
        <FaqItem key={item.q} entry={item} open={openIdx === i} onToggle={() => setOpenIdx(openIdx === i ? null : i)} />
      ))}
    </div>
  );
}
