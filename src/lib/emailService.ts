export interface LeadEmailData {
  name: string;
  email: string;
  company?: string;
  monthlyRequests?: number;
  provider?: string;
  message?: string;
  website?: string;
}

export async function sendLeadEmail(lead: LeadEmailData) {
  const response = await fetch("/api/send-lead-email", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(lead),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || "Email notification failed");
  }

  return result;
}