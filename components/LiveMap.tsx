"use client";

/**
 * LiveMap — interactive Leaflet map on OpenStreetMap data.
 *
 * Leaflet is loaded from CDN at runtime rather than bundled, which keeps it
 * out of the server bundle entirely (Leaflet touches `window` on import) and
 * avoids a build-time dependency. Tiles are CARTO's dark basemap so the map
 * sits inside the Liquid Forest palette instead of fighting it.
 */

import { useEffect, useRef, useState } from "react";

const LEAFLET_VERSION = "1.9.4";
const LEAFLET_CSS = `https://unpkg.com/leaflet@${LEAFLET_VERSION}/dist/leaflet.css`;
const LEAFLET_JS = `https://unpkg.com/leaflet@${LEAFLET_VERSION}/dist/leaflet.js`;

const TILE_URL =
  "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png";
const TILE_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>';

export interface MapPoint {
  id: string;
  lat: number;
  lng: number;
  title: string;
  subtitle?: string;
  /** Drives marker colour. */
  tone?: "primary" | "secondary" | "danger" | "muted";
  href?: string;
}

interface LiveMapProps {
  points: MapPoint[];
  selectedId?: string;
  onSelect?: (id: string) => void;
  className?: string;
  /** CSS height. Defaults to 100%, so give the wrapper a height. */
  height?: string;
  zoom?: number;
  center?: [number, number];
}

/* --- minimal structural types for the bits of Leaflet we touch --- */
interface LeafletMap {
  setView(center: [number, number], zoom: number): LeafletMap;
  fitBounds(bounds: unknown, options?: Record<string, unknown>): LeafletMap;
  remove(): void;
  invalidateSize(): void;
  flyTo(center: [number, number], zoom?: number, options?: unknown): LeafletMap;
}
interface LeafletMarker {
  addTo(map: LeafletMap): LeafletMarker;
  bindPopup(content: string, options?: Record<string, unknown>): LeafletMarker;
  openPopup(): LeafletMarker;
  on(event: string, handler: () => void): LeafletMarker;
  setIcon(icon: unknown): LeafletMarker;
  remove(): void;
}
interface LeafletNS {
  map(el: HTMLElement, options?: Record<string, unknown>): LeafletMap;
  tileLayer(url: string, options?: Record<string, unknown>): { addTo(m: LeafletMap): unknown };
  marker(latlng: [number, number], options?: Record<string, unknown>): LeafletMarker;
  divIcon(options: Record<string, unknown>): unknown;
  latLngBounds(latlngs: [number, number][]): unknown;
}

declare global {
  interface Window {
    L?: LeafletNS;
  }
}

let loader: Promise<LeafletNS> | null = null;

function loadLeaflet(): Promise<LeafletNS> {
  if (typeof window === "undefined") return Promise.reject(new Error("no window"));
  if (window.L) return Promise.resolve(window.L);
  if (loader) return loader;

  loader = new Promise<LeafletNS>((resolve, reject) => {
    if (!document.querySelector(`link[href="${LEAFLET_CSS}"]`)) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = LEAFLET_CSS;
      document.head.appendChild(link);
    }

    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${LEAFLET_JS}"]`,
    );
    const script = existing ?? document.createElement("script");
    script.src = LEAFLET_JS;
    script.async = true;
    script.addEventListener("load", () => {
      if (window.L) resolve(window.L);
      else reject(new Error("Leaflet loaded but window.L is missing"));
    });
    script.addEventListener("error", () =>
      reject(new Error("Failed to load Leaflet from CDN")),
    );
    if (!existing) document.body.appendChild(script);
  });

  return loader;
}

const toneColour: Record<NonNullable<MapPoint["tone"]>, string> = {
  primary: "#9ee939",
  secondary: "#d9f99d",
  danger: "#ffb4ab",
  muted: "#ffffff",
};

function markerHtml(colour: string, active: boolean) {
  const size = active ? 32 : 24;
  return `<div style="
    display: flex;
    justify-content: center;
    align-items: flex-end;
    width: 32px;
    height: 32px;
    ${active ? "animation:trace-pulse 1.6s ease-out infinite;" : ""}
  ">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${colour}" stroke="rgba(2,44,34,0.9)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="width: ${size}px; height: ${size}px; filter: drop-shadow(0 0 ${active ? 8 : 4}px ${colour}${active ? "" : "80"});">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
      <circle cx="12" cy="10" r="3" fill="rgba(2,44,34,0.9)"></circle>
    </svg>
  </div>`;
}

