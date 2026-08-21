"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useProjects } from "@/lib/projects-context";
import {
  formatNaira,
  statusStyles,
  type Region,
} from "@/lib/projects";
import { useSession } from "@/lib/session";

const regions: Region[] = [
  "South West",
  "South East",
  "South South",
  "North West",
  "North East",
  "North Central",
];

export default function LegislatorOversightDesk() {
  const { user } = useSession();
  const { projects, portfolio, incidentReports } = useProjects();
  const [region, setRegion] = useState<Region | "All">("All");

  const inScope = useMemo(
    () => projects.filter((p) => region === "All" || p.region === region),
    [region],
  );

  const byRegion = regions.map((r) => {
    const set = projects.filter((p) => p.region === r);
    return {
      region: r,
      count: set.length,
      value: set.reduce((s, p) => s + p.contractSum, 0),
      disbursed: set.reduce((s, p) => s + p.disbursed, 0),
      progress: set.length
        ? Math.round(set.reduce((s, p) => s + p.progress, 0) / set.length)
        : 0,
    };
  });

  const maxRegionValue = Math.max(...byRegion.map((r) => r.value), 1);

  const questions = projects
    .flatMap((p) =>
      p.aiInsights
        .filter((i) => i.severity !== "info")
        .map((i) => ({ project: p, insight: i })),
    )
    .sort((a, b) => b.insight.confidence - a.insight.confidence)
    .slice(0, 6);

  const laggards = inScope
    .filter((p) => p.status !== "Completed")
    .slice()
    .sort((a, b) => a.progress - b.progress)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold text-white">
            Oversight Desk
          </h1>
          <p className="opacity-80">
            {user
              ? `Constituency and committee view for ${user.name}.`
              : "Committee view of federal infrastructure delivery."}
          </p>
        </div>
        <select
          value={region}
          onChange={(e) => setRegion(e.target.value as Region | "All")}
          className="input-glass py-2 text-sm"
        >
          <option value="All" className="bg-[#0b1006]">All geopolitical zones</option>
          {regions.map((r) => (
            <option key={r} value={r} className="bg-[#0b1006]">
              {r}
            </option>
          ))}
        </select>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Projects in scope", value: inScope.length, sub: `of ${portfolio.total} nationally` },
          { label: "Committed", value: formatNaira(inScope.reduce((s, p) => s + p.contractSum, 0)), sub: "appropriated / contracted" },
          { label: "Released", value: formatNaira(inScope.reduce((s, p) => s + p.disbursed, 0)), sub: "verified milestone payments" },
          { label: "Open queries", value: questions.length, sub: "AI-surfaced oversight items" },
        ].map((s) => (
          <div key={s.label} className="glass-panel p-6">
            <p className="text-[10px] tracking-widest uppercase text-[var(--color-primary)]">
              {s.label}
            </p>
            <p className="mt-2 font-heading text-2xl font-bold text-white">{s.value}</p>
            <p className="mt-1 text-xs opacity-60">{s.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Regional equity */}
        <div className="glass-panel p-6">
          <h2 className="mb-1 font-heading text-lg font-semibold text-[var(--color-primary)]">
            Distribution by Zone
          </h2>
          <p className="mb-5 text-xs opacity-60">
            Contract value committed per geopolitical zone.
          </p>
          <div className="space-y-4">
            {byRegion.map((r) => (
              <button
                key={r.region}
                onClick={() => setRegion(r.region)}
                className="block w-full text-left"
              >
                <div className="mb-1 flex justify-between text-xs">
                  <span className={region === r.region ? "text-[var(--color-primary)]" : "opacity-80"}>
                    {r.region} · {r.count} project{r.count === 1 ? "" : "s"}
                  </span>
                  <span className="opacity-60">{formatNaira(r.value)}</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-[var(--color-emerald)]/50">
                  <div
                    className="h-full rounded-full bg-[var(--color-primary)]"
                    style={{ width: `${(r.value / maxRegionValue) * 100}%` }}
                  />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Questions for the floor */}
        <div className="glass-panel glass-panel-active p-6">
          <h2 className="mb-1 font-heading text-lg font-semibold text-white">
            Questions for the Floor
          </h2>
          <p className="mb-5 text-xs opacity-60">
            Auto-drafted from integrity findings, ranked by model confidence.
          </p>
          <ol className="space-y-4">
            {questions.map(({ project, insight }, i) => (
              <li key={`${project.id}-${i}`} className="border-b border-white/5 pb-4 last:border-0 last:pb-0">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-container)] text-xs font-bold text-[#1f3700]">
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm text-white">{insight.title}</p>
                    <p className="mt-1 text-xs opacity-70">{insight.detail}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px]">
                      <Link
                        href={`/projects/${project.id}`}
                        className="text-[var(--color-primary)] hover:underline"
                      >
                        {project.title}
                      </Link>
                      <span className="opacity-50">{insight.confidence}% confidence</span>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="glass-panel p-6 xl:col-span-2">
          <h2 className="mb-5 font-heading text-lg font-semibold text-white">
            Slowest-moving Projects in Scope
          </h2>
          <div className="space-y-4">
            {laggards.map((p) => (
              <Link
                key={p.id}
                href={`/projects/${p.id}`}
                className="block rounded-lg border border-white/10 p-4 transition-colors hover:border-[var(--color-primary)]/40"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-white">{p.title}</p>
                    <p className="text-xs opacity-60">
                      {p.contractor} · started {new Date(p.startDate).getFullYear()} · due{" "}
                      {new Date(p.targetDate).getFullYear()}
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
                  <span>
                    {Math.round((p.disbursed / p.contractSum) * 100)}% of funds released
                  </span>
                  <span>{p.progress}% built</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="glass-panel p-6">
          <h2 className="mb-4 font-heading text-lg font-semibold text-white">
            Constituent Signal
          </h2>
          <p className="mb-4 text-xs opacity-60">
            Open reports raised by citizens in the selected scope.
          </p>
          <ul className="space-y-3">
            {incidentReports
              .filter(
                (r) =>
                  r.status !== "Resolved" &&
                  inScope.some((p) => p.id === r.projectId),
              )
              .slice(0, 6)
              .map((r) => (
                <li key={r.id} className="border-b border-white/5 pb-3 last:border-0 last:pb-0">
                  <p className="text-sm text-white">{r.title}</p>
                  <p className="text-xs opacity-60">
                    {r.location} · {r.severity} severity
                  </p>
                </li>
              ))}
          </ul>
          <Link href="/dashboard/reports" className="btn-secondary mt-5 block text-center text-sm">
            Open reports register
          </Link>
        </div>
      </div>
    </div>
  );
}
