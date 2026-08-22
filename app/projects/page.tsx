"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import PublicNav from "@/components/PublicNav";
import LiveMap, { type MapPoint } from "@/components/LiveMap";
import { useProjects } from "@/lib/projects-context";
import { statusStyles, formatNaira, type ProjectStatus } from "@/lib/projects";

const filters: (ProjectStatus | "All")[] = [
  "All",
  "In Progress",
  "Completed",
  "Mobilisation",
  "Flagged",
];
export const dynamic = "force-dynamic";

export default function PublicProjectsPage() {
  const { projects, loading } = useProjects();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<ProjectStatus | "All">("All");
  const [selected, setSelected] = useState<string | null>(null);

  // Default to first project if none selected and not loading
  const effectiveSelected = selected || (projects.length > 0 ? projects[0].id : "");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.state.toLowerCase().includes(q) ||
        p.contractor.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q);
      const matchesStatus = status === "All" || p.status === status;
      return matchesQuery && matchesStatus;
    });
  }, [query, status]);

  const active = projects.find((p) => p.id === effectiveSelected) ?? visible[0];

  const points: MapPoint[] = useMemo(
    () =>
      visible.map((p) => ({
        id: p.id,
        lat: p.coords.lat,
        lng: p.coords.lng,
        title: p.title,
        subtitle: `${p.location} · ${p.progress}% complete · ${formatNaira(p.contractSum)}`,
        href: `/projects/${p.id}`,
        tone:
          p.status === "Flagged"
            ? ("danger" as const)
            : p.status === "Completed"
              ? ("primary" as const)
              : ("secondary" as const),
      })),
    [visible],
  );

  return (
    <main className="min-h-screen bg-[var(--color-background)]">
      <PublicNav />

      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-8 lg:h-[calc(100vh-80px)] lg:flex-row">
        {/* Project list */}
        <div className="flex w-full flex-col gap-4 overflow-y-auto pr-2 lg:w-1/3">
          <div>
            <h1 className="font-heading text-3xl font-semibold text-white">
              Federal Projects
            </h1>
            <p className="mt-1 text-sm opacity-70">
              {visible.length} of {projects.length} projects
            </p>
          </div>

          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, state or contractor…"
            className="input-glass w-full"
          />

          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setStatus(f)}
                className={`rounded-full px-3 py-1 text-xs transition-colors ${
                  status === f
                    ? "bg-[var(--color-primary-container)] font-semibold text-[#1f3700]"
                    : "border border-white/15 text-white/70 hover:border-[var(--color-primary)]/50"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {visible.map((project) => (
            <button
              key={project.id}
              onClick={() => setSelected(project.id)}
              className={`glass-panel p-5 text-left transition-colors ${
                selected === project.id
                  ? "glass-panel-active border-[var(--color-primary-container)]"
                  : "hover:border-[var(--color-primary-container)]"
              }`}
            >
              <div className="mb-2 flex items-start justify-between gap-3">
                <h3 className="font-heading text-base font-semibold">
                  {project.title}
                </h3>
                <span
                  className={`shrink-0 rounded-full px-2 py-1 text-[10px] tracking-wider uppercase ${statusStyles[project.status]}`}
                >
                  {project.status}
                </span>
              </div>
              <p className="mb-1 text-sm opacity-80">{project.location}</p>
              <p className="mb-4 text-xs opacity-60">{project.contractor}</p>

              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--color-emerald)]">
                <div
                  className="h-full rounded-full bg-[var(--color-primary)]"
                  style={{ width: `${project.progress}%` }}
                />
              </div>
              <div className="mt-1 flex justify-between text-xs opacity-70">
                <span>{formatNaira(project.contractSum)}</span>
                <span>{project.progress}% complete</span>
              </div>
            </button>
          ))}

          {visible.length === 0 && (
            <p className="glass-panel p-6 text-sm opacity-70">
              No projects match that search.
            </p>
          )}
        </div>

        {/* Live map */}
        <div className="glass-panel relative min-h-[540px] w-full overflow-hidden lg:w-2/3">
          <LiveMap
            points={points}
            selectedId={effectiveSelected}
            onSelect={setSelected}
            height="100%"
            className="absolute inset-0"
          />

          {active && (
            <div className="glass-panel glass-panel-active pointer-events-auto absolute top-4 right-4 left-4 z-[1100] p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="font-heading text-xl font-semibold text-white">
                    {active.title}
                  </h2>
                  <p className="mt-1 text-sm opacity-75">
                    {active.location} · {active.lengthKm} km · {active.mda}
                  </p>
                </div>
                <Link href={`/projects/${active.id}`} className="btn-primary">
                  View full record
                </Link>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  { label: "Contract sum", value: formatNaira(active.contractSum) },
                  { label: "Disbursed", value: formatNaira(active.disbursed) },
                  { label: "Progress", value: `${active.progress}%` },
                  { label: "Transparency", value: `${active.transparencyIndex}/100` },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="text-[10px] tracking-widest uppercase opacity-60">
                      {s.label}
                    </p>
                    <p className="mt-1 font-heading text-lg font-semibold text-[var(--color-primary)]">
                      {s.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </main>
  );
}
