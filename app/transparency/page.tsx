import Link from "next/link";
import type { Metadata } from "next";
import PublicNav from "@/components/PublicNav";
import {
  type Project,
  formatNaira,
  statusStyles,
  type ProjectStatus,
} from "@/lib/projects";
import { supabase } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Transparency Index | TRACE",
  description:
    "How every federal project on TRACE scores for disclosure, verification and responsiveness.",
};

const criteria = [
  {
    weight: 30,
    name: "Contract disclosure",
    detail:
      "Contract sum, scope, bill of quantities, award date and contractor identity published in full.",
  },
  {
    weight: 25,
    name: "Milestone verification",
    detail:
      "Every payment tied to a milestone with geo-tagged proof and an independent inspection record.",
  },
  {
    weight: 20,
    name: "Financial traceability",
    detail:
      "Each disbursement anchored on-chain and reconcilable to certified work done, including variations.",
  },
  {
    weight: 15,
    name: "Citizen responsiveness",
    detail:
      "Reports acknowledged within 7 days and resolved or escalated within 30.",
  },
  {
    weight: 10,
    name: "Schedule honesty",
    detail:
      "Baseline programme published and revised dates disclosed when they change.",
  },
];

function band(score: number) {
  if (score >= 85) return { label: "Exemplary", cls: "text-[var(--color-primary)]" };
  if (score >= 70) return { label: "Compliant", cls: "text-[var(--color-secondary-container)]" };
  if (score >= 60) return { label: "Watchlist", cls: "text-white" };
  return { label: "Below floor", cls: "text-[#ffb4ab]" };
}
export const dynamic = "force-dynamic";

