/**
 * TRACE — shared construction project dataset.
 *
 * Project records are modelled on real Nigerian federal road/infrastructure
 * programmes reported publicly by the Federal Ministry of Works (May 2023 –
 * May 2026 three-year report), FEC approvals and contractor announcements.
 * Figures are illustrative approximations for demo purposes only — user data
 * (see lib/session.tsx) is dynamic; construction data is mocked.
 */

export type ProjectStatus =
  | "Completed"
  | "In Progress"
  | "Mobilisation"
  | "Planned"
  | "Flagged";

export type Region =
  | "South West"
  | "South East"
  | "South South"
  | "North West"
  | "North East"
  | "North Central";

export interface Milestone {
  id: string;
  title: string;
  weight: number; // % of overall contract value
  status: "Verified" | "Pending Verification" | "In Progress" | "Not Started";
  amount: number; // naira released on verification
  verifiedOn?: string;
  txHash?: string;
}

export interface FinancialEntry {
  id: string;
  date: string;
  description: string;
  type: "Disbursement" | "Retention" | "Variation" | "Mobilisation";
  amount: number;
  txHash: string;
}

export interface AiInsight {
  severity: "critical" | "warning" | "info";
  title: string;
  detail: string;
  confidence: number; // 0-100
}

export interface Project {
  id: string;
  title: string;
  scope: string;
  mda: string;
  contractor: string;
  location: string;
  state: string;
  region: Region;
  lengthKm: number;
  contractSum: number; // naira
  disbursed: number; // naira
  startDate: string;
  targetDate: string;
  status: ProjectStatus;
  progress: number; // %
  transparencyIndex: number; // 0-100
  openReports: number;
  coords: { lat: number; lng: number };
  fundingSource: string;
  milestones: Milestone[];
  ledger: FinancialEntry[];
  aiInsights: AiInsight[];
}

const B = 1_000_000_000; // billion
const T = 1_000_000_000_000; // trillion

// The projects mock array has been removed.

/* ------------------------------------------------------------------ */
/* Derived collections                                                 */
/* ------------------------------------------------------------------ */

export interface IncidentReport {
  id: string;
  projectId: string;
  title: string;
  category: "Quality Defect" | "Abandonment" | "Safety" | "Environmental" | "Procurement";
  reportedBy: string;
  submittedOn: string;
  status: "New" | "Under Review" | "Escalated" | "Resolved";
  severity: "Low" | "Medium" | "High";
  location: string;
  summary: string;
}

