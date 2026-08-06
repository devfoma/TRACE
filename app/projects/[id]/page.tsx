import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PublicNav from "@/components/PublicNav";
import {
  projects,
  getProject,
  reportsForProject,
  statusStyles,
  formatNaira,
  formatDate,
} from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = getProject(id);
  if (!project) return { title: "Project not found | TRACE" };
  return {
    title: `${project.title} | TRACE`,
    description: project.scope,
  };
}

const severityStyles = {
  critical: "border-[#ffb4ab]/40 bg-[#93000a]/15",
  warning: "border-[var(--color-secondary-container)]/40 bg-[var(--color-secondary-container)]/10",
  info: "border-[var(--color-primary)]/30 bg-[var(--color-primary)]/10",
} as const;

const severityLabel = {
  critical: "text-[#ffb4ab]",
  warning: "text-[var(--color-secondary-container)]",
  info: "text-[var(--color-primary)]",
} as const;

const milestoneDot = {
  Verified: "border-[var(--color-primary)] text-[var(--color-primary)] shadow-[0_0_10px_rgba(132,204,22,0.4)]",
  "Pending Verification": "border-[var(--color-secondary-container)] text-[var(--color-secondary-container)]",
  "In Progress": "border-white/40 text-white",
  "Not Started": "border-white/15 text-white/40",
} as const;

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = getProject(id);
  if (!project) notFound();

  const reports = reportsForProject(project.id);
  const releasedPct = Math.round((project.disbursed / project.contractSum) * 100);

  return (
    <main className="min-h-screen bg-[var(--color-background)]">
      <PublicNav />

      <div className="mx-auto max-w-7xl space-y-6 px-6 py-8">
        <Link href="/projects" className="text-sm opacity-60 transition-colors hover:text-[var(--color-primary)]">
          ← All projects
        </Link>

        {/* Hero */}
        <header className="glass-panel glass-panel-active p-8">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="max-w-3xl">
              <span className={`inline-block rounded-full px-3 py-1 text-[10px] tracking-wider uppercase ${statusStyles[project.status]}`}>
                {project.status}
              </span>
              <h1 className="mt-3 font-heading text-4xl font-bold text-white">
                {project.title}
              </h1>
              <p className="mt-3 opacity-80">{project.scope}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] tracking-widest uppercase opacity-60">
                Transparency Index
              </p>
              <p className="font-heading text-5xl font-bold text-[var(--color-primary)]">
                {project.transparencyIndex}
              </p>
              <Link href="/transparency" className="text-xs opacity-60 hover:underline">
                How is this scored?
              </Link>
            </div>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-white/10 pt-6 md:grid-cols-4 lg:grid-cols-6">
            {[
              ["Contractor", project.contractor],
              ["Supervising MDA", project.mda],
              ["Location", project.location],
              ["Length", `${project.lengthKm} km`],
              ["Commenced", formatDate(project.startDate)],
              ["Target completion", formatDate(project.targetDate)],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-[10px] tracking-widest uppercase opacity-60">{k}</dt>
                <dd className="mt-1 text-sm text-white">{v}</dd>
              </div>
            ))}
          </dl>
        </header>

        {/* Progress + money */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="glass-panel p-6">
            <p className="text-[10px] tracking-widest uppercase text-[var(--color-primary)]">
              Physical progress
            </p>
            <p className="mt-2 font-heading text-4xl font-bold text-white">
              {project.progress}%
            </p>
            <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[var(--color-emerald)]">
              <div
                className="h-full rounded-full bg-[var(--color-primary)]"
                style={{ width: `${project.progress}%` }}
              />
            </div>
          </div>

          <div className="glass-panel p-6">
            <p className="text-[10px] tracking-widest uppercase text-[var(--color-primary)]">
              Financial progress
            </p>
            <p className="mt-2 font-heading text-4xl font-bold text-white">
              {releasedPct}%
            </p>
            <p className="mt-2 text-xs opacity-70">
              {formatNaira(project.disbursed)} released of {formatNaira(project.contractSum)}
            </p>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[var(--color-emerald)]">
              <div
                className="h-full rounded-full bg-[var(--color-secondary-container)]"
                style={{ width: `${releasedPct}%` }}
              />
            </div>
          </div>

          <div className="glass-panel p-6">
            <p className="text-[10px] tracking-widest uppercase text-[var(--color-primary)]">
              Funding source
            </p>
            <p className="mt-2 text-sm text-white">{project.fundingSource}</p>
            <p className="mt-4 text-[10px] tracking-widest uppercase opacity-60">
              Open citizen reports
            </p>
            <p className="mt-1 font-heading text-2xl font-bold text-white">
              {project.openReports}
            </p>
          </div>
        </div>

        {/* AI insights */}
        <section className="glass-panel p-8">
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-primary-container)] text-sm font-bold text-[#1f3700]">
              AI
            </span>
            <div>
              <h2 className="font-heading text-xl font-semibold text-white">
                Integrity Insights
              </h2>
              <p className="text-xs opacity-60">
                Generated from milestone proofs, ledger entries and citizen reports.
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {project.aiInsights.map((insight, i) => (
              <div
                key={i}
                className={`rounded-xl border p-5 ${severityStyles[insight.severity]}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className={`text-[10px] font-semibold tracking-widest uppercase ${severityLabel[insight.severity]}`}>
                    {insight.severity}
                  </span>
                  <span className="text-[10px] opacity-50">
                    {insight.confidence}% confidence
                  </span>
                </div>
                <h3 className="mt-2 font-semibold text-white">{insight.title}</h3>
                <p className="mt-2 text-sm opacity-80">{insight.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Milestones */}
          <section className="glass-panel p-8">
            <h2 className="mb-6 font-heading text-xl font-semibold text-[var(--color-primary)]">
              Milestone Timeline
            </h2>
            <ol className="space-y-5">
              {project.milestones.map((m) => (
                <li key={m.id} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 bg-[var(--color-background)] ${milestoneDot[m.status]}`}>
                      {m.status === "Verified" ? (
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        <span className="h-2 w-2 rounded-full bg-current" />
                      )}
                    </span>
                    <span className="mt-1 flex-1 border-l border-white/10" />
                  </div>
                  <div className="flex-1 pb-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-semibold text-white">{m.title}</h3>
                      <span className="text-xs opacity-60">{m.weight}% of contract</span>
                    </div>
                    <p className="mt-1 text-sm opacity-75">
                      {m.status}
                      {m.verifiedOn && ` · verified ${formatDate(m.verifiedOn)}`}
                    </p>
                    <p className="mt-1 text-sm text-[var(--color-primary)]">
                      {formatNaira(m.amount)}
                      {m.txHash && (
                        <span className="ml-2 font-mono text-xs opacity-50">{m.txHash}</span>
                      )}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Ledger + reports */}
          <div className="space-y-6">
            <section className="glass-panel p-8">
              <h2 className="mb-5 font-heading text-xl font-semibold text-[var(--color-primary)]">
                Payment Ledger
              </h2>
              <ul className="space-y-4">
                {project.ledger.map((e) => (
                  <li key={e.id} className="border-b border-white/5 pb-4 last:border-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-sm text-white">{e.description}</span>
                      <span
                        className={`font-heading font-semibold ${
                          e.amount < 0 ? "text-[#ffb4ab]" : "text-[var(--color-primary)]"
                        }`}
                      >
                        {formatNaira(e.amount)}
                      </span>
                    </div>
                    <div className="mt-1 flex flex-wrap gap-3 text-xs opacity-55">
                      <span>{formatDate(e.date)}</span>
                      <span>{e.type}</span>
                      <span className="font-mono">{e.txHash}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section className="glass-panel p-8">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="font-heading text-xl font-semibold text-white">
                  Citizen Reports
                </h2>
                <Link href="/report" className="btn-secondary text-sm">
                  Report an issue
                </Link>
              </div>
              {reports.length === 0 ? (
                <p className="text-sm opacity-60">
                  No reports have been filed against this project.
                </p>
              ) : (
                <ul className="space-y-4">
                  {reports.map((r) => (
                    <li key={r.id} className="border-b border-white/5 pb-4 last:border-0 last:pb-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-sm text-white">{r.title}</span>
                        <span className="font-mono text-[11px] opacity-50">{r.id}</span>
                      </div>
                      <p className="mt-1 text-xs opacity-70">{r.summary}</p>
                      <p className="mt-1 text-[11px] opacity-50">
                        {r.category} · {r.severity} severity · {r.status} ·{" "}
                        {formatDate(r.submittedOn)}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
