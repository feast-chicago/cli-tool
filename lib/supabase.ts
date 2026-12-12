import "@dotenvx/dotenvx/config";
import { createClient, SupabaseClient } from "@supabase/supabase-js";
import ora from "ora";
import { Answers, Business } from "../types/business";
import { SiteLayout } from "../types/layout";
import { Menu } from "../types/menu";

let client: SupabaseClient | null = null;

export function supabase(): SupabaseClient {
  if (client) return client;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY!;

  if (!url || !key) {
    throw new Error("Missing Supabase environment variables.");
  }

  client = createClient(url, key);
  return client;
}

export async function createBusiness(answers: Answers, orgId: string) {
  const supabaseSpinner = ora(
    `Seeding Supabase with ${answers.name}'${answers.name[answers.name.length - 1] === "s" ? "" : "s"} information...`,
  ).start();

  const created_at = new Date();
  const layout: SiteLayout = {
    home: [],
    about: [],
    menu: [],
    shop: [],
    gallery: [],
    catering: [],
  };
  const menus: Menu[] = [];

  const newBusiness: Business = {
    id: orgId,
    ...answers,
    layout,
    menus,
    created_at,
    updated_at: created_at,
  };

  const { data, error } = await supabase()
    .from("businesses")
    .insert([newBusiness])
    .select()
    .single();

  if (error || !data) {
    supabaseSpinner.fail("❌ Supabase seed failed");
    throw error;
  }

  supabaseSpinner.succeed(`✅ ${data.name} successfully seeded in Supabase`);
}

export async function updateBusiness(answers: Answers, orgId: string) {
  const supabaseSpinner = ora(
    `Updating Supabase with ${answers.name}'${answers.name[answers.name.length - 1] === "s" ? "" : "s"} information...`,
  ).start();

  const updated_at = new Date();
  const { data, error } = await supabase()
    .from("businesses")
    .update({
      ...answers,
      updated_at,
    })
    .eq("id", orgId)
    .select()
    .single();

  if (error || !data) {
    supabaseSpinner.fail("❌ Supabase update failed");
    throw error;
  }

  supabaseSpinner.succeed(`✅ ${data.name} successfully updated in Supabase`);
}