export const incidentReports: IncidentReport[] = [
  { id: "RPT-2601", projectId: "abuja-lokoja-rehab", title: "Pothole recurrence at Ch.9+200", category: "Quality Defect", reportedBy: "Citizen #4471", submittedOn: "2026-07-28", status: "Escalated", severity: "High", location: "Abaji axis, Kogi", summary: "Reinstated section has failed within 8 weeks of billing. Geo-tagged photos show base course exposure across both lanes." },
  { id: "RPT-2598", projectId: "enugu-portharcourt-4", title: "Standing water on verified stretch", category: "Quality Defect", reportedBy: "Citizen #1180", submittedOn: "2026-07-25", status: "Escalated", severity: "High", location: "Ch.22+800, Rivers", summary: "Drainage inverts appear reversed. Water ponds across the carriageway after moderate rainfall." },
  { id: "RPT-2591", projectId: "lokoja-benin-rehab", title: "Site inactive for 6 weeks", category: "Abandonment", reportedBy: "Field Officer O. Adeyemi", submittedOn: "2026-07-19", status: "Under Review", severity: "High", location: "Auchi, Edo", summary: "No plant or personnel observed on three separate inspection visits. Contractor camp partially demobilised." },
  { id: "RPT-2585", projectId: "sokoto-badagry-1", title: "Pavement cracking at Ch.31+500", category: "Quality Defect", reportedBy: "Citizen #7702", submittedOn: "2026-07-14", status: "Under Review", severity: "Medium", location: "Illela axis, Sokoto", summary: "Longitudinal cracking over roughly 400m in a section certified as verified in Sept 2025." },
  { id: "RPT-2579", projectId: "sokoto-badagry-3", title: "Compensation not received", category: "Procurement", reportedBy: "Citizen #2233", submittedOn: "2026-07-09", status: "Escalated", severity: "High", location: "Imeko-Afon, Ogun", summary: "Household on the valuation roll reports no compensation payment despite corridor clearance of their land." },
  { id: "RPT-2570", projectId: "lcch-section-2", title: "Unmarked excavation near settlement", category: "Safety", reportedBy: "Citizen #9014", submittedOn: "2026-07-02", status: "Under Review", severity: "High", location: "Ogun Waterside, Ogun", summary: "Open borrow pit with no fencing or warning signage within 60m of a residential cluster." },
  { id: "RPT-2564", projectId: "lagos-ibadan-expressway", title: "Lane closure beyond notified window", category: "Safety", reportedBy: "Citizen #5528", submittedOn: "2026-06-27", status: "New", severity: "Medium", location: "Kara, Ogun", summary: "Traffic management plan notified a 14-day closure; closure has now run 31 days." },
  { id: "RPT-2559", projectId: "second-niger-bridge-bypass", title: "Silt discharge into tributary", category: "Environmental", reportedBy: "Citizen #3390", submittedOn: "2026-06-21", status: "Under Review", severity: "Medium", location: "Onitsha, Anambra", summary: "Runoff from the embankment is discharging directly into a tributary without a sediment trap." },
  { id: "RPT-2551", projectId: "abuja-kaduna-zaria-kano", title: "Diversion route not maintained", category: "Safety", reportedBy: "Field Officer M. Bello", submittedOn: "2026-06-15", status: "Resolved", severity: "Low", location: "Zaria, Kaduna", summary: "Temporary diversion was impassable after rainfall. Contractor regraded within 72 hours of notice." },
  { id: "RPT-2544", projectId: "lcch-section-1", title: "Missing kilometre markers", category: "Quality Defect", reportedBy: "Citizen #6117", submittedOn: "2026-06-08", status: "Resolved", severity: "Low", location: "Ibeju-Lekki, Lagos", summary: "Road furniture schedule appears incomplete between Ch.30 and Ch.38." },
  { id: "RPT-2538", projectId: "kano-katsina-dualisation", title: "Borrow pit outside approved area", category: "Environmental", reportedBy: "Citizen #8802", submittedOn: "2026-06-01", status: "New", severity: "Medium", location: "Kano–Katsina corridor", summary: "Material extraction observed roughly 1.8km outside the corridor described in the environmental permit." },
  { id: "RPT-2530", projectId: "lokoja-benin-rehab", title: "Proof photos taken off-corridor", category: "Procurement", reportedBy: "Auditor Review Bot", submittedOn: "2026-05-24", status: "Escalated", severity: "High", location: "Auchi, Edo", summary: "Automated EXIF check placed 6 of 14 milestone proof images 4.2km outside the project corridor." },
];

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

import { supabase } from "./supabase";

export const projects: Project[] = []; // kept for legacy compatibility while we migrate

export async function fetchProjects(): Promise<Project[]> {
  const { data, error } = await supabase.from("projects").select("*").order("start_date", { ascending: false });
  if (error || !data) return [];
  
  return data.map((d: any) => ({
    id: d.id,
    title: d.title,
    scope: d.scope,
    mda: d.mda,
    contractor: d.contractor,
    location: d.location,
    state: d.state,
    region: d.region as Region,
    lengthKm: Number(d.length_km),
    contractSum: Number(d.contract_sum),
    disbursed: Number(d.disbursed),
    startDate: d.start_date,
    targetDate: d.target_date,
    status: d.status as any,
    progress: Number(d.progress),
    transparencyIndex: Number(d.transparency_index),
    openReports: Number(d.open_reports),
    coords: d.coords,
    fundingSource: d.funding_source,
    milestones: d.milestones || [],
    ledger: d.ledger || [],
    aiInsights: d.ai_insights || [],
  }));
}

