"use client";

import dynamic from "next/dynamic";
import { useMemo } from "react";
import { formatNaira } from "@/lib/projects";
import { useProjects } from "@/lib/projects-context";
import { useSession } from "@/lib/session";
import type { MapPoint } from "@/components/LiveMap";

const LiveMap = dynamic(() => import("@/components/LiveMap"), { ssr: false });

export default function GeospatialCommandCenter() {
  const { user } = useSession();
  const { projects, portfolio } = useProjects();

  // Compute regional metrics
  const regions = ["South West", "South East", "South South", "North West", "North East", "North Central"];
  const regionalProgress = useMemo(() => {
    return regions.map((r) => {
      const set = projects.filter((p) => p.region === r);
      const total = set.length;
      const progress = total ? Math.round(set.reduce((s, p) => s + p.progress, 0) / total) : 0;
      return { region: r, total, progress };
    }).sort((a, b) => b.progress - a.progress);
  }, [regions, projects]);

  const points: MapPoint[] = useMemo(
    () =>
      projects.map((p) => ({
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
    [projects]
  );

  return (
    <div className="relative flex min-h-[calc(100vh-140px)] md:h-[calc(100vh-140px)] w-full flex-col overflow-hidden rounded-2xl border border-[var(--color-emerald)]/30 md:flex-row">
      {/* Background Map Layer */}
      <div className="absolute inset-0 z-0">
        <LiveMap points={points} />
        {/* Cinematic dark overlay */}
        <div className="pointer-events-none absolute inset-0 bg-[#022c22]/20 mix-blend-multiply"></div>
      </div>

      {/* Main Content Overlay */}
      <div className="pointer-events-none relative z-10 grid w-full flex-1 grid-cols-12 gap-6 p-6 md:absolute md:inset-0">
        
        {/* Left Panel: Regional Progress */}
        <aside className="pointer-events-auto col-span-12 flex flex-col gap-6 lg:col-span-4 xl:col-span-3">
          <div className="glass-panel glass-panel-active flex flex-1 flex-col overflow-hidden rounded-3xl p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-heading text-lg font-bold text-white">Regional Progress</h2>
              <svg className="h-5 w-5 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
            </div>
            
            <div className="custom-scrollbar flex-1 space-y-4 overflow-y-auto pr-2">
              {regionalProgress.map((r, i) => {
                // Assign a color based on progress for visual variety
                let colorClass = "bg-[var(--color-primary-container)]";
                let textClass = "text-[var(--color-primary)]";
                let bgBadge = "bg-[var(--color-primary)]/20";
                
                if (r.progress < 30) {
                  colorClass = "bg-[#ffb4ab]";
                  textClass = "text-[#ffb4ab]";
                  bgBadge = "bg-[#93000a]/50";
                } else if (r.progress < 60) {
                  colorClass = "bg-[var(--color-secondary)]";
                  textClass = "text-[var(--color-secondary)]";
                  bgBadge = "bg-[var(--color-secondary-container)]/20";
                }

                return (
                  <div key={r.region} className="group rounded-2xl border border-white/5 bg-white/5 p-4 transition-colors hover:border-[var(--color-primary)]/40">
                    <div className="mb-3 flex items-start justify-between">
                      <div>
                        <h3 className="text-sm font-semibold text-white">{r.region}</h3>
                        <p className="text-xs text-[var(--color-foreground)]/60">{r.total} active sites</p>
                      </div>
                      <span className={`rounded px-2 py-1 text-[10px] font-black uppercase ${textClass} ${bgBadge}`}>
                        {r.progress}% COMPLETE
                      </span>
                    </div>
                    <div className="mb-2 h-2 w-full overflow-hidden rounded-full bg-[var(--color-surface-dim)]">
                      <div className={`h-full ${colorClass}`} style={{ width: `${r.progress}%` }}></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Right Side: Metrics & Legend */}
        <div className="col-span-12 flex flex-col justify-between gap-6 lg:col-span-8 xl:col-span-9">
          
          {/* Top Metrics */}
          <section className="pointer-events-auto grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="glass-panel rounded-3xl p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-primary)]/20">
                  <svg className="h-5 w-5 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-foreground)]/70">
                  Total Projects
                </span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-heading text-4xl font-bold text-white">{portfolio.total}</span>
              </div>
            </div>

            <div className="glass-panel rounded-3xl border-[var(--color-primary)]/20 bg-[var(--color-primary)]/5 p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-primary-container)]">
                  <svg className="h-5 w-5 text-[#1f3700]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-primary)]">
                  Value Verified
                </span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-heading text-3xl font-bold text-white">
                  {formatNaira(portfolio.disbursedValue)}
                </span>
              </div>
            </div>

            <div className="glass-panel rounded-3xl p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-secondary-container)]/20">
                  <svg className="h-5 w-5 text-[var(--color-secondary-container)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-foreground)]/70">
                  National Progress
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-heading text-4xl font-bold text-white">
                  {Math.round(portfolio.avgProgress)}%
                </span>
                <div className="h-2 w-16 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full bg-[var(--color-primary-container)]" style={{ width: `${portfolio.avgProgress}%` }}></div>
                </div>
              </div>
            </div>
          </section>

          {/* Bottom Legend */}
          <section className="pointer-events-auto mt-auto hidden justify-end xl:flex">
            <div className="glass-panel flex items-center gap-8 rounded-full px-8 py-4 shadow-2xl">
              <div className="flex items-center gap-4 border-r border-white/10 pr-8">
                <span className="text-xs font-bold uppercase tracking-widest text-[var(--color-foreground)]/70">Filters</span>
                <div className="flex gap-2">
                  <button className="rounded-full border border-[var(--color-primary)] bg-[var(--color-primary)]/20 px-4 py-1.5 text-xs font-bold text-[var(--color-primary)]">
                    All Roadworks
                  </button>
                  <button className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-[var(--color-foreground)]/70 transition-colors hover:text-[var(--color-primary)]">
                    Flags
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-[var(--color-primary)]"></span>
                  <span className="text-xs font-medium text-white">In Progress</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-[#ffb4ab] shadow-[0_0_10px_#ffb4ab]"></span>
                  <span className="text-xs font-medium text-white">Critical Delay</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-white/40"></span>
                  <span className="text-xs font-medium text-white">Planned</span>
                </div>
              </div>
            </div>
          </section>

        </div>
      </div>

      {/* Right Side Controls */}
      <div className="pointer-events-auto absolute bottom-6 right-6 z-20 flex flex-col gap-4 md:top-1/2 md:-translate-y-1/2">
        <button onClick={() => alert("Toggle full screen")} className="glass-panel flex h-12 w-12 items-center justify-center rounded-xl transition-all hover:bg-[var(--color-primary-container)] hover:text-[#1f3700]">
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
          </svg>
        </button>
        <button onClick={() => alert("Zoom in")} className="glass-panel flex h-12 w-12 items-center justify-center rounded-xl transition-all hover:bg-[var(--color-primary-container)] hover:text-[#1f3700]">
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM13 10H7" />
          </svg>
        </button>
        <div className="mx-auto h-px w-8 bg-white/20"></div>
        <button onClick={() => alert("Filter layers")} className="glass-panel flex h-12 w-12 items-center justify-center rounded-xl transition-all hover:bg-[var(--color-primary-container)] hover:text-[#1f3700]">
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
