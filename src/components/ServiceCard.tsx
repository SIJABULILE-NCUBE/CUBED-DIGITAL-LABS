import { useState } from "react";
import ServiceIcon from "./ServiceIcon";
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
  const photo = `/services/${service.id}.jpg`;

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="text-left w-full bg-panel p-0 overflow-hidden group transition-transform duration-300 hover:-translate-y-1"
      >
        <div className="h-[150px] relative overflow-hidden">
          <img
            src={photo}
            alt={service.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {/* gradient scrim keeps the card text legible and ties the photo to the brand palette */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `linear-gradient(to top, var(--c-panel) 2%, ${accent}22 55%, transparent 100%)`,
            }}
          />
          <div className="absolute top-3 left-3 w-9 h-9 rounded-lg flex items-center justify-center backdrop-blur-md border border-white/25 bg-black/35">
            <ServiceIcon id={service.id} className="w-[18px] h-[18px] text-white" />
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
          <div className="h-[150px] -mx-8 -mt-8 md:-mx-9 md:-mt-9 mb-6 overflow-hidden rounded-t-2xl relative">
            <img src={photo} alt={service.title} className="w-full h-full object-cover" />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: `linear-gradient(to top, var(--c-panel) 2%, ${accent}22 60%, transparent 100%)` }}
            />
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