export default function LiveMap({
  points,
  selectedId,
  onSelect,
  className = "",
  height = "100%",
  zoom = 6,
  center = [9.082, 8.6753], // geographic centre of Nigeria
}: LiveMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const markersRef = useRef<Map<string, LeafletMarker>>(new Map());
  const selectRef = useRef(onSelect);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  selectRef.current = onSelect;

  // Initialise the map once.
  useEffect(() => {
    let cancelled = false;

    loadLeaflet()
      .then((L) => {
        if (cancelled || !containerRef.current || mapRef.current) return;

        const map = L.map(containerRef.current, {
          center,
          zoom,
          zoomControl: true,
          scrollWheelZoom: true,
          attributionControl: true,
        });

        L.tileLayer(TILE_URL, {
          attribution: TILE_ATTRIBUTION,
          maxZoom: 19,
          subdomains: "abcd",
        }).addTo(map);

        mapRef.current = map;
        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });

    return () => {
      cancelled = true;
      markersRef.current.forEach((m) => m.remove());
      markersRef.current.clear();
      mapRef.current?.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync markers whenever the point set changes.
  useEffect(() => {
    const L = typeof window !== "undefined" ? window.L : undefined;
    const map = mapRef.current;
    if (!L || !map || status !== "ready") return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current.clear();

    points.forEach((p) => {
      const colour = toneColour[p.tone ?? "secondary"];
      const marker = L.marker([p.lat, p.lng], {
        icon: L.divIcon({
          html: markerHtml(colour, p.id === selectedId),
          className: "trace-marker",
          iconSize: [32, 32],
          iconAnchor: [16, 32],
        }),
        title: p.title,
        riseOnHover: true,
      }).addTo(map);

      marker.bindPopup(
        `<div style="font-family:system-ui,sans-serif;min-width:180px">
           <strong style="display:block;color:#022c22;font-size:13px;line-height:1.3">${p.title}</strong>
           ${p.subtitle ? `<span style="display:block;margin-top:4px;color:#3f5245;font-size:11px">${p.subtitle}</span>` : ""}
           ${p.href ? `<a href="${p.href}" style="display:inline-block;margin-top:8px;color:#2f6b00;font-size:11px;font-weight:600">Open project record →</a>` : ""}
         </div>`,
        { closeButton: false },
      );

      marker.on("click", () => selectRef.current?.(p.id));
      markersRef.current.set(p.id, marker);
    });

    if (points.length > 0) {
      map.fitBounds(
        L.latLngBounds(points.map((p) => [p.lat, p.lng] as [number, number])),
        { padding: [48, 48], maxZoom: 9 },
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [points, status]);

  // Re-render marker styling and fly to the active point on selection change.
  useEffect(() => {
    const L = typeof window !== "undefined" ? window.L : undefined;
    const map = mapRef.current;
    if (!L || !map || status !== "ready") return;

    points.forEach((p) => {
      const marker = markersRef.current.get(p.id);
      if (!marker) return;
      marker.setIcon(
        L.divIcon({
          html: markerHtml(toneColour[p.tone ?? "secondary"], p.id === selectedId),
          className: "trace-marker",
          iconSize: [32, 32],
          iconAnchor: [16, 32],
        }),
      );
    });

    const active = points.find((p) => p.id === selectedId);
    if (active) {
      map.flyTo([active.lat, active.lng], 9, { duration: 0.8 });
      markersRef.current.get(active.id)?.openPopup();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId, status]);

  return (
    <div className={`relative ${className}`} style={{ height }}>
      <div
        ref={containerRef}
        className="h-full w-full rounded-2xl"
        style={{ background: "#021c16" }}
      />

      {status === "loading" && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-2xl bg-[#021c16]/80">
          <div className="text-center">
            <span className="mx-auto block h-6 w-6 animate-spin rounded-full border-2 border-[var(--color-primary)] border-t-transparent" />
            <p className="mt-3 text-xs opacity-60">Loading map…</p>
          </div>
        </div>
      )}

      {status === "error" && (
        <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-[#021c16]/90 p-6 text-center">
          <div>
            <p className="font-heading text-sm text-white">Map unavailable</p>
            <p className="mt-2 text-xs opacity-60">
              Could not reach the map service. Project data below is unaffected.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
