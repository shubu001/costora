import { supabase } from "./supabase";

export interface LeadInput {
  name: string;
  email: string;
  company?: string;
  monthlyRequests?: number;
  provider?: string;
  message?: string;
}

export async function submitLead(lead: LeadInput) {
  const { error } = await supabase
    .from("leads")
    .insert({
      name: lead.name.trim(),
      email: lead.email.trim(),
      company: lead.company?.trim() || null,
      monthly_requests: lead.monthlyRequests ?? null,
      provider: lead.provider?.trim() || null,
      message: lead.message?.trim() || null,
    });

  if (error) {
    console.error("Lead submission failed:", error);
    throw new Error(error.message);
  }

  return { success: true };
}