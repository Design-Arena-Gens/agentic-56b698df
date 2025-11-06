"use client";

import { useLeadConfig } from "@/context/LeadConfigContext";

export function ValuePropCanvas() {
  const { config } = useLeadConfig();

  return (
    <div className="grid gap-3 rounded-3xl border border-slate-800/70 bg-slate-900/60 p-6 shadow-lg shadow-black/10 md:grid-cols-3">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Buyer Snapshot</p>
        <p className="text-sm text-slate-200">{config.idealCustomer}</p>
        <p className="text-xs text-slate-500">Tone: {config.tone}</p>
      </div>
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Value Proposition</p>
        <p className="text-sm text-slate-200">{config.valueProposition}</p>
        <p className="text-xs text-slate-500">CTA: {config.callToAction}</p>
      </div>
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Differentiators</p>
        <p className="text-sm text-slate-200">{config.differentiators}</p>
      </div>
    </div>
  );
}
