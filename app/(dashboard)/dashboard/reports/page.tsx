"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  formatDate,
  type IncidentReport,
} from "@/lib/projects";
import { useProjects } from "@/lib/projects-context";
import { useSession } from "@/lib/session";

const statuses: (IncidentReport["status"] | "All")[] = [
  "All",
  "New",
  "Under Review",
  "Escalated",
  "Resolved",
];

const severityStyles: Record<IncidentReport["severity"], string> = {
  High: "bg-[#93000a]/30 text-[#ffb4ab] border border-[#ffb4ab]/40",
  Medium: "bg-[var(--color-secondary-container)]/20 text-[var(--color-secondary-container)] border border-[var(--color-secondary-container)]/40",
  Low: "bg-white/10 text-white/80 border border-white/20",
};

const statusStyles: Record<IncidentReport["status"], string> = {
  New: "text-white bg-white/10 border border-white/20",
  "Under Review": "text-[var(--color-secondary-container)] bg-[var(--color-secondary-container)]/15 border border-[var(--color-secondary-container)]/40",
  Escalated: "text-[#ffb4ab] bg-[#93000a]/25 border border-[#ffb4ab]/40",
  Resolved: "text-[var(--color-primary)] bg-[var(--color-primary)]/15 border border-[var(--color-primary)]/40",
};

export default function IncidentReportsPage() {
  const { user } = useSession();
  const { incidentReports, projects } = useProjects();
  const [filter, setFilter] = useState<IncidentReport["status"] | "All">("All");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(incidentReports[0]?.id || null);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return incidentReports.filter((r) => {
      const matchesStatus = filter === "All" || r.status === filter;
      const matchesQuery =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.location.toLowerCase().includes(q) ||
        r.id.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [filter, query, incidentReports]);

  const counts = {
    New: incidentReports.filter((r) => r.status === "New").length,
    "Under Review": incidentReports.filter((r) => r.status === "Under Review").length,
    Escalated: incidentReports.filter((r) => r.status === "Escalated").length,
    Resolved: incidentReports.filter((r) => r.status === "Resolved").length,
  };

  const canAct = user?.role === "mda" || user?.role === "auditor";

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-heading text-3xl font-bold text-white">Incident Reports</h1>
        <p className="opacity-80">
          Citizen and field-officer submissions, triaged against project records.
        </p>
      </header>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {(Object.keys(counts) as (keyof typeof counts)[]).map((k) => (
          <button
            key={k}
            onClick={() => setFilter(k)}
            className={`glass-panel p-5 text-left transition-colors ${
              filter === k ? "glass-panel-active" : "hover:border-[var(--color-primary)]/30"
            }`}
          >
            <p className="text-[10px] tracking-widest uppercase opacity-60">{k}</p>
            <p className="mt-2 font-heading text-3xl font-bold text-white">{counts[k]}</p>
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search report ID, title or location…"
          className="input-glass min-w-[260px] flex-1"
        />
        <div className="flex flex-wrap gap-2">
          {statuses.map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`rounded-full px-3 py-1 text-xs transition-colors ${
                filter === s
                  ? "bg-[var(--color-primary-container)] font-semibold text-[#1f3700]"
                  : "border border-white/15 text-white/70 hover:border-[var(--color-primary)]/50"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="glass-panel overflow-hidden">
        <div className="hidden grid-cols-12 gap-4 border-b border-white/10 px-6 py-3 text-[10px] tracking-widest uppercase opacity-60 lg:grid">
          <span className="col-span-2">Report</span>
          <span className="col-span-4">Issue</span>
          <span className="col-span-2">Project</span>
          <span className="col-span-2">Category</span>
          <span className="col-span-1">Severity</span>
          <span className="col-span-1">Status</span>
        </div>

        {visible.map((r) => {
          const project = projects.find((p) => p.id === r.projectId);
          const open = openId === r.id;
          return (
            <div key={r.id} className="border-b border-white/5 last:border-0">
              <button
                onClick={() => setOpenId(open ? null : r.id)}
                className="grid w-full grid-cols-1 gap-2 px-6 py-4 text-left transition-colors hover:bg-[var(--color-emerald)]/15 lg:grid-cols-12 lg:items-center lg:gap-4"
              >
                <div className="col-span-2">
                  <p className="font-mono text-xs text-[var(--color-primary)]">{r.id}</p>
                  <p className="text-[11px] opacity-50">{formatDate(r.submittedOn)}</p>
                </div>
                <div className="col-span-4">
                  <p className="text-sm font-semibold text-white">{r.title}</p>
                  <p className="text-xs opacity-60">{r.location}</p>
                </div>
                <p className="col-span-2 truncate text-xs opacity-75">
                  {project?.title ?? "Unlinked"}
                </p>
                <p className="col-span-2 text-xs opacity-75">{r.category}</p>
                <div className="col-span-1">
                  <span className={`rounded-full px-2 py-0.5 text-[10px] ${severityStyles[r.severity]}`}>
                    {r.severity}
                  </span>
                </div>
                <div className="col-span-1">
                  <span className={`rounded-full px-2 py-0.5 text-[10px] whitespace-nowrap ${statusStyles[r.status]}`}>
                    {r.status}
                  </span>
                </div>
              </button>

              {open && (
                <div className="border-t border-white/5 bg-[var(--color-emerald)]/10 px-6 py-5">
                  <div className="grid gap-6 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                      <p className="text-[10px] tracking-widest uppercase opacity-60">Summary</p>
                      <p className="mt-2 text-sm opacity-90">{r.summary}</p>
                      <p className="mt-4 text-xs opacity-60">
                        Reported by {r.reportedBy} · anchored on-chain {formatDate(r.submittedOn)}
                      </p>
                    </div>
                    <div className="space-y-3">
                      {project && (
                        <Link href={`/projects/${project.id}`} className="btn-secondary block text-center text-sm">
                          Open project record
                        </Link>
                      )}
                      {canAct ? (
                        <div className="grid grid-cols-2 gap-2">
                          <button onClick={() => alert(`Escalated report ${r.id} to Auditor General`)} className="btn-primary text-sm">Escalate</button>
                          <button onClick={() => alert(`Report ${r.id} marked as resolved`)} className="btn-secondary text-sm">Resolve</button>
                        </div>
                      ) : (
                        <p className="text-xs opacity-50">
                          Sign in as an MDA official or auditor to triage this report.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {visible.length === 0 && (
          <p className="px-6 py-10 text-center text-sm opacity-60">
            No reports match those filters.
          </p>
        )}
      </div>
    </div>
  );
}
