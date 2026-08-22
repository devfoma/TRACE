"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  formatNaira,
  formatDate,
  type Project,
} from "@/lib/projects";
import { useProjects } from "@/lib/projects-context";

type RiskBand = "Low" | "Medium" | "High";

interface AuditRow {
  hash: string;
  projectId: string;
  projectTitle: string;
  milestone: string;
  amount: number;
  date: string;
  risk: number;
  band: RiskBand;
  status: "Verified" | "Flagged" | "Pending";
}

/**
 * Risk score is derived, not hand-written: it rises with variation orders,
 * low transparency, unverified milestones and open citizen reports.
 */
function buildRows(projects: Project[]): AuditRow[] {
  return projects
    .flatMap((p) =>
      p.ledger.map((e) => {
        let risk = 100 - p.transparencyIndex;
        if (e.type === "Variation") risk += 25;
        if (e.type === "Mobilisation") risk += 8;
        risk += Math.min(20, p.openReports * 2);
        if (p.status === "Flagged") risk += 20;
        risk = Math.max(4, Math.min(97, risk));

        const band: RiskBand = risk >= 70 ? "High" : risk >= 40 ? "Medium" : "Low";
        const milestone =
          p.milestones.find((m) => m.txHash === e.txHash)?.title ?? e.type;

        return {
          hash: e.txHash,
          projectId: p.id,
          projectTitle: p.title,
          milestone,
          amount: e.amount,
          date: e.date,
          risk,
          band,
          status:
            p.status === "Flagged" && band === "High"
              ? ("Flagged" as const)
              : p.milestones.some((m) => m.txHash === e.txHash)
                ? ("Verified" as const)
                : ("Pending" as const),
        };
      }),
    )
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

const bandStyles: Record<RiskBand, string> = {
  High: "text-[var(--color-error)]",
  Medium: "text-[var(--color-secondary-container)]",
  Low: "text-[var(--color-primary)]",
};

const statusStyles = {
  Verified: "bg-[var(--color-secondary-container)]/20 text-[var(--color-secondary-container)] border border-[var(--color-secondary-container)]/40",
  Flagged: "bg-[#93000a]/30 text-[#ffb4ab] border border-[#ffb4ab]/40",
  Pending: "bg-white/10 text-white border border-white/20",
} as const;

export default function AuditorPortal() {
  const { projects, portfolio, auditMilestone } = useProjects();
  const rows = useMemo(() => buildRows(projects), [projects]);
  const [band, setBand] = useState<RiskBand | "All">("All");
  const [selectedProjectId, setSelectedProjectId] = useState<string>("");
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string>("");

  const activeProject = projects.find(p => p.id === selectedProjectId);
  const pendingMilestones = activeProject ? activeProject.milestones.filter(m => m.status === "Pending Verification") : [];

  const handleAudit = async (status: "Verified" | "Flagged") => {
    if (!selectedProjectId || !selectedMilestoneId) {
      alert("Please select a project and a milestone to audit.");
      return;
    }
    if (!window.confirm(`Are you sure you want to mark this milestone as ${status}?`)) return;
    
    await auditMilestone(selectedProjectId, selectedMilestoneId, status);
    setSelectedMilestoneId(""); // Reset selection
  };

  const visible = rows.filter((r) => band === "All" || r.band === band);

  const flagged = rows.filter((r) => r.band === "High");
  const exposure = flagged.reduce((s, r) => s + Math.abs(r.amount), 0);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold text-white">
            Integrity Assurance Portal
          </h1>
          <p className="opacity-80">
            Independent auditor view — immutable transaction histories and
            anomaly detection.
          </p>
        </div>
        <button onClick={() => window.print()} className="btn-secondary text-sm">Download ledger</button>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Transactions indexed", value: String(rows.length) },
          { label: "High-risk entries", value: String(flagged.length) },
          { label: "Value at risk", value: formatNaira(exposure) },
          { label: "Critical AI findings", value: String(portfolio.criticalInsights) },
        ].map((s) => (
          <div key={s.label} className="glass-panel p-6">
            <p className="text-[10px] tracking-widest uppercase opacity-60">
              {s.label}
            </p>
            <p className="mt-2 font-heading text-3xl font-bold text-white">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="glass-panel p-6">
        <h2 className="mb-4 font-heading text-lg font-semibold text-white">
          Audit Pending Milestones
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
          <div className="space-y-2">
            <label className="text-sm font-semibold tracking-wide text-white">Select Project</label>
            <select 
              className="input-glass w-full"
              value={selectedProjectId}
              onChange={e => {
                setSelectedProjectId(e.target.value);
                setSelectedMilestoneId(""); // reset milestone
              }}
            >
              <option value="" disabled className="bg-[#0b1006]">Select a project...</option>
              {projects.map(p => (
                <option key={p.id} value={p.id} className="bg-[#0b1006]">{p.title}</option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold tracking-wide text-white">Select Pending Milestone</label>
            <select 
              className="input-glass w-full"
              value={selectedMilestoneId}
              onChange={e => setSelectedMilestoneId(e.target.value)}
              disabled={!selectedProjectId}
            >
              <option value="" disabled className="bg-[#0b1006]">
                {pendingMilestones.length > 0 ? "Select a milestone..." : "No pending milestones"}
              </option>
              {pendingMilestones.map(m => (
                <option key={m.id} value={m.id} className="bg-[#0b1006]">{m.title}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="mt-4 flex gap-4">
          <button 
            className="btn-primary" 
            disabled={!selectedMilestoneId}
            onClick={() => handleAudit("Verified")}
          >
            Verify Milestone
          </button>
          <button 
            className="btn-secondary" 
            disabled={!selectedMilestoneId}
            onClick={() => handleAudit("Flagged")}
          >
            Flag Issue
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {(["All", "High", "Medium", "Low"] as const).map((b) => (
          <button
            key={b}
            onClick={() => setBand(b)}
            className={`rounded-full px-3 py-1 text-xs transition-colors ${
              band === b
                ? "bg-[var(--color-primary-container)] font-semibold text-[#1f3700]"
                : "border border-white/15 text-white/70 hover:border-[var(--color-primary)]/50"
            }`}
          >
            {b === "All" ? "All risk bands" : `${b} risk`}
          </button>
        ))}
      </div>

      <div className="glass-panel p-6">
        <h2 className="mb-4 font-heading text-lg font-semibold text-white">
          On-chain Transactions
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-sans text-sm">
            <thead className="bg-[#181d12] text-[var(--color-primary)]">
              <tr>
                {["Tx Hash", "Project", "Milestone", "Date", "Amount", "AI Risk Score", "Status"].map((h) => (
                  <th key={h} className="p-4 text-[10px] font-semibold tracking-wider uppercase">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-emerald)]/30">
              {visible.map((tx, idx) => (
                <tr key={`${tx.hash}-${idx}`} className="transition-colors hover:bg-[var(--color-emerald)]/10">
                  <td className="p-4 font-mono text-[var(--color-primary)] opacity-80">
                    {tx.hash}
                  </td>
                  <td className="p-4">
                    <Link href={`/projects/${tx.projectId}`} className="text-white hover:text-[var(--color-primary)]">
                      {tx.projectTitle}
                    </Link>
                  </td>
                  <td className="p-4 opacity-80">{tx.milestone}</td>
                  <td className="p-4 text-xs opacity-60">{formatDate(tx.date)}</td>
                  <td className="p-4 font-semibold">{formatNaira(tx.amount)}</td>
                  <td className={`p-4 font-bold ${bandStyles[tx.band]}`}>
                    {tx.band} ({tx.risk}%)
                  </td>
                  <td className="p-4">
                    <span className={`rounded-full px-2 py-1 text-[10px] tracking-wider uppercase ${statusStyles[tx.status]}`}>
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {visible.length === 0 && (
          <p className="py-10 text-center text-sm opacity-60">
            No transactions in this risk band.
          </p>
        )}
      </div>

      <div className="glass-panel glass-panel-active p-6">
        <h2 className="mb-4 font-heading text-lg font-semibold text-[#ffb4ab]">
          Open Critical Findings
        </h2>
        <ul className="space-y-4">
          {projects
            .flatMap((p) =>
              p.aiInsights
                .filter((i) => i.severity === "critical")
                .map((i) => ({ p, i })),
            )
            .map(({ p, i }, idx) => (
              <li key={idx} className="border-b border-white/5 pb-4 last:border-0 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-semibold text-white">{i.title}</p>
                  <span className="text-xs opacity-50">{i.confidence}% confidence</span>
                </div>
                <p className="mt-1 text-sm opacity-75">{i.detail}</p>
                <Link
                  href={`/projects/${p.id}`}
                  className="mt-2 inline-block text-xs text-[var(--color-primary)] hover:underline"
                >
                  {p.title} →
                </Link>
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
}
