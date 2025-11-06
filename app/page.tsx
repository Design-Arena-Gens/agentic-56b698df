import { LeadAgent } from "@/components/LeadAgent";
import { LeadForm } from "@/components/LeadForm";
import { ValuePropCanvas } from "@/components/ValuePropCanvas";
import { LeadConfigProvider } from "@/context/LeadConfigContext";

export default function Home() {
  return (
    <LeadConfigProvider>
      <main className="mx-auto flex max-w-7xl flex-col gap-8 px-4 pb-20 pt-16 lg:flex-row">
        <section className="flex-1 space-y-6">
          <header className="space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary-500/40 bg-primary-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary-200">
              AI Growth Engine
            </span>
            <h1 className="text-4xl font-bold text-white md:text-5xl">
              Deploy a lead generation agent tailored to your business in minutes.
            </h1>
            <p className="max-w-2xl text-base text-slate-300">
              Feed the agent everything it needs to qualify prospects, deliver pitch-perfect follow-ups, and
              capture verified contact information. Export leads, embed on your site, or connect to your CRM.
            </p>
          </header>
          <ValuePropCanvas />
          <LeadForm />
        </section>
        <aside className="flex-1">
          <LeadAgent />
        </aside>
      </main>
    </LeadConfigProvider>
  );
}
