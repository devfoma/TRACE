"use client";

import Link from "next/link";
import {
  statusStyles,
  formatNaira,
  formatDate,
} from "@/lib/projects";
import { useProjects } from "@/lib/projects-context";
import { useSession, roleHomes, roleLabels } from "@/lib/session";

export default function DashboardOverviewPage() {
  const { user, ready } = useSession();
  const { projects, portfolio, incidentReports } = useProjects();

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
  };

  const attention = projects
    .filter((p) => p.status === "Flagged" || p.aiInsights.some((i) => i.severity === "critical"))
    .slice(0, 4);

  const recentReports = incidentReports.slice(0, 5);

  const stats = [
    { label: "Tracked projects", value: portfolio.total, sub: `${portfolio.active} active · ${portfolio.completed} completed` },
    { label: "Contract value", value: formatNaira(portfolio.contractValue), sub: `${formatNaira(portfolio.disbursed)} disbursed` },
    { label: "Corridor length", value: `${portfolio.lengthKm.toLocaleString()} km`, sub: `${portfolio.avgProgress}% avg. physical progress` },
    { label: "Open reports", value: portfolio.openReports, sub: `${portfolio.criticalInsights} critical AI findings` },
  ];

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold text-white">
            {ready && user ? `${greeting()}, ${user.name.split(" ")[0]}` : "Portfolio Overview"}
          </h1>
          <p className="opacity-80">
            {ready && user
              ? `${roleLabels[user.role]} view · ${user.organisation}`
              : "National view of federal infrastructure delivery."}
          </p>
        </div>
        {ready && user && (
          <Link href={roleHomes[user.role]} className="btn-primary">
            Open my portal
          </Link>
        )}
      </header>

      {/* KPI row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="glass-panel p-6">
            <p className="text-[10px] tracking-widest uppercase text-[var(--color-primary)]">
              {s.label}
            </p>
            <p className="mt-2 font-heading text-3xl font-bold text-white">{s.value}</p>
            <p className="mt-1 text-xs opacity-60">{s.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Delivery pipeline */}
        <div className="glass-panel p-6 xl:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-heading text-xl font-semibold text-[var(--color-primary)]">
              Delivery Pipeline
            </h2>
            <Link href="/dashboard/projects" className="text-xs opacity-70 hover:text-[var(--color-primary)]">
              View map →
            </Link>
          </div>

          <div className="space-y-4">
            {projects.slice(0, 6).map((p) => (
              <Link
                key={p.id}
                href={`/projects/${p.id}`}
                className="block rounded-lg border border-white/10 p-4 transition-colors hover:border-[var(--color-primary)]/40 hover:bg-[var(--color-emerald)]/15"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-white">{p.title}</p>
                    <p className="text-xs opacity-60">
                      {p.contractor} · {p.state}
                    </p>
                  </div>
                  <span className={`rounded-full px-2 py-1 text-[10px] tracking-wider uppercase ${statusStyles[p.status]}`}>
                    {p.status}
                  </span>
                </div>
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--color-emerald)]">
                  <div
                    className="h-full rounded-full bg-[var(--color-primary)]"
                    style={{ width: `${p.progress}%` }}
                  />
                </div>
                <div className="mt-1 flex justify-between text-[11px] opacity-70">
                  <span>{formatNaira(p.disbursed)} of {formatNaira(p.contractSum)} released</span>
                  <span>{p.progress}%</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Needs attention */}
        <div className="space-y-6">
          <div className="glass-panel glass-panel-active p-6">
            <h2 className="mb-4 font-heading text-lg font-semibold text-[#ffb4ab]">
              Needs Attention
            </h2>
            <div className="space-y-3">
              {attention.map((p) => {
                const critical = p.aiInsights.find((i) => i.severity === "critical");
                return (
                  <Link
                    key={p.id}
                    href={`/projects/${p.id}`}
                    className="block rounded-lg border border-[#ffb4ab]/25 bg-[#93000a]/10 p-3 transition-colors hover:bg-[#93000a]/20"
                  >
                    <p className="text-sm font-semibold text-white">{p.title}</p>
                    <p className="mt-1 text-xs opacity-75">
                      {critical?.title ?? "Flagged for audit review"}
                    </p>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="glass-panel p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-heading text-lg font-semibold text-white">
                Latest Reports
              </h2>
              <Link href="/dashboard/reports" className="text-xs opacity-70 hover:text-[var(--color-primary)]">
                All →
              </Link>
            </div>
            <ul className="space-y-3">
              {recentReports.map((r) => (
                <li key={r.id} className="border-b border-white/5 pb-3 last:border-0 last:pb-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] opacity-50">{r.id}</span>
                    <span className="text-[10px] opacity-50">{formatDate(r.submittedOn)}</span>
                  </div>
                  <p className="mt-1 text-sm text-white">{r.title}</p>
                  <p className="text-xs opacity-60">{r.location}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
