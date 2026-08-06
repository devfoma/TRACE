"use client";

import Link from "next/link";
import {
  projects,
  portfolio,
  incidentReports,
  formatNaira,
  statusStyles,
} from "@/lib/projects";
import { useSession } from "@/lib/session";

export default function MDAPortal() {
  const { user } = useSession();

  const alerts = projects
    .flatMap((p) => p.aiInsights.map((i) => ({ project: p, insight: i })))
    .filter((a) => a.insight.severity !== "info")
    .sort((a, b) => b.insight.confidence - a.insight.confidence)
    .slice(0, 6);

  const kpis = [
    { label: "Active Projects", value: String(portfolio.active), trend: `${portfolio.completed} delivered` },
    { label: "Budget Released", value: formatNaira(portfolio.disbursed), trend: `of ${formatNaira(portfolio.contractValue)} committed` },
    { label: "Citizen Reports", value: String(portfolio.openReports), trend: `${incidentReports.length} lifetime` },
    { label: "AI Risk Warnings", value: String(alerts.length), trend: "Needs attention", alert: true },
  ];

  // Simple utilisation curve: financial vs physical progress per project.
  const curve = projects.map((p) => ({
    id: p.id,
    title: p.title,
    physical: p.progress,
    financial: Math.round((p.disbursed / p.contractSum) * 100),
  }));

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold text-white">
            MDA Analytics Hub
          </h1>
          <p className="opacity-80">
            {user?.organisation ?? "Federal Ministry of Works"} — high-density
            analytics and project oversight.
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/dashboard/financials" className="btn-secondary text-sm">
            Open ledgers
          </Link>
          <button className="btn-primary text-sm">Export report</button>
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className={`glass-panel p-6 ${kpi.alert ? "border-[var(--color-error)]/50" : ""}`}
          >
            <h3 className="mb-2 text-xs font-semibold tracking-wider uppercase opacity-70">
              {kpi.label}
            </h3>
            <p className="font-heading text-3xl font-bold text-white">{kpi.value}</p>
            <p
              className={`mt-2 text-xs ${
                kpi.alert ? "text-[var(--color-error)]" : "text-[var(--color-primary)]"
              }`}
            >
              {kpi.trend}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Utilisation vs progress */}
        <div className="glass-panel flex min-h-[400px] flex-col p-6 lg:col-span-2">
          <div className="mb-1 flex items-center justify-between">
            <h2 className="font-heading text-lg font-semibold text-white">
              Budget Utilisation vs Physical Progress
            </h2>
            <div className="flex gap-4 text-[11px]">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[var(--color-primary)]" /> Physical
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[var(--color-secondary-container)]" /> Financial
              </span>
            </div>
          </div>
          <p className="mb-5 text-xs opacity-60">
            A financial bar running well ahead of physical is the classic
            over-payment signature.
          </p>

          <div className="flex-1 space-y-3 overflow-y-auto pr-2">
            {curve.map((c) => {
              const gap = c.financial - c.physical;
              return (
                <Link key={c.id} href={`/projects/${c.id}`} className="block">
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="truncate pr-3 opacity-80">{c.title}</span>
                    <span
                      className={`shrink-0 ${gap > 20 ? "text-[var(--color-error)]" : "opacity-50"}`}
                    >
                      {gap > 0 ? "+" : ""}
                      {gap} pt gap
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--color-emerald)]/60">
                      <div
                        className="h-full rounded-full bg-[var(--color-primary)]"
                        style={{ width: `${c.physical}%` }}
                      />
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--color-emerald)]/60">
                      <div
                        className="h-full rounded-full bg-[var(--color-secondary-container)]"
                        style={{ width: `${c.financial}%` }}
                      />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* AI alerts */}
        <div className="glass-panel flex flex-col p-6">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-heading text-lg font-semibold text-white">AI Alerts</h2>
            <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--color-error)]" />
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto pr-2">
            {alerts.map((a, idx) => (
              <Link
                key={idx}
                href={`/projects/${a.project.id}`}
                className="block rounded-lg border border-[var(--color-emerald)]/50 bg-[#181d12] p-4 transition-colors hover:border-[var(--color-primary)]"
              >
                <h4
                  className={`text-sm font-semibold ${
                    a.insight.severity === "critical"
                      ? "text-[var(--color-error)]"
                      : "text-[var(--color-secondary-container)]"
                  }`}
                >
                  {a.insight.title}
                </h4>
                <p className="mt-1 truncate text-xs opacity-70">{a.project.title}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[10px] uppercase">Confidence</span>
                  <span className="text-xs font-bold text-white">
                    {a.insight.confidence}%
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Portfolio table */}
      <div className="glass-panel overflow-hidden">
        <h2 className="border-b border-white/10 p-6 font-heading text-lg font-semibold text-white">
          Portfolio
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left font-sans text-sm">
            <thead className="bg-[#181d12] text-[var(--color-primary)]">
              <tr>
                {["Project", "Contractor", "State", "Contract sum", "Released", "Progress", "Status"].map((h) => (
                  <th key={h} className="p-4 text-[10px] font-semibold tracking-wider uppercase">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-emerald)]/30">
              {projects.map((p) => (
                <tr key={p.id} className="transition-colors hover:bg-[var(--color-emerald)]/10">
                  <td className="p-4">
                    <Link href={`/projects/${p.id}`} className="text-white hover:text-[var(--color-primary)]">
                      {p.title}
                    </Link>
                  </td>
                  <td className="p-4 opacity-80">{p.contractor}</td>
                  <td className="p-4 opacity-80">{p.state}</td>
                  <td className="p-4 font-semibold">{formatNaira(p.contractSum)}</td>
                  <td className="p-4 opacity-80">{formatNaira(p.disbursed)}</td>
                  <td className="p-4">{p.progress}%</td>
                  <td className="p-4">
                    <span className={`rounded-full px-2 py-1 text-[10px] tracking-wider uppercase ${statusStyles[p.status]}`}>
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
