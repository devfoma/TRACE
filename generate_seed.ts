import { projects } from "./lib/projects";
import * as fs from "fs";

let sql = `
-- Create projects table
CREATE TABLE IF NOT EXISTS public.projects (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  scope TEXT NOT NULL,
  mda TEXT NOT NULL,
  contractor TEXT NOT NULL,
  location TEXT NOT NULL,
  state TEXT NOT NULL,
  region TEXT NOT NULL,
  length_km NUMERIC,
  contract_sum NUMERIC,
  disbursed NUMERIC,
  start_date DATE,
  target_date DATE,
  status TEXT,
  progress NUMERIC,
  transparency_index NUMERIC,
  open_reports NUMERIC,
  coords JSONB,
  funding_source TEXT,
  milestones JSONB,
  ledger JSONB,
  ai_insights JSONB
);

-- Delete existing to prevent conflicts during dev/seeding
TRUNCATE public.projects;

`;

projects.forEach(p => {
  const sanitize = (str: string) => str ? str.replace(/'/g, "''") : "";
  
  const coords = JSON.stringify(p.coords).replace(/'/g, "''");
  const milestones = JSON.stringify(p.milestones).replace(/'/g, "''");
  const ledger = JSON.stringify(p.ledger).replace(/'/g, "''");
  const aiInsights = JSON.stringify(p.aiInsights).replace(/'/g, "''");

  sql += `
INSERT INTO public.projects (
  id, title, scope, mda, contractor, location, state, region, length_km, contract_sum, disbursed, start_date, target_date, status, progress, transparency_index, open_reports, coords, funding_source, milestones, ledger, ai_insights
) VALUES (
  '${sanitize(p.id)}', '${sanitize(p.title)}', '${sanitize(p.scope)}', '${sanitize(p.mda)}', '${sanitize(p.contractor)}', '${sanitize(p.location)}', '${sanitize(p.state)}', '${sanitize(p.region)}', ${p.lengthKm}, ${p.contractSum}, ${p.disbursed}, '${p.startDate}', '${p.targetDate}', '${p.status}', ${p.progress}, ${p.transparencyIndex}, ${p.openReports}, '${coords}'::jsonb, '${sanitize(p.fundingSource)}', '${milestones}'::jsonb, '${ledger}'::jsonb, '${aiInsights}'::jsonb
);
`;
});

fs.writeFileSync("C:/Users/U S E R/.gemini/antigravity/brain/873036aa-fdf2-4621-b27a-3510e1fca0d9/seed.sql", sql);
console.log("seed.sql generated!");
