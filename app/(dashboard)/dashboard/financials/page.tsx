"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  formatNaira,
  formatDate,
  type FinancialEntry,
} from "@/lib/projects";
import { useProjects } from "@/lib/projects-context";
import { useSession } from "@/lib/session";

type Row = FinancialEntry & { projectId: string; projectTitle: string };

const typeStyles: Record<FinancialEntry["type"], string> = {
  Disbursement: "text-[var(--color-primary)] bg-[var(--color-primary)]/15 border border-[var(--color-primary)]/40",
  Mobilisation: "text-[var(--color-secondary-container)] bg-[var(--color-secondary-container)]/15 border border-[var(--color-secondary-container)]/40",
  Variation: "text-[#ffc1f9] bg-[#7d1883]/25 border border-[#ffc1f9]/40",
  Retention: "text-white/80 bg-white/10 border border-white/20",
};

export default function FinancialLedgersPage() {
  const { user } = useSession();
  const { projects, portfolio } = useProjects();
  const [projectFilter, setProjectFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState<FinancialEntry["type"] | "All">("All");

  // Contractors only see their own contract's ledger.
  const scoped = useMemo(() => {
    if (user?.role === "contractor") {
      return projects.filter((p) => p.contractor.includes("Hitech"));
    }
    return projects;
  }, [user, projects]);

  const rows: Row[] = useMemo(() => {
    return scoped
      .filter((p) => projectFilter === "all" || p.id === projectFilter)
      .flatMap((p) =>
        p.ledger.map((e) => ({ ...e, projectId: p.id, projectTitle: p.title })),
      )
      .filter((e) => typeFilter === "All" || e.type === typeFilter)
      .sort((a, b) => (a.date < b.date ? 1 : -1));
  }, [scoped, projectFilter, typeFilter]);

  const totals = useMemo(() => {
    const gross = rows.reduce((s, r) => s + r.amount, 0);
    const variations = rows.filter((r) => r.type === "Variation").reduce((s, r) => s + r.amount, 0);
    const retained = rows.filter((r) => r.type === "Retention").reduce((s, r) => s + Math.abs(r.amount), 0);
    return { gross, variations, retained, count: rows.length };
  }, [rows]);

  const commitmentByProject = scoped
    .slice()
    .sort((a, b) => b.contractSum - a.contractSum)
    .slice(0, 8);

  const maxSum = commitmentByProject[0]?.contractSum ?? 1;

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-heading text-3xl font-bold text-white">Financial Ledgers</h1>
        <p className="opacity-80">
          {user?.role === "contractor"
            ? "Payments released against your contracts, anchored to smart-contract milestones."
            : "Every naira released against a milestone, anchored on-chain and reconcilable."}
        </p>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Portfolio commitment", value: formatNaira(portfolio.contractValue) },
          { label: "Total released", value: formatNaira(portfolio.disbursed) },
          { label: "Variations in view", value: formatNaira(totals.variations) },
          { label: "Retention held", value: formatNaira(totals.retained) },
        ].map((s) => (
          <div key={s.label} className="glass-panel p-6">
            <p className="text-[10px] tracking-widest uppercase text-[var(--color-primary)]">
              {s.label}
            </p>
            <p className="mt-2 font-heading text-2xl font-bold text-white">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Commitment chart */}
        <div className="glass-panel p-6">
          <h2 className="mb-5 font-heading text-lg font-semibold text-[var(--color-primary)]">
            Commitment vs. Release
          </h2>
          <div className="space-y-4">
            {commitmentByProject.map((p) => (
              <div key={p.id}>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="truncate pr-2 opacity-80">{p.title}</span>
                  <span className="shrink-0 opacity-60">
                    {Math.round((p.disbursed / p.contractSum) * 100)}%
                  </span>
                </div>
                <div
                  className="h-3 overflow-hidden rounded-full bg-[var(--color-emerald)]/60"
                  style={{ width: `${Math.max(12, (p.contractSum / maxSum) * 100)}%` }}
                >
                  <div
                    className="h-full rounded-full bg-[var(--color-primary)]"
                    style={{ width: `${(p.disbursed / p.contractSum) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs opacity-50">
            Bar width = contract sum relative to the largest contract. Fill = released.
          </p>
        </div>

        {/* Ledger */}
        <div className="glass-panel overflow-hidden xl:col-span-2">
          <div className="flex flex-wrap items-center gap-3 border-b border-white/10 p-5">
            <h2 className="mr-auto font-heading text-lg font-semibold text-white">
              On-chain Ledger
              <span className="ml-2 text-xs font-normal opacity-50">
                {totals.count} entries
              </span>
            </h2>
            <select
              value={projectFilter}
              onChange={(e) => setProjectFilter(e.target.value)}
              className="input-glass py-1.5 text-xs"
            >
              <option value="all" className="bg-[#0b1006]">All projects</option>
              {scoped.map((p) => (
                <option key={p.id} value={p.id} className="bg-[#0b1006]">
                  {p.title}
                </option>
              ))}
            </select>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as FinancialEntry["type"] | "All")}
              className="input-glass py-1.5 text-xs"
            >
              {["All", "Disbursement", "Mobilisation", "Variation", "Retention"].map((t) => (
                <option key={t} value={t} className="bg-[#0b1006]">
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div className="max-h-[520px] overflow-y-auto">
            {rows.map((r) => (
              <div
                key={`${r.projectId}-${r.id}`}
                className="grid grid-cols-1 gap-2 border-b border-white/5 px-5 py-4 last:border-0 sm:grid-cols-12 sm:items-center sm:gap-4"
              >
                <div className="sm:col-span-2">
                  <p className="text-xs opacity-60">{formatDate(r.date)}</p>
                  <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] ${typeStyles[r.type]}`}>
                    {r.type}
                  </span>
                </div>
                <div className="sm:col-span-5">
                  <p className="text-sm text-white">{r.description}</p>
                  <Link
                    href={`/projects/${r.projectId}`}
                    className="text-xs opacity-60 transition-colors hover:text-[var(--color-primary)]"
                  >
                    {r.projectTitle}
                  </Link>
                </div>
                <p className="font-mono text-xs opacity-50 sm:col-span-3">{r.txHash}</p>
                <p
                  className={`font-heading text-right text-base font-semibold sm:col-span-2 ${
                    r.amount < 0 ? "text-[#ffb4ab]" : "text-[var(--color-primary)]"
                  }`}
                >
                  {formatNaira(r.amount)}
                </p>
              </div>
            ))}

            {rows.length === 0 && (
              <p className="px-5 py-10 text-center text-sm opacity-60">
                No ledger entries match those filters.
              </p>
            )}
          </div>

          <div className="flex items-center justify-between border-t border-white/10 px-5 py-4 text-sm">
            <span className="opacity-60">Net in view</span>
            <span className="font-heading text-lg font-bold text-white">
              {formatNaira(totals.gross)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
