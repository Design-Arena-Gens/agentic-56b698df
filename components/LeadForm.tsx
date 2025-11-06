"use client";

import { FormEvent, useState } from "react";
import useSWR from "swr";
import { useLeadConfig } from "@/context/LeadConfigContext";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

type LeadPayload = {
  name: string;
  email: string;
  company: string;
  notes: string;
};

export function LeadForm() {
  const { config, updateConfig } = useLeadConfig();
  const [lead, setLead] = useState<LeadPayload>({
    name: "",
    email: "",
    company: "",
    notes: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { data, mutate } = useSWR<{ leads: LeadPayload[] }>("/api/leads", fetcher, {
    revalidateOnFocus: false
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!lead.email || !lead.name) return;

    setIsSubmitting(true);
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ lead })
      });
      setLead({ name: "", email: "", company: "", notes: "" });
      await mutate();
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="space-y-6 rounded-3xl border border-slate-800/70 bg-slate-900/60 p-6 shadow-xl shadow-black/10">
      <div className="space-y-2">
        <h2 className="text-xl font-semibold text-white">Train the agent on your offer</h2>
        <p className="text-sm text-slate-400">
          Everything below is injected into the agent prompt so each conversation mirrors your positioning.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2 text-sm">
          <span className="text-slate-300">Business name</span>
          <input
            value={config.businessName}
            onChange={(event) => updateConfig({ businessName: event.target.value })}
            className="w-full rounded-2xl border border-slate-700/60 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
          />
        </label>
        <label className="space-y-2 text-sm">
          <span className="text-slate-300">Industry</span>
          <input
            value={config.industry}
            onChange={(event) => updateConfig({ industry: event.target.value })}
            className="w-full rounded-2xl border border-slate-700/60 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
          />
        </label>
        <label className="md:col-span-2 space-y-2 text-sm">
          <span className="text-slate-300">Ideal customer profile</span>
          <textarea
            value={config.idealCustomer}
            onChange={(event) => updateConfig({ idealCustomer: event.target.value })}
            className="w-full rounded-2xl border border-slate-700/60 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
            rows={2}
          />
        </label>
        <label className="md:col-span-2 space-y-2 text-sm">
          <span className="text-slate-300">Core value proposition</span>
          <textarea
            value={config.valueProposition}
            onChange={(event) => updateConfig({ valueProposition: event.target.value })}
            className="w-full rounded-2xl border border-slate-700/60 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
            rows={2}
          />
        </label>
        <label className="md:col-span-2 space-y-2 text-sm">
          <span className="text-slate-300">Key differentiators</span>
          <textarea
            value={config.differentiators}
            onChange={(event) => updateConfig({ differentiators: event.target.value })}
            className="w-full rounded-2xl border border-slate-700/60 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
            rows={2}
          />
        </label>
        <label className="space-y-2 text-sm">
          <span className="text-slate-300">Preferred tone</span>
          <select
            value={config.tone}
            onChange={(event) => updateConfig({ tone: event.target.value as typeof config.tone })}
            className="w-full rounded-2xl border border-slate-700/60 bg-slate-950/60 px-4 py-3 text-sm text-white focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
          >
            <option value="friendly">Friendly</option>
            <option value="professional">Professional</option>
            <option value="energetic">Energetic</option>
            <option value="consultative">Consultative</option>
          </select>
        </label>
        <label className="space-y-2 text-sm">
          <span className="text-slate-300">Primary call-to-action</span>
          <input
            value={config.callToAction}
            onChange={(event) => updateConfig({ callToAction: event.target.value })}
            className="w-full rounded-2xl border border-slate-700/60 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
          />
        </label>
      </div>
      <div className="space-y-3 rounded-2xl border border-slate-800/60 bg-slate-950/40 p-4">
        <header className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-white">Capture qualified leads</h3>
          <span className="text-xs text-slate-400">Stored locally · export as CSV</span>
        </header>
        <form onSubmit={handleSubmit} className="grid gap-3 md:grid-cols-2">
          <input
            value={lead.name}
            onChange={(event) => setLead((prev) => ({ ...prev, name: event.target.value }))}
            placeholder="Name"
            className="rounded-2xl border border-slate-700/60 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
            required
          />
          <input
            value={lead.email}
            onChange={(event) => setLead((prev) => ({ ...prev, email: event.target.value }))}
            type="email"
            placeholder="Email"
            className="rounded-2xl border border-slate-700/60 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
            required
          />
          <input
            value={lead.company}
            onChange={(event) => setLead((prev) => ({ ...prev, company: event.target.value }))}
            placeholder="Company"
            className="rounded-2xl border border-slate-700/60 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
          />
          <input
            value={lead.notes}
            onChange={(event) => setLead((prev) => ({ ...prev, notes: event.target.value }))}
            placeholder="Context or call notes"
            className="rounded-2xl border border-slate-700/60 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="md:col-span-2 rounded-2xl bg-primary-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary-400 disabled:cursor-not-allowed disabled:bg-primary-500/50"
          >
            {isSubmitting ? "Saving..." : "Add lead"}
          </button>
        </form>
        <div className="space-y-2 text-xs text-slate-400">
          <p className="font-semibold text-slate-300">Recent leads</p>
          <div className="scrollbar-thin max-h-32 space-y-2 overflow-y-auto">
            {data?.leads?.length ? (
              data.leads.map((item, index) => (
                <div key={`${item.email}-${index}`} className="rounded-xl border border-slate-800/60 bg-slate-900/60 p-3">
                  <div className="flex items-center justify-between text-xs text-slate-200">
                    <span className="font-medium">{item.name}</span>
                    <span className="text-slate-400">{item.company || "N/A"}</span>
                  </div>
                  <p className="text-[11px] text-slate-400">{item.email}</p>
                  {item.notes ? <p className="mt-1 text-[11px] text-slate-400">{item.notes}</p> : null}
                </div>
              ))
            ) : (
              <p className="text-slate-500">No leads captured yet.</p>
            )}
          </div>
          <a
            href="/api/leads?format=csv"
            className="inline-flex items-center gap-2 text-xs font-semibold text-primary-300 transition hover:text-primary-200"
          >
            Export CSV →
          </a>
        </div>
      </div>
    </div>
  );
}
