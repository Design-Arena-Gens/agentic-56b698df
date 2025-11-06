"use client";

import { createContext, useContext, useMemo, useState } from "react";

export type LeadConfig = {
  businessName: string;
  industry: string;
  idealCustomer: string;
  valueProposition: string;
  differentiators: string;
  tone: "friendly" | "professional" | "energetic" | "consultative";
  callToAction: string;
};

const defaultConfig: LeadConfig = {
  businessName: "Acme Solutions",
  industry: "B2B SaaS",
  idealCustomer: "Operations managers at mid-market logistics companies",
  valueProposition: "Automate route planning to reduce delivery costs by 23%",
  differentiators: "Real-time optimization, plug-and-play integrations, predictive analytics",
  tone: "consultative",
  callToAction: "Book a 20-minute discovery call"
};

type LeadConfigContextValue = {
  config: LeadConfig;
  updateConfig: (partial: Partial<LeadConfig>) => void;
};

const LeadConfigContext = createContext<LeadConfigContextValue | undefined>(undefined);

export function LeadConfigProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<LeadConfig>(defaultConfig);

  const value = useMemo(
    () => ({
      config,
      updateConfig: (partial: Partial<LeadConfig>) =>
        setConfig((prev) => ({
          ...prev,
          ...partial
        }))
    }),
    [config]
  );

  return <LeadConfigContext.Provider value={value}>{children}</LeadConfigContext.Provider>;
}

export function useLeadConfig() {
  const ctx = useContext(LeadConfigContext);
  if (!ctx) {
    throw new Error("useLeadConfig must be used within a LeadConfigProvider");
  }
  return ctx;
}