export default async function TransparencyIndexPage() {
  const { data } = await supabase.from("projects").select("*");
  
  const projects: Project[] = (data || []).map((d: any) => ({
    id: d.id,
    title: d.title,
    scope: d.scope,
    mda: d.mda,
    contractor: d.contractor,
    location: d.location,
    state: d.state,
    region: d.region,
    lengthKm: d.length_km,
    contractSum: d.contract_sum,
    disbursed: d.disbursed || 0,
    startDate: d.start_date,
    targetDate: d.target_date,
    status: d.status,
    progress: d.progress,
    transparencyIndex: d.transparency_index,
    openReports: d.open_reports,
    coords: d.coords,
    fundingSource: d.funding_source,
    milestones: d.milestones || [],
    ledger: d.ledger || [],
    aiInsights: d.ai_insights || [],
  }));

  const portfolio = {
    projects: projects.length,
    completion: projects.length ? Math.round(projects.reduce((s, p) => s + p.progress, 0) / projects.length) : 0,
    totalValue: projects.reduce((s, p) => s + p.contractSum, 0),
    disbursedValue: projects.reduce((s, p) => s + (p.disbursed || 0), 0),
    criticalInsights: projects.flatMap(p => p.aiInsights || []).filter(i => i.severity === "critical").length,
    avgTransparency: projects.length ? Math.round(projects.reduce((s, p) => s + p.transparencyIndex, 0) / projects.length) : 0,
    total: projects.length,
    contractValue: projects.reduce((s, p) => s + p.contractSum, 0)
  };

  const ranked = projects.slice().sort((a: Project, b: Project) => b.transparencyIndex - a.transparencyIndex);
  const belowFloor = ranked.filter((p: Project) => p.transparencyIndex < 65);

  return (
    <main className="min-h-screen bg-[var(--color-background)]">
      <PublicNav />

      <div className="mx-auto max-w-7xl space-y-8 px-6 py-12">
        <header className="max-w-3xl">
          <p className="text-[10px] tracking-widest uppercase text-[var(--color-primary)]">
            Public accountability metric
          </p>
          <h1 className="mt-3 font-heading text-4xl font-bold text-white md:text-5xl">
            Transparency Index
          </h1>
          <p className="mt-4 text-lg opacity-85">
            A single 0–100 score for how openly a federal project is being
            delivered. It measures disclosure and verifiability — not whether the
            road is good. A high score means you can check the work yourself.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Portfolio average", value: `${portfolio.avgTransparency}/100` },
            { label: "Projects scored", value: portfolio.total },
            { label: "Below the 65 floor", value: belowFloor.length },
            { label: "Value under scrutiny", value: formatNaira(portfolio.contractValue) },
          ].map((s) => (
            <div key={s.label} className="glass-panel p-6">
              <p className="text-[10px] tracking-widest uppercase opacity-60">
                {s.label}
              </p>
              <p className="mt-2 font-heading text-3xl font-bold text-[var(--color-primary)]">
                {s.value}
              </p>
            </div>
          ))}
        </div>

        {/* Methodology */}
        <section className="glass-panel p-8">
          <h2 className="font-heading text-2xl font-semibold text-white">
            How the score is built
          </h2>
          <p className="mt-2 max-w-3xl text-sm opacity-75">
            Five weighted criteria, recalculated whenever a document, milestone
            proof, payment or citizen report changes.
          </p>

          <div className="mt-8 space-y-5">
            {criteria.map((c) => (
              <div key={c.name} className="flex flex-col gap-3 border-b border-white/5 pb-5 last:border-0 last:pb-0 md:flex-row md:items-center">
                <div className="md:w-64 md:shrink-0">
                  <p className="font-semibold text-white">{c.name}</p>
                  <p className="text-xs text-[var(--color-primary)]">
                    {c.weight} points
                  </p>
                </div>
                <div className="flex-1">
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--color-emerald)]/60">
                    <div
                      className="h-full rounded-full bg-[var(--color-primary)]"
                      style={{ width: `${(c.weight / 30) * 100}%` }}
                    />
                  </div>
                  <p className="mt-2 text-sm opacity-75">{c.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-4">
            {[
              ["85–100", "Exemplary", "text-[var(--color-primary)]"],
              ["70–84", "Compliant", "text-[var(--color-secondary-container)]"],
              ["60–69", "Watchlist", "text-white"],
              ["Below 60", "Below floor", "text-[#ffb4ab]"],
            ].map(([range, label, cls]) => (
              <div key={label} className="rounded-lg border border-white/10 p-4">
                <p className={`font-heading text-lg font-semibold ${cls}`}>{label}</p>
                <p className="text-xs opacity-60">{range}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Leaderboard */}
        <section className="glass-panel overflow-hidden">
          <div className="border-b border-white/10 p-6">
            <h2 className="font-heading text-2xl font-semibold text-white">
              Project Ranking
            </h2>
            <p className="mt-1 text-sm opacity-70">
              Every tracked project, ranked by disclosure score.
            </p>
          </div>

          <div className="hidden grid-cols-12 gap-4 border-b border-white/10 px-6 py-3 text-[10px] tracking-widest uppercase opacity-60 lg:grid">
            <span className="col-span-1">#</span>
            <span className="col-span-4">Project</span>
            <span className="col-span-2">Contractor</span>
            <span className="col-span-2">Status</span>
            <span className="col-span-3">Index</span>
          </div>

          {ranked.map((p: Project, i: number) => {
            const b = band(p.transparencyIndex);
            return (
              <Link
                key={p.id}
                href={`/projects/${p.id}`}
                className="grid grid-cols-1 gap-3 border-b border-white/5 px-6 py-4 transition-colors last:border-0 hover:bg-[var(--color-emerald)]/15 lg:grid-cols-12 lg:items-center lg:gap-4"
              >
                <span className="font-heading text-lg font-bold opacity-40 lg:col-span-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="lg:col-span-4">
                  <p className="font-semibold text-white">{p.title}</p>
                  <p className="text-xs opacity-60">{p.location}</p>
                </div>
                <p className="truncate text-xs opacity-75 lg:col-span-2">
                  {p.contractor}
                </p>
                <div className="lg:col-span-2">
                  <span className={`rounded-full px-2 py-1 text-[10px] tracking-wider uppercase ${statusStyles[p.status as ProjectStatus]}`}>
                    {p.status}
                  </span>
                </div>
                <div className="flex items-center gap-3 lg:col-span-3">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--color-emerald)]/60">
                    <div
                      className="h-full rounded-full bg-[var(--color-primary)]"
                      style={{ width: `${p.transparencyIndex}%` }}
                    />
                  </div>
                  <span className={`w-24 shrink-0 text-right text-sm font-semibold ${b.cls}`}>
                    {p.transparencyIndex} · {b.label}
                  </span>
                </div>
              </Link>
            );
          })}
        </section>

        <section className="glass-panel glass-panel-active flex flex-wrap items-center justify-between gap-6 p-8">
          <div className="max-w-xl">
            <h2 className="font-heading text-xl font-semibold text-white">
              Spotted something the score missed?
            </h2>
            <p className="mt-2 text-sm opacity-75">
              Citizen reports feed directly into the responsiveness component.
              A geo-tagged photo is enough to open a case.
            </p>
          </div>
          <div className="flex gap-3">
            <Link href="/report" className="btn-primary">
              File a report
            </Link>
            <Link href="/engage" className="btn-secondary">
              Engagement hub
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
