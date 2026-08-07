import { useState } from "react";
import ServiceIcon from "./ServiceIcon";
import Modal from "./Modal";
import type { Service } from "../data/services";

const gradients: Record<string, string> = {
  "full-stack": "linear-gradient(140deg, rgba(37,99,235,.35), rgba(17,24,39,1) 70%)",
  cloud: "linear-gradient(140deg, rgba(37,99,235,.25), rgba(6,182,212,.20), rgba(17,24,39,1) 75%)",
  ai: "linear-gradient(140deg, rgba(139,92,246,.35), rgba(17,24,39,1) 70%)",
  staffing: "linear-gradient(140deg, rgba(6,182,212,.28), rgba(17,24,39,1) 70%)",
  secure: "linear-gradient(140deg, rgba(37,99,235,.28), rgba(139,92,246,.15), rgba(17,24,39,1) 75%)",
};

export default function ServiceCard({ service }: { service: Service }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="text-left w-full bg-panel p-0 overflow-hidden group transition-transform duration-300 hover:-translate-y-1"
      >
        <div
          className="h-[130px] flex items-center justify-center relative overflow-hidden"
          style={{ background: gradients[service.id] }}
        >
          <ServiceIcon id={service.id} className="w-10 h-10 text-white/70 group-hover:scale-110 group-hover:text-white transition-all duration-300" />
          <span className="absolute bottom-2 right-3 font-mono text-[9px] tracking-wide text-white/30 uppercase">Image placeholder</span>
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
          <div
            className="h-[100px] -mx-8 -mt-8 md:-mx-9 md:-mt-9 mb-6 flex items-center justify-center rounded-t-2xl"
            style={{ background: gradients[service.id] }}
          >
            <ServiceIcon id={service.id} className="w-9 h-9 text-white/80" />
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
