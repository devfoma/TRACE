
import { createClient } from "@supabase/supabase-js";
import fs from "fs";

const envFile = fs.readFileSync("./.env.local", "utf-8");
const urlMatch = envFile.match(/NEXT_PUBLIC_SUPABASE_URL=(.*)/);
const keyMatch = envFile.match(/NEXT_PUBLIC_SUPABASE_ANON_KEY=(.*)/);

const supabase = createClient(urlMatch[1].trim(), keyMatch[1].trim());

async function check() {
  const newId = `proj-${Date.now()}`;
  const { data, error } = await supabase.from("projects").insert({
      id: newId,
      title: "Test Project 2",
      scope: "Test Scope",
      mda: "Ministry",
      contractor: "Contractor",
      location: "Location",
      state: "State",
      region: "Region",
      length_km: 10,
      contract_sum: 1000,
      disbursed: 150,
      start_date: "2026-08-23",
      target_date: "2027-08-23",
      status: "Planned",
      progress: 0,
      transparency_index: 50,
      open_reports: 0,
      coords: { lat: 0, lng: 0 },
      funding_source: "Source",
      milestones: [],
      ledger: [],
      ai_insights: [],
    }).select();
  console.log("Error:", error);
  console.log("Data:", data);
}
check();

