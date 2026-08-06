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

export const projects: Project[] = [
  {
    id: "lcch-section-1",
    title: "Lagos–Calabar Coastal Highway (Section I)",
    scope:
      "Construction of a 47.47km dual carriageway with concrete pavement, service lanes and interchanges from Victoria Island to the Lekki Deep Sea Port corridor.",
    mda: "Federal Ministry of Works",
    contractor: "Hitech Construction Company Ltd",
    location: "Eti-Osa / Ibeju-Lekki, Lagos",
    state: "Lagos",
    region: "South West",
    lengthKm: 47.47,
    contractSum: 1.06 * T,
    disbursed: 0.94 * T,
    startDate: "2024-03-16",
    targetDate: "2026-05-29",
    status: "Completed",
    progress: 100,
    transparencyIndex: 88,
    openReports: 2,
    coords: { lat: 6.4281, lng: 3.5852 },
    fundingSource: "Federal budget + EPC+F facility",
    milestones: [
      { id: "m1", title: "Site clearance & setting out", weight: 10, status: "Verified", amount: 106 * B, verifiedOn: "2024-06-04", txHash: "0x8a12…c4d1" },
      { id: "m2", title: "Earthworks & subgrade", weight: 20, status: "Verified", amount: 212 * B, verifiedOn: "2024-11-21", txHash: "0x41b9…9e77" },
      { id: "m3", title: "Rigid concrete pavement (Lane 1–2)", weight: 30, status: "Verified", amount: 318 * B, verifiedOn: "2025-07-09", txHash: "0xd7f0…21ab" },
      { id: "m4", title: "Interchanges & drainage", weight: 25, status: "Verified", amount: 265 * B, verifiedOn: "2026-01-30", txHash: "0x55ce…8f02" },
      { id: "m5", title: "Signage, lighting & handover", weight: 15, status: "Pending Verification", amount: 159 * B },
    ],
    ledger: [
      { id: "l1", date: "2024-03-28", description: "15% mobilisation advance", type: "Mobilisation", amount: 159 * B, txHash: "0x1f3a…77bc" },
      { id: "l2", date: "2024-11-25", description: "Milestone 2 release", type: "Disbursement", amount: 212 * B, txHash: "0x41b9…9e77" },
      { id: "l3", date: "2025-07-14", description: "Milestone 3 release", type: "Disbursement", amount: 318 * B, txHash: "0xd7f0…21ab" },
      { id: "l4", date: "2026-02-02", description: "Milestone 4 release less 5% retention", type: "Disbursement", amount: 251 * B, txHash: "0x55ce…8f02" },
    ],
    aiInsights: [
      { severity: "info", title: "Delivery ahead of revised schedule", detail: "Section I reached substantial completion 6 weeks ahead of the revised May 2026 commissioning target. Pavement pour rates were consistently 12% above plan.", confidence: 91 },
      { severity: "warning", title: "Retention release not yet triggered", detail: "5% retention (₦53bn) remains unreleased 90+ days after milestone 4 verification. Contract clause 14.9 requires release within 60 days of defects certificate.", confidence: 76 },
    ],
  },
  {
    id: "lcch-section-2",
    title: "Lagos–Calabar Coastal Highway (Section II)",
    scope:
      "Ogun State segment of the 700km coastal corridor — earthworks, bridge structures and rigid pavement across the Ogun waterside axis.",
    mda: "Federal Ministry of Works",
    contractor: "Hitech Construction Company Ltd",
    location: "Ogun Waterside, Ogun",
    state: "Ogun",
    region: "South West",
    lengthKm: 68.2,
    contractSum: 1.65 * T,
    disbursed: 0.99 * T,
    startDate: "2024-09-02",
    targetDate: "2027-12-20",
    status: "In Progress",
    progress: 60,
    transparencyIndex: 74,
    openReports: 6,
    coords: { lat: 6.4667, lng: 4.4333 },
    fundingSource: "Federal budget (FEC approval, Aug 2025)",
    milestones: [
      { id: "m1", title: "Mobilisation & corridor acquisition", weight: 10, status: "Verified", amount: 165 * B, verifiedOn: "2024-10-18", txHash: "0x9b41…33aa" },
      { id: "m2", title: "Earthworks & sand filling", weight: 25, status: "Verified", amount: 412 * B, verifiedOn: "2025-06-11", txHash: "0x2c88…70de" },
      { id: "m3", title: "Bridge substructures (7 no.)", weight: 25, status: "In Progress", amount: 412 * B },
      { id: "m4", title: "Rigid pavement", weight: 30, status: "Not Started", amount: 495 * B },
      { id: "m5", title: "Ancillary works & handover", weight: 10, status: "Not Started", amount: 165 * B },
    ],
    ledger: [
      { id: "l1", date: "2024-09-19", description: "Mobilisation advance", type: "Mobilisation", amount: 247 * B, txHash: "0x9b41…33aa" },
      { id: "l2", date: "2025-06-16", description: "Milestone 2 release", type: "Disbursement", amount: 412 * B, txHash: "0x2c88…70de" },
      { id: "l3", date: "2026-03-04", description: "Variation — additional sand fill (compensation event)", type: "Variation", amount: 88 * B, txHash: "0xab30…1c5f" },
    ],
    aiInsights: [
      { severity: "critical", title: "Variation order exceeds threshold", detail: "The ₦88bn sand-fill variation is 5.3% of contract sum, above the 5% ceiling that requires fresh FEC ratification. No ratification record found on-chain.", confidence: 84 },
      { severity: "warning", title: "Bridge substructure slippage", detail: "Pier cap pours are 11 weeks behind the baseline programme. At current velocity, milestone 3 verification slips to Q1 2027.", confidence: 79 },
    ],
  },
  {
    id: "sokoto-badagry-1",
    title: "Sokoto–Badagry Superhighway (Section I)",
    scope:
      "Phase 1A & 1B — first 120km from Illela (Niger Republic border) southwards, including rigid pavement, culverts and border trade facilities.",
    mda: "Federal Ministry of Works",
    contractor: "Hitech Construction Company Ltd",
    location: "Illela–Sokoto axis, Sokoto",
    state: "Sokoto",
    region: "North West",
    lengthKm: 120,
    contractSum: 0.82 * T,
    disbursed: 0.33 * T,
    startDate: "2024-05-27",
    targetDate: "2028-06-30",
    status: "In Progress",
    progress: 40,
    transparencyIndex: 69,
    openReports: 9,
    coords: { lat: 13.7167, lng: 5.2833 },
    fundingSource: "$516m Deutsche Bank syndicated facility + federal counterpart",
    milestones: [
      { id: "m1", title: "Mobilisation & camp establishment", weight: 10, status: "Verified", amount: 82 * B, verifiedOn: "2024-07-30", txHash: "0x6d12…c001" },
      { id: "m2", title: "Earthworks Ch.0+000 – Ch.48+000", weight: 30, status: "Verified", amount: 246 * B, verifiedOn: "2025-09-15", txHash: "0x77aa…be21" },
      { id: "m3", title: "Rigid pavement Ch.0+000 – Ch.48+000", weight: 30, status: "In Progress", amount: 246 * B },
      { id: "m4", title: "Earthworks Ch.48+000 – Ch.120+000", weight: 20, status: "Not Started", amount: 164 * B },
      { id: "m5", title: "Border facilities & handover", weight: 10, status: "Not Started", amount: 82 * B },
    ],
    ledger: [
      { id: "l1", date: "2024-06-11", description: "Mobilisation advance (external facility drawdown 1)", type: "Mobilisation", amount: 123 * B, txHash: "0x6d12…c001" },
      { id: "l2", date: "2025-09-20", description: "Milestone 2 release", type: "Disbursement", amount: 246 * B, txHash: "0x77aa…be21" },
      { id: "l3", date: "2026-04-01", description: "Retention held pending defects inspection", type: "Retention", amount: -37 * B, txHash: "0x0e5b…44f8" },
    ],
    aiInsights: [
      { severity: "warning", title: "Citizen report cluster at Ch.31+500", detail: "9 geo-tagged citizen reports in 30 days flag pavement cracking within a section certified as verified. Recommend independent core sampling.", confidence: 88 },
      { severity: "info", title: "FX exposure on external facility", detail: "42% of contract value is FX-denominated. A 10% naira depreciation would raise the naira cost of remaining drawdowns by approximately ₦34bn.", confidence: 72 },
    ],
  },
  {
    id: "sokoto-badagry-2",
    title: "Sokoto–Badagry Superhighway (Section II)",
    scope: "Kebbi State segment — dualised carriageway, bridges over the Rima floodplain and access spurs to agrarian clusters.",
    mda: "Federal Ministry of Works",
    contractor: "Hitech Construction Company Ltd",
    location: "Argungu–Birnin Kebbi axis, Kebbi",
    state: "Kebbi",
    region: "North West",
    lengthKm: 96.4,
    contractSum: 0.61 * T,
    disbursed: 0.37 * T,
    startDate: "2024-08-14",
    targetDate: "2028-03-31",
    status: "In Progress",
    progress: 60,
    transparencyIndex: 81,
    openReports: 3,
    coords: { lat: 12.4539, lng: 4.1975 },
    fundingSource: "$516m syndicated facility + federal counterpart",
    milestones: [
      { id: "m1", title: "Mobilisation", weight: 10, status: "Verified", amount: 61 * B, verifiedOn: "2024-10-02", txHash: "0x31fa…9902" },
      { id: "m2", title: "Earthworks & floodplain embankment", weight: 30, status: "Verified", amount: 183 * B, verifiedOn: "2025-08-08", txHash: "0x84cc…d0e1" },
      { id: "m3", title: "Rima bridge structures", weight: 25, status: "Verified", amount: 152 * B, verifiedOn: "2026-02-19", txHash: "0xf210…76b3" },
      { id: "m4", title: "Asphaltic wearing course", weight: 25, status: "In Progress", amount: 152 * B },
      { id: "m5", title: "Road furniture & handover", weight: 10, status: "Not Started", amount: 61 * B },
    ],
    ledger: [
      { id: "l1", date: "2024-08-29", description: "Mobilisation advance", type: "Mobilisation", amount: 91 * B, txHash: "0x31fa…9902" },
      { id: "l2", date: "2025-08-13", description: "Milestone 2 release", type: "Disbursement", amount: 183 * B, txHash: "0x84cc…d0e1" },
      { id: "l3", date: "2026-02-24", description: "Milestone 3 release", type: "Disbursement", amount: 152 * B, txHash: "0xf210…76b3" },
    ],
    aiInsights: [
      { severity: "info", title: "Benchmark cost per km within range", detail: "₦6.3bn/km sits below the ₦4–8bn/km national band for dualised greenfield highway with major bridge works.", confidence: 86 },
    ],
  },
  {
    id: "sokoto-badagry-3",
    title: "Sokoto–Badagry Superhighway (Section III)",
    scope: "Ogun State segment — corridor acquisition, earthworks and initial pavement layers.",
    mda: "Federal Ministry of Works",
    contractor: "Hitech Construction Company Ltd",
    location: "Imeko-Afon axis, Ogun",
    state: "Ogun",
    region: "South West",
    lengthKm: 74.8,
    contractSum: 0.48 * T,
    disbursed: 0.09 * T,
    startDate: "2025-04-08",
    targetDate: "2029-01-31",
    status: "In Progress",
    progress: 18,
    transparencyIndex: 62,
    openReports: 11,
    coords: { lat: 7.4667, lng: 2.8333 },
    fundingSource: "Federal budget (FEC approval, Aug 2025)",
    milestones: [
      { id: "m1", title: "Corridor acquisition & compensation", weight: 15, status: "Verified", amount: 72 * B, verifiedOn: "2025-11-06", txHash: "0xc9d4…5511" },
      { id: "m2", title: "Site clearance & earthworks", weight: 30, status: "In Progress", amount: 144 * B },
      { id: "m3", title: "Sub-base & base course", weight: 25, status: "Not Started", amount: 120 * B },
      { id: "m4", title: "Pavement & drainage", weight: 20, status: "Not Started", amount: 96 * B },
      { id: "m5", title: "Handover", weight: 10, status: "Not Started", amount: 48 * B },
    ],
    ledger: [
      { id: "l1", date: "2025-04-25", description: "Mobilisation advance", type: "Mobilisation", amount: 72 * B, txHash: "0xc9d4…5511" },
      { id: "l2", date: "2025-11-11", description: "Compensation disbursement to 1,412 claimants", type: "Disbursement", amount: 18 * B, txHash: "0x6ba2…03cd" },
    ],
    aiInsights: [
      { severity: "critical", title: "Compensation payout mismatch", detail: "On-chain compensation records cover 1,412 claimants, but the state valuation roll lists 1,987 affected households. 575 claimants have no matching payment record.", confidence: 93 },
      { severity: "warning", title: "Progress below S-curve", detail: "18% physical progress against 34% planned at this point in the programme. Slippage is driven by unresolved right-of-way disputes.", confidence: 81 },
    ],
  },
  {
    id: "sokoto-badagry-4",
    title: "Sokoto–Badagry Superhighway (Section IV)",
    scope: "Oyo State segment — contractor mobilising to site; design review and corridor survey underway.",
    mda: "Federal Ministry of Works",
    contractor: "Hitech Construction Company Ltd",
    location: "Saki–Iseyin axis, Oyo",
    state: "Oyo",
    region: "South West",
    lengthKm: 88.1,
    contractSum: 0.54 * T,
    disbursed: 0.081 * T,
    startDate: "2026-02-16",
    targetDate: "2029-09-30",
    status: "Mobilisation",
    progress: 4,
    transparencyIndex: 58,
    openReports: 1,
    coords: { lat: 8.6667, lng: 3.4 },
    fundingSource: "Federal budget (FEC approval, Aug 2025)",
    milestones: [
      { id: "m1", title: "Mobilisation & design review", weight: 10, status: "In Progress", amount: 54 * B },
      { id: "m2", title: "Corridor survey & acquisition", weight: 15, status: "Not Started", amount: 81 * B },
      { id: "m3", title: "Earthworks", weight: 30, status: "Not Started", amount: 162 * B },
      { id: "m4", title: "Pavement", weight: 35, status: "Not Started", amount: 189 * B },
      { id: "m5", title: "Handover", weight: 10, status: "Not Started", amount: 54 * B },
    ],
    ledger: [
      { id: "l1", date: "2026-03-02", description: "15% mobilisation advance", type: "Mobilisation", amount: 81 * B, txHash: "0x4471…aa19" },
    ],
    aiInsights: [
      { severity: "info", title: "Advance payment guarantee verified", detail: "APG from a Tier-1 Nigerian bank covering the full ₦81bn advance is lodged and validated on-chain.", confidence: 95 },
    ],
  },
  {
    id: "lagos-ibadan-expressway",
    title: "Lagos–Ibadan Expressway Reconstruction",
    scope:
      "Reconstruction of the 127.6km Lagos–Ibadan corridor in rigid concrete pavement under the Road Infrastructure Development Tax Credit Scheme.",
    mda: "Federal Ministry of Works",
    contractor: "Julius Berger Nigeria Plc / RCC Nigeria Ltd",
    location: "Lagos – Ogun – Oyo corridor",
    state: "Ogun",
    region: "South West",
    lengthKm: 127.6,
    contractSum: 0.31 * T,
    disbursed: 0.27 * T,
    startDate: "2023-07-03",
    targetDate: "2026-12-15",
    status: "In Progress",
    progress: 87,
    transparencyIndex: 92,
    openReports: 4,
    coords: { lat: 6.9333, lng: 3.5833 },
    fundingSource: "MTN Infrastructure Tax Credit Scheme (Executive Order 007)",
    milestones: [
      { id: "m1", title: "Section I reconstruction (Lagos–Sagamu)", weight: 35, status: "Verified", amount: 108 * B, verifiedOn: "2024-08-22", txHash: "0xe881…4400" },
      { id: "m2", title: "Section II reconstruction (Sagamu–Ibadan)", weight: 35, status: "Verified", amount: 108 * B, verifiedOn: "2025-10-30", txHash: "0x22bd…f19c" },
      { id: "m3", title: "Interchange & service lane works", weight: 20, status: "In Progress", amount: 62 * B },
      { id: "m4", title: "Tolling gantries & handover", weight: 10, status: "Not Started", amount: 31 * B },
    ],
    ledger: [
      { id: "l1", date: "2023-07-19", description: "Tax credit certificate issued — tranche 1", type: "Disbursement", amount: 96 * B, txHash: "0xe881…4400" },
      { id: "l2", date: "2024-08-27", description: "Tax credit certificate issued — tranche 2", type: "Disbursement", amount: 108 * B, txHash: "0x22bd…f19c" },
      { id: "l3", date: "2025-11-04", description: "Tax credit certificate issued — tranche 3", type: "Disbursement", amount: 66 * B, txHash: "0x7c04…d3e2" },
    ],
    aiInsights: [
      { severity: "info", title: "Highest transparency index in portfolio", detail: "Full milestone, ledger and inspection-report coverage with no gaps. Tax-credit tranches reconcile exactly to certified work done.", confidence: 96 },
      { severity: "warning", title: "Recurring congestion reports at Kara", detail: "4 open citizen reports concern lane closures at the Kara axis persisting beyond the notified traffic-management window.", confidence: 68 },
    ],
  },
  {
    id: "second-niger-bridge-bypass",
    title: "2nd Niger Bridge Bypasses (Sections 2A & 2B)",
    scope:
      "17.5km of bypass roads and interchanges connecting the completed Second Niger Bridge to the Onitsha–Owerri and Enugu–Onitsha expressways.",
    mda: "Federal Ministry of Works",
    contractor: "CCECC Nigeria Ltd / Craneburg Construction (CJC)",
    location: "Onitsha, Anambra / Asaba, Delta",
    state: "Anambra",
    region: "South East",
    lengthKm: 17.5,
    contractSum: 0.16 * T,
    disbursed: 0.062 * T,
    startDate: "2025-03-11",
    targetDate: "2027-08-31",
    status: "In Progress",
    progress: 34,
    transparencyIndex: 77,
    openReports: 5,
    coords: { lat: 6.1333, lng: 6.7833 },
    fundingSource: "Federal budget / NSIA legacy funding",
    milestones: [
      { id: "m1", title: "30% mobilisation", weight: 10, status: "Verified", amount: 16 * B, verifiedOn: "2025-04-24", txHash: "0x5aa1…7b60" },
      { id: "m2", title: "Section 2A earthworks & drainage", weight: 30, status: "Verified", amount: 48 * B, verifiedOn: "2026-01-16", txHash: "0xdd39…0f4a" },
      { id: "m3", title: "Section 2B earthworks", weight: 25, status: "In Progress", amount: 40 * B },
      { id: "m4", title: "Pavement & interchange", weight: 25, status: "Not Started", amount: 40 * B },
      { id: "m5", title: "Handover", weight: 10, status: "Not Started", amount: 16 * B },
    ],
    ledger: [
      { id: "l1", date: "2025-03-28", description: "30% mobilisation released", type: "Mobilisation", amount: 48 * B, txHash: "0x5aa1…7b60" },
      { id: "l2", date: "2026-01-21", description: "Milestone 2 release", type: "Disbursement", amount: 14 * B, txHash: "0xdd39…0f4a" },
    ],
    aiInsights: [
      { severity: "warning", title: "Mobilisation ratio above policy", detail: "30% mobilisation exceeds the 15% ceiling in the Public Procurement Act for road contracts. A waiver reference is recorded but the waiver document is not attached.", confidence: 89 },
    ],
  },
  {
    id: "enugu-portharcourt-4",
    title: "Enugu–Port Harcourt Expressway (Section IV)",
    scope: "Rehabilitation of the Aba–Port Harcourt dual carriageway including bridge repairs and drainage reconstruction.",
    mda: "Federal Ministry of Works",
    contractor: "CCECC Nigeria Ltd",
    location: "Aba – Port Harcourt corridor",
    state: "Rivers",
    region: "South South",
    lengthKm: 63.8,
    contractSum: 0.098 * T,
    disbursed: 0.071 * T,
    startDate: "2023-11-20",
    targetDate: "2026-11-30",
    status: "In Progress",
    progress: 72,
    transparencyIndex: 71,
    openReports: 8,
    coords: { lat: 4.8156, lng: 7.0498 },
    fundingSource: "Federal budget (₦19.6bn 2026 appropriation, Sections III & IV)",
    milestones: [
      { id: "m1", title: "Mobilisation", weight: 10, status: "Verified", amount: 9.8 * B, verifiedOn: "2023-12-19", txHash: "0x1ab7…c530" },
      { id: "m2", title: "Carriageway milling & reinstatement", weight: 35, status: "Verified", amount: 34.3 * B, verifiedOn: "2025-02-27", txHash: "0x9f6c…e412" },
      { id: "m3", title: "Bridge rehabilitation (4 no.)", weight: 30, status: "Verified", amount: 29.4 * B, verifiedOn: "2026-03-12", txHash: "0x3e70…8ba5" },
      { id: "m4", title: "Drainage & shoulders", weight: 15, status: "In Progress", amount: 14.7 * B },
      { id: "m5", title: "Handover", weight: 10, status: "Not Started", amount: 9.8 * B },
    ],
    ledger: [
      { id: "l1", date: "2023-12-04", description: "Mobilisation advance", type: "Mobilisation", amount: 14.7 * B, txHash: "0x1ab7…c530" },
      { id: "l2", date: "2025-03-04", description: "Milestone 2 release", type: "Disbursement", amount: 34.3 * B, txHash: "0x9f6c…e412" },
      { id: "l3", date: "2026-03-17", description: "Milestone 3 release", type: "Disbursement", amount: 22.0 * B, txHash: "0x3e70…8ba5" },
    ],
    aiInsights: [
      { severity: "critical", title: "Verified section contradicted by field evidence", detail: "8 citizen reports with EXIF-GPS inside Ch.22–Ch.27 show standing water and edge failure on a stretch certified verified in Feb 2025. Recommend suspending milestone 4 release pending re-inspection.", confidence: 90 },
    ],
  },
  {
    id: "abuja-kaduna-zaria-kano",
    title: "Abuja–Kaduna–Zaria–Kano Highway Reconstruction",
    scope: "Reconstruction of 375km of the northern trunk corridor in rigid pavement across three sections.",
    mda: "Federal Ministry of Works",
    contractor: "Julius Berger Nigeria Plc",
    location: "FCT – Kaduna – Kano corridor",
    state: "Kaduna",
    region: "North West",
    lengthKm: 375,
    contractSum: 0.797 * T,
    disbursed: 0.51 * T,
    startDate: "2023-06-05",
    targetDate: "2027-06-30",
    status: "In Progress",
    progress: 64,
    transparencyIndex: 85,
    openReports: 7,
    coords: { lat: 10.5222, lng: 7.4383 },
    fundingSource: "Federal budget + Sukuk issuance",
    milestones: [
      { id: "m1", title: "Section 1 (Abuja–Kaduna)", weight: 35, status: "Verified", amount: 279 * B, verifiedOn: "2025-04-18", txHash: "0xbb24…6d81" },
      { id: "m2", title: "Section 2 (Kaduna–Zaria)", weight: 30, status: "Verified", amount: 239 * B, verifiedOn: "2026-05-08", txHash: "0x7d15…2f9e" },
      { id: "m3", title: "Section 3 (Zaria–Kano)", weight: 25, status: "In Progress", amount: 199 * B },
      { id: "m4", title: "Ancillary works & handover", weight: 10, status: "Not Started", amount: 80 * B },
    ],
    ledger: [
      { id: "l1", date: "2023-06-22", description: "Sukuk tranche 1 allocation", type: "Disbursement", amount: 120 * B, txHash: "0xbb24…6d81" },
      { id: "l2", date: "2025-04-23", description: "Section 1 completion release", type: "Disbursement", amount: 190 * B, txHash: "0x0c5e…41d7" },
      { id: "l3", date: "2026-05-13", description: "Section 2 completion release", type: "Disbursement", amount: 200 * B, txHash: "0x7d15…2f9e" },
    ],
    aiInsights: [
      { severity: "info", title: "Sukuk drawdowns reconcile", detail: "All three Sukuk tranches map to certified work done with no unexplained residuals.", confidence: 94 },
      { severity: "warning", title: "Security-related standdowns", detail: "22 non-working days logged on Section 3 due to security advisories. Extension-of-time claim is likely; budget a ₦12bn prolongation exposure.", confidence: 70 },
    ],
  },
  {
    id: "kano-katsina-dualisation",
    title: "Kano–Katsina Road Dualisation",
    scope: "Dualisation of the Kano–Katsina trade corridor serving cross-border commerce with the Niger Republic.",
    mda: "Federal Ministry of Works",
    contractor: "Triacta Nigeria Ltd",
    location: "Kano – Katsina corridor",
    state: "Katsina",
    region: "North West",
    lengthKm: 51.3,
    contractSum: 23.6 * B,
    disbursed: 9.4 * B,
    startDate: "2026-01-21",
    targetDate: "2028-04-30",
    status: "In Progress",
    progress: 22,
    transparencyIndex: 66,
    openReports: 2,
    coords: { lat: 12.4833, lng: 7.6 },
    fundingSource: "Federal budget (2026 appropriation)",
    milestones: [
      { id: "m1", title: "Mobilisation", weight: 15, status: "Verified", amount: 3.54 * B, verifiedOn: "2026-02-20", txHash: "0x8812…0aa3" },
      { id: "m2", title: "Earthworks", weight: 30, status: "In Progress", amount: 7.08 * B },
      { id: "m3", title: "Base & binder course", weight: 30, status: "Not Started", amount: 7.08 * B },
      { id: "m4", title: "Wearing course & furniture", weight: 25, status: "Not Started", amount: 5.9 * B },
    ],
    ledger: [
      { id: "l1", date: "2026-02-04", description: "15% mobilisation advance", type: "Mobilisation", amount: 3.54 * B, txHash: "0x8812…0aa3" },
      { id: "l2", date: "2026-06-18", description: "Interim payment certificate 1", type: "Disbursement", amount: 5.86 * B, txHash: "0x40fe…9c17" },
    ],
    aiInsights: [
      { severity: "info", title: "Disbursement tracks physical progress", detail: "40% financial progress against 22% physical progress is within the normal band once the mobilisation advance is amortised.", confidence: 83 },
    ],
  },
  {
    id: "abuja-lokoja-rehab",
    title: "Abuja–Lokoja Road Rehabilitation",
    scope: "Rehabilitation and partial reconstruction of failed sections along the Abuja–Lokoja federal highway.",
    mda: "Federal Ministry of Works",
    contractor: "Dantata & Sawoe Construction Company Ltd",
    location: "FCT – Kogi corridor",
    state: "Kogi",
    region: "North Central",
    lengthKm: 42.7,
    contractSum: 12.6 * B,
    disbursed: 3.1 * B,
    startDate: "2026-03-09",
    targetDate: "2027-10-29",
    status: "In Progress",
    progress: 15,
    transparencyIndex: 59,
    openReports: 12,
    coords: { lat: 7.8023, lng: 6.7333 },
    fundingSource: "Federal budget (2026 appropriation)",
    milestones: [
      { id: "m1", title: "Mobilisation", weight: 15, status: "Verified", amount: 1.89 * B, verifiedOn: "2026-04-07", txHash: "0x2d99…b71c" },
      { id: "m2", title: "Failed-section excavation & reinstatement", weight: 40, status: "In Progress", amount: 5.04 * B },
      { id: "m3", title: "Overlay & drainage", weight: 30, status: "Not Started", amount: 3.78 * B },
      { id: "m4", title: "Road furniture & handover", weight: 15, status: "Not Started", amount: 1.89 * B },
    ],
    ledger: [
      { id: "l1", date: "2026-03-23", description: "15% mobilisation advance", type: "Mobilisation", amount: 1.89 * B, txHash: "0x2d99…b71c" },
      { id: "l2", date: "2026-07-02", description: "Interim payment certificate 1", type: "Disbursement", amount: 1.21 * B, txHash: "0xa704…3311" },
    ],
    aiInsights: [
      { severity: "critical", title: "Highest citizen report density in portfolio", detail: "12 open reports over 42.7km (0.28/km) — 4.1× the portfolio median. Reports cluster on potholes at Ch.9 and Ch.31 in sections already billed as reinstated.", confidence: 92 },
      { severity: "warning", title: "Transparency index below threshold", detail: "Index of 59 falls under the 65 disclosure floor. Missing: contractor performance bond, two inspection reports and the bill of quantities.", confidence: 87 },
    ],
  },
  {
    id: "lokoja-benin-rehab",
    title: "Lokoja–Benin Road (Section III)",
    scope: "Reconstruction of the Auchi–Ehor segment including bridge deck replacement and slope stabilisation.",
    mda: "Federal Ministry of Works",
    contractor: "RCC Nigeria Ltd",
    location: "Auchi – Ehor, Edo",
    state: "Edo",
    region: "South South",
    lengthKm: 58.9,
    contractSum: 0.087 * T,
    disbursed: 0.049 * T,
    startDate: "2024-02-12",
    targetDate: "2027-03-31",
    status: "Flagged",
    progress: 48,
    transparencyIndex: 54,
    openReports: 14,
    coords: { lat: 7.0667, lng: 6.2667 },
    fundingSource: "Federal budget",
    milestones: [
      { id: "m1", title: "Mobilisation", weight: 10, status: "Verified", amount: 8.7 * B, verifiedOn: "2024-03-15", txHash: "0x6600…ff21" },
      { id: "m2", title: "Slope stabilisation & drainage", weight: 25, status: "Verified", amount: 21.8 * B, verifiedOn: "2025-01-29", txHash: "0xcc31…4d09" },
      { id: "m3", title: "Carriageway reconstruction", weight: 35, status: "Pending Verification", amount: 30.5 * B },
      { id: "m4", title: "Bridge deck replacement", weight: 20, status: "Not Started", amount: 17.4 * B },
      { id: "m5", title: "Handover", weight: 10, status: "Not Started", amount: 8.7 * B },
    ],
    ledger: [
      { id: "l1", date: "2024-02-27", description: "Mobilisation advance", type: "Mobilisation", amount: 13.1 * B, txHash: "0x6600…ff21" },
      { id: "l2", date: "2025-02-03", description: "Milestone 2 release", type: "Disbursement", amount: 21.8 * B, txHash: "0xcc31…4d09" },
      { id: "l3", date: "2025-12-11", description: "Variation — unforeseen rock excavation", type: "Variation", amount: 14.1 * B, txHash: "0x11d8…56ea" },
    ],
    aiInsights: [
      { severity: "critical", title: "Project flagged for audit", detail: "Milestone 3 proof submission contains 6 photographs whose EXIF coordinates fall 4.2km outside the project corridor. Verification is suspended pending auditor review.", confidence: 96 },
      { severity: "critical", title: "Variation lacks supporting geotechnical report", detail: "A ₦14.1bn rock-excavation variation was paid without an attached geotechnical investigation report, contrary to the contract's compensation-event evidence rule.", confidence: 91 },
    ],
  },
];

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

