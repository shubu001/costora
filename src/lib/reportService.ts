import { supabase } from "./supabase";

export interface ShareableReport {
  provider: string;
  model: string;
  monthlyRequests: number;
  monthlyCost: number;
  annualCost: number;
  optimizedMonthlyCost: number;
  monthlySavings: number;
  annualSavings: number;
  savingsPercentage: number;
}

export async function createShareableReport(
  report: ShareableReport
): Promise<string> {
  const { data, error } = await supabase
    .from("reports")
    .insert({ report })
    .select("id")
    .single();

  if (error) {
    console.error("Report creation failed:", error.message);
    throw new Error("Unable to create share link. Please try again.");
  }

  return `${window.location.origin}/api/share/${data.id}`;
}

export async function getSharedReport(id: string) {
  const { data, error } = await supabase
    .from("reports")
    .select("id, report, created_at")
    .eq("id", id)
    .single();

  if (error) {
    throw new Error("Report not found or unavailable.");
  }

  return data;
}