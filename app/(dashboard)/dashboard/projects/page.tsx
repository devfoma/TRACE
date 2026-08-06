"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  projects,
  statusStyles,
  formatNaira,
  type Region,
} from "@/lib/projects";

const regions: (Region | "All")[] = [
  "All",
  "South West",
  "South East",
  "South South",
  "North West",
  "North East",
  "North Central",
];

export default function GeospatialCommandCentre() {
  const [region, setRegion] = useState<Region | "All">("All");
  const [selected, setSelected] = useState(projects[0].id);
  const [layer, setLayer] = useState<"progress" | "integrity" | "spend">("progress");

  const visible = useMemo(
    () => projects.filter((p) => region === "All" || p.region === region),
    [region],
  );

  const active = projects.find((p) => p.id === selected)!;

  const markerColour = (p: (typeof projects)[number]) => {
    if (layer === "integrity") {
      if (p.transparencyIndex >= 80) return "bg-[var(--color-primary)]";
      if (p.transparencyIndex >= 65) return "bg-[var(--color-secondary-container)]";
      return "bg-[#ffb4ab]";
    }
    if (layer === "spend") {
      const ratio = p.disbursed / p.contractSum;
      if (ratio >= 0.7) return "bg-[var(--color-primary)]";
      if (ratio >= 0.35) return "bg-[var(--color-secondary-container)]";
      return "bg-white/70";
    }
    if (p.progress >= 75) return "bg-[var(--color-primary)]";
    if (p.progress >= 35) return "bg-[var(--color-secondary-container)]";
    return "bg-white/70";
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold text-white">
            Geospatial Command Centre
          </h1>
          <p className="opacity-80">
            {visible.length} projects plotted · {visible.reduce((s, p) => s + p.lengthKm, 0).toLocaleString()} km of corridor
          </p>
        </div>
        <div className="flex gap-2">
          {(["progress", "integrity", "spend"] as const).map((l) => (
            <button
              key={l}
              onClick={() => setLayer(l)}
              className={`rounded-lg px-3 py-2 text-xs capitalize transition-colors ${
                layer === l
                  ? "bg-[var(--color-primary-container)] font-semibold text-[#1f3700]"
                  : "border border-white/15 text-white/70 hover:border-[var(--color-primary)]/50"
              }`}
            >
              {l} layer
            </button>
          ))}
        </div>
      </header>

      <div className="flex flex-wrap gap-2">
        {regions.map((r) => (
          <button
            key={r}
            onClick={() => setRegion(r)}
            className={`rounded-full px-3 py-1 text-xs transition-colors ${
              region === r
                ? "bg-[var(--color-primary-container)] font-semibold text-[#1f3700]"
                : "border border-white/15 text-white/70 hover:border-[var(--color-primary)]/50"
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Map */}
        <div className="glass-panel relative min-h-[520px] overflow-hidden xl:col-span-2">
          <div className="absolute inset-0 bg-[#021c16]" />
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(rgba(132,204,22,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(132,204,22,0.22) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
            }}
          />
          <p className="absolute top-4 left-5 z-20 text-[10px] tracking-widest uppercase opacity-50">
            Nigeria · lat 4.0–14.0 N · lng 2.6–14.7 E
          </p>

          {visible.map((p) => {
            const left = ((p.coords.lng - 2.6) / (14.7 - 2.6)) * 100;
            const bottom = ((p.coords.lat - 4.0) / (14.0 - 4.0)) * 100;
            const isActive = p.id === selected;
            return (
              <button
                key={p.id}
                onClick={() => setSelected(p.id)}
                title={p.title}
                className="absolute z-10 -translate-x-1/2 translate-y-1/2"
                style={{ left: `${left}%`, bottom: `${bottom}%` }}
              >
                <span
                  className={`block rounded-full transition-all ${markerColour(p)} ${
                    isActive
                      ? "h-5 w-5 shadow-[0_0_18px_rgba(158,233,57,0.9)]"
                      : "h-3 w-3"
                  }`}
                />
                {isActive && (
                  <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[var(--color-primary)]/50" />
                )}
              </button>
            );
          })}

          <div className="glass-panel absolute bottom-4 left-4 z-20 flex gap-4 p-3 text-[11px]">
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-primary)]" /> High
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-secondary-container)]" /> Medium
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ffb4ab]" /> Low / at risk
            </span>
          </div>
        </div>

        {/* Detail rail */}
        <div className="space-y-4">
          <div className="glass-panel glass-panel-active p-6">
            <span className={`inline-block rounded-full px-2 py-1 text-[10px] tracking-wider uppercase ${statusStyles[active.status]}`}>
              {active.status}
            </span>
            <h2 className="mt-3 font-heading text-xl font-semibold text-white">
              {active.title}
            </h2>
            <p className="mt-1 text-sm opacity-70">{active.scope}</p>

            <dl className="mt-5 space-y-3 text-sm">
              {[
                ["Contractor", active.contractor],
                ["Supervising MDA", active.mda],
                ["Location", active.location],
                ["Length", `${active.lengthKm} km`],
                ["Contract sum", formatNaira(active.contractSum)],
                ["Disbursed", `${formatNaira(active.disbursed)} (${Math.round((active.disbursed / active.contractSum) * 100)}%)`],
                ["Funding", active.fundingSource],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-white/5 pb-2">
                  <dt className="shrink-0 opacity-60">{k}</dt>
                  <dd className="text-right text-white">{v}</dd>
                </div>
              ))}
            </dl>

            <Link href={`/projects/${active.id}`} className="btn-primary mt-5 block text-center">
              Open project record
            </Link>
          </div>

          <div className="glass-panel p-6">
            <h3 className="mb-3 font-heading text-sm font-semibold tracking-widest uppercase text-[var(--color-primary)]">
              Projects in view
            </h3>
            <ul className="max-h-64 space-y-1 overflow-y-auto text-sm">
              {visible.map((p) => (
                <li key={p.id}>
                  <button
                    onClick={() => setSelected(p.id)}
                    className={`w-full truncate rounded px-2 py-1.5 text-left transition-colors ${
                      p.id === selected
                        ? "bg-[var(--color-primary-container)]/20 text-[var(--color-primary)]"
                        : "hover:bg-white/5"
                    }`}
                  >
                    {p.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