export function getProject(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}

export function reportsForProject(id: string): IncidentReport[] {
  return incidentReports.filter((r) => r.projectId === id);
}

/** ₦1.06T → "₦1.06T", ₦23.6bn → "₦23.6bn", ₦900m → "₦900m" */
export function formatNaira(value: number): string {
  const abs = Math.abs(value);
  const sign = value < 0 ? "-" : "";
  if (abs >= T) return `${sign}₦${(abs / T).toFixed(2)}T`;
  if (abs >= B) return `${sign}₦${(abs / B).toFixed(abs / B >= 100 ? 0 : 1)}bn`;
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

export const portfolio = {
  get total() {
    return projects.length;
  },
  get active() {
    return projects.filter((p) => p.status === "In Progress" || p.status === "Mobilisation").length;
  },
  get completed() {
    return projects.filter((p) => p.status === "Completed").length;
  },
  get flagged() {
    return projects.filter((p) => p.status === "Flagged").length;
  },
  get contractValue() {
    return projects.reduce((s, p) => s + p.contractSum, 0);
  },
  get disbursed() {
    return projects.reduce((s, p) => s + p.disbursed, 0);
  },
  get lengthKm() {
    return projects.reduce((s, p) => s + p.lengthKm, 0);
  },
  get avgProgress() {
    return Math.round(projects.reduce((s, p) => s + p.progress, 0) / projects.length);
  },
  get avgTransparency() {
    return Math.round(projects.reduce((s, p) => s + p.transparencyIndex, 0) / projects.length);
  },
  get openReports() {
    return incidentReports.filter((r) => r.status !== "Resolved").length;
  },
  get criticalInsights() {
    return projects.flatMap((p) => p.aiInsights).filter((i) => i.severity === "critical").length;
  },
};

export const statusStyles: Record<ProjectStatus, string> = {
  Completed: "bg-[var(--color-primary)]/20 text-[var(--color-primary)] border border-[var(--color-primary)]/40",
  "In Progress": "bg-[var(--color-secondary-container)]/20 text-[var(--color-secondary-container)] border border-[var(--color-secondary-container)]/40",
  Mobilisation: "bg-white/10 text-white border border-white/20",
  Planned: "bg-white/5 text-white/70 border border-white/15",
  Flagged: "bg-[#93000a]/30 text-[#ffb4ab] border border-[#ffb4ab]/40",
};
