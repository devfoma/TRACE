
import { createClient } from "@supabase/supabase-js";
import fs from "fs";
const envFile = fs.readFileSync("./.env.local", "utf-8");
const urlMatch = envFile.match(/NEXT_PUBLIC_SUPABASE_URL=(.*)/);
const keyMatch = envFile.match(/NEXT_PUBLIC_SUPABASE_ANON_KEY=(.*)/);
const supabase = createClient(urlMatch[1].trim(), keyMatch[1].trim());

async function check() {
  const { data, error } = await supabase.from("projects").select("id, title, start_date").order("id", { ascending: false }).limit(10);
  console.log("Error:", error);
  console.log("Data:", data);
}
check();

