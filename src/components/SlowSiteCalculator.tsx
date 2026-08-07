import { useState } from "react";

export default function SlowSiteCalculator() {
  const [visitors, setVisitors] = useState(2000);
  const [sale, setSale] = useState(450);
  const [conv, setConv] = useState(2);

  // Illustrative only, based on a widely-cited ~7% conversion impact per second of delay.
  const currentSales = visitors * (conv / 100);
  const currentRevenue = currentSales * sale;
  const lostRevenue = currentRevenue * 0.07;
  const figure = "R " + Math.round(lostRevenue).toLocaleString("en-ZA");

  return (
    <div className="max-w-[720px] mx-auto rounded-2xl p-9 glass-panel">
      <h3 className="font-display font-semibold text-xl text-center mb-2">Slow-site revenue calculator</h3>
      <p className="text-center text-inkDim text-[13.5px] mb-7">
        A rough, illustrative estimate — not a quote — based on a commonly cited industry range for how load-time delays affect conversion.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs text-inkDim mb-1.5 font-mono">Monthly website visitors</label>
          <input
            type="number"
            min={0}
            value={visitors}
            onChange={(e) => setVisitors(parseFloat(e.target.value) || 0)}
            className="w-full bg-bg border border-line rounded-md px-3 py-2.5 text-ink text-sm focus:outline-none focus:border-gold"
          />
        </div>
        <div>
          <label className="block text-xs text-inkDim mb-1.5 font-mono">Average sale value (R)</label>
          <input
            type="number"
            min={0}
            value={sale}
            onChange={(e) => setSale(parseFloat(e.target.value) || 0)}
            className="w-full bg-bg border border-line rounded-md px-3 py-2.5 text-ink text-sm focus:outline-none focus:border-gold"
          />
        </div>
      </div>
      <div className="mb-4">
        <label className="block text-xs text-inkDim mb-1.5 font-mono">Current conversion rate (%)</label>
        <input
          type="number"
          min={0}
          step={0.1}
          value={conv}
          onChange={(e) => setConv(parseFloat(e.target.value) || 0)}
          className="w-full bg-bg border border-line rounded-md px-3 py-2.5 text-ink text-sm focus:outline-none focus:border-gold"
        />
      </div>

      <div className="mt-6 p-[22px] rounded-[10px] bg-gold/[.06] border border-gold/25 text-center">
        <div className="font-display font-bold text-[clamp(24px,4vw,34px)] text-gold">{figure}</div>
        <div className="text-[12.5px] text-inkDim mt-1.5">estimated monthly revenue at risk from a 1-second load delay</div>
      </div>
      <p className="text-[11px] text-silverDim mt-4 text-center leading-relaxed">
        Illustrative only, based on a widely-cited ~7% conversion impact per second of delay. Your actual numbers depend on your traffic, offer, and audience — happy to run real numbers together.
      </p>
    </div>
  );
}
