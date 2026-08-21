"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { useProjects } from "@/lib/projects-context";
import { statusStyles } from "@/lib/projects";
import { useSession } from "@/lib/session";
import type { MapPoint } from "@/components/LiveMap";

// Use the existing map component but without SSR
const LiveMap = dynamic(() => import("@/components/LiveMap"), { ssr: false });

export default function CitizenDashboard() {
  const { user } = useSession();
  const { projects } = useProjects();
  const [search, setSearch] = useState("");

  const inScope = useMemo(() => {
    let filtered = projects;
    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q)
      );
    }
    return filtered;
  }, [search]);

  const points: MapPoint[] = useMemo(
    () =>
      inScope.map((p) => ({
        id: p.id,
        lat: p.coords.lat,
        lng: p.coords.lng,
        title: p.title,
        subtitle: `${p.progress}% complete`,
        href: `/projects/${p.id}`,
        tone:
          p.status === "Flagged"
            ? "danger"
            : p.status === "Completed"
            ? "primary"
            : "secondary",
      })),
    [inScope]
  );

  return (
    <div className="relative flex h-[calc(100vh-140px)] w-full overflow-hidden rounded-2xl border border-[var(--color-emerald)]/30">
      {/* Map Background Layer */}
      <div className="absolute inset-0 z-0">
        <LiveMap points={points} />
        {/* Overlay gradient to ensure text readability if needed */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[var(--color-background)]/80 via-transparent to-[var(--color-background)]/40"></div>
      </div>

      {/* Floating Side Panel (Right) */}
      <div className="pointer-events-none absolute right-0 top-0 z-10 flex h-full w-full flex-col p-4 md:w-[400px]">
        <div className="glass-panel glass-panel-active pointer-events-auto flex h-full flex-col overflow-hidden rounded-xl">
          
          {/* Panel Header */}
          <div className="border-b border-white/10 bg-[var(--color-surface)]/50 p-6">
            <h2 className="mb-1 font-heading text-2xl font-semibold text-[var(--color-primary)]">
              Active Roadworks
            </h2>
            <p className="text-sm text-[var(--color-foreground)]/70">
              Monitoring {projects.length} ongoing projects nationwide.
            </p>
            
            {/* Search */}
            <div className="mt-4 relative">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40 pointer-events-none"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search projects..."
                className="w-full rounded-lg border border-white/10 bg-[var(--color-surface-dim)]/50 py-2 pl-10 pr-4 text-sm text-white placeholder-white/40 transition-colors focus:border-[var(--color-primary)] focus:outline-none"
              />
            </div>
          </div>
          
          {/* Project List */}
          <div className="custom-scrollbar flex-1 space-y-4 overflow-y-auto p-4">
            {inScope.length === 0 ? (
              <p className="text-center text-sm opacity-60 mt-8">No projects found.</p>
            ) : (
              inScope.map((p) => (
                <div key={p.id} className="group rounded-lg border border-white/5 bg-[var(--color-surface-bright)]/60 p-4 transition-colors hover:bg-[var(--color-surface-bright)]/80">
                  <div className="mb-2 flex items-start justify-between">
                    <div>
                      <div className="mb-1 flex items-center gap-2">
                        <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${statusStyles[p.status]}`}>
                          {p.status}
                        </span>
                        <span className="text-xs text-[var(--color-foreground)]/60">
                          Due: {new Date(p.targetDate).getFullYear()}
                        </span>
                      </div>
                      <h3 className="font-heading text-lg font-semibold leading-tight text-white">
                        {p.title}
                      </h3>
                    </div>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="mb-4 mt-4">
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="text-[var(--color-foreground)]/70">Overall Progress</span>
                      <span className="font-bold text-[var(--color-primary)]">{p.progress}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--color-emerald)]/40">
                      <div
                        className="h-full rounded-full bg-[var(--color-primary)]"
                        style={{ width: `${p.progress}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  {/* Actions */}
                  <div className="mt-4 flex gap-2 border-t border-white/5 pt-4">
                    <Link
                      href={`/projects/${p.id}`}
                      className="flex-1 rounded-lg border border-[var(--color-secondary-container)] bg-transparent py-1.5 text-center text-sm font-medium text-[var(--color-secondary-container)] transition-colors hover:bg-[var(--color-secondary-container)]/10"
                    >
                      View Details
                    </Link>
                    <Link
                      href="/report"
                      className="flex-1 rounded-lg bg-[var(--color-primary-container)] py-1.5 text-center text-sm font-medium text-[#1f3700] transition-shadow hover:shadow-[0_0_10px_rgba(132,204,22,0.3)]"
                    >
                      Report Issue
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