export async function fetchProject(id: string): Promise<Project | undefined> {
  const { data, error } = await supabase.from("projects").select("*").eq("id", id).single();
  if (error || !data) return undefined;
  
  return {
    id: data.id,
    title: data.title,
    scope: data.scope,
    mda: data.mda,
    contractor: data.contractor,
    location: data.location,
    state: data.state,
    region: data.region as Region,
    lengthKm: Number(data.length_km),
    contractSum: Number(data.contract_sum),
    disbursed: Number(data.disbursed),
    startDate: data.start_date,
    targetDate: data.target_date,
    status: data.status as any,
    progress: Number(data.progress),
    transparencyIndex: Number(data.transparency_index),
    openReports: Number(data.open_reports),
    coords: data.coords,
    fundingSource: data.funding_source,
    milestones: data.milestones || [],
    ledger: data.ledger || [],
    aiInsights: data.ai_insights || [],
  };
}

export function getProject(id: string): Project | undefined {
  return undefined; // deprecated
}

export function reportsForProject(id: string): IncidentReport[] {
  return incidentReports.filter((r) => r.projectId === id);
}

/** ₦1.06T → "₦1.06T", ₦23.6bn → "₦23.6bn", ₦900m → "₦900m" */
export function formatNaira(value: number): string {
  const abs = Math.abs(value);
  const sign = value < 0 ? "-" : "";
  if (abs >= 1_000_000_000_000) return `${sign}₦${(abs / 1_000_000_000_000).toFixed(2)}T`;
  if (abs >= 1_000_000_000) return `${sign}₦${(abs / 1_000_000_000).toFixed(abs / 1_000_000_000 >= 100 ? 0 : 1)}bn`;
  if (abs >= 1_000_000) return `${sign}₦${(abs / 1_000_000).toFixed(0)}m`;
  return `${sign}₦${abs.toLocaleString()}`;
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function computePortfolio(projects: Project[], incidentReports: IncidentReport[] = []) {
  const active = projects.filter((p) => p.status !== "Completed").length;
  const completed = projects.filter((p) => p.status === "Completed").length;
  const flagged = projects.filter((p) => p.status === "Flagged").length;
  return {
    total: projects.length,
    active,
    completed,
    flagged,
    contractValue: projects.reduce((s, p) => s + p.contractSum, 0),
    disbursed: projects.reduce((s, p) => s + p.disbursed, 0),
    lengthKm: projects.reduce((s, p) => s + p.lengthKm, 0),
    avgProgress: projects.length === 0 ? 0 : Math.round(projects.reduce((s, p) => s + p.progress, 0) / projects.length),
    avgTransparency: projects.length === 0 ? 0 : Math.round(projects.reduce((s, p) => s + p.transparencyIndex, 0) / projects.length),
    openReports: incidentReports.filter((r) => r.status !== "Resolved").length,
    criticalInsights: projects.flatMap((p) => p.aiInsights).filter((i) => i.severity === "critical").length,
    disbursedValue: projects.reduce((s, p) => s + p.disbursed, 0)
  };
}

export const statusStyles: Record<ProjectStatus, string> = {
  Completed: "bg-[var(--color-primary)]/20 text-[var(--color-primary)] border border-[var(--color-primary)]/40",
  "In Progress": "bg-[var(--color-secondary-container)]/20 text-[var(--color-secondary-container)] border border-[var(--color-secondary-container)]/40",
  Mobilisation: "bg-white/10 text-white border border-white/20",
  Planned: "bg-white/5 text-white/70 border border-white/15",
  Flagged: "bg-[#93000a]/30 text-[#ffb4ab] border border-[#ffb4ab]/40",
};

export function addProject(project: any) {
  // deprecated, use context
}
