import { useState } from "react";
import ServiceIcon from "./ServiceIcon";
import ServiceMockup from "./ServiceMockup";
import Modal from "./Modal";
import type { Service } from "../data/services";

const accentColors: Record<string, string> = {
  "full-stack": "#2563EB",
  cloud: "#06B6D4",
  ai: "#8B5CF6",
  staffing: "#06B6D4",
  secure: "#2563EB",
};

export default function ServiceCard({ service }: { service: Service }) {
  const [open, setOpen] = useState(false);
  const accent = accentColors[service.id];

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="text-left w-full bg-panel p-0 overflow-hidden group transition-transform duration-300 hover:-translate-y-1"
      >
        <div className="dock-glass h-[130px] relative overflow-hidden">
          <ServiceMockup id={service.id} accent={accent} />
          <div className="absolute bottom-2 right-3 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
            <ServiceIcon id={service.id} className="w-4 h-4" style={{ color: accent }} />
          </div>
        </div>
        <div className="p-[26px_24px]">
          <h3 className="font-display font-semibold text-[16.5px] mb-2 group-hover:text-gold transition-colors">{service.title}</h3>
          <p className="text-[13.5px] text-inkDim leading-relaxed">{service.description}</p>
          <div className="flex items-center justify-between mt-3.5">
            <span className="font-mono text-[10.5px] tracking-wide text-gold border border-gold/40 px-2.5 py-1 rounded-full">
              {service.tag}
            </span>
            <span className="text-[12px] text-silverDim group-hover:text-ink transition-colors">Tap to read more →</span>
          </div>
        </div>
      </button>

      {open && (
        <Modal onClose={() => setOpen(false)}>
          <div className="dock-glass h-[110px] -mx-8 -mt-8 md:-mx-9 md:-mt-9 mb-6 overflow-hidden rounded-t-2xl">
            <ServiceMockup id={service.id} accent={accent} />
          </div>
          <h3 className="font-display font-semibold text-2xl mb-3">{service.title}</h3>
          <p className="text-inkDim text-[14.5px] leading-relaxed mb-5">{service.description}</p>
          <ul className="space-y-3">
            {service.details.map((d) => (
              <li key={d} className="flex gap-3 text-[13.5px] text-inkDim leading-relaxed">
                <span className="text-gold shrink-0 mt-0.5">✦</span>
                {d}
              </li>
            ))}
          </ul>
        </Modal>
      )}
    </>
  );
}
