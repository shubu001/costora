import type { VercelRequest, VercelResponse } from "@vercel/node";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { name, email, company, monthlyRequests, provider, message } =
      req.body;

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      name.trim().length < 2 ||
      email.trim().length < 5 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      return res.status(400).json({ error: "Invalid name or email" });
    }

    if (name.length > 100 || email.length > 254) {
      return res.status(400).json({ error: "Input is too long" });
    }

    const { error } = await resend.emails.send({
      from: "Costora <onboarding@resend.dev>",
      to: ["shubhamkharwar001@gmail.com"],
      subject: "New Costora Lead",
      html: `
        <h2>New Costora enquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Company:</strong> ${escapeHtml(company || "Not provided")}</p>
        <p><strong>Monthly requests:</strong> ${escapeHtml(String(monthlyRequests ?? "Not provided"))}</p>
        <p><strong>Provider:</strong> ${escapeHtml(provider || "Not provided")}</p>
        <p><strong>Message:</strong> ${escapeHtml(message || "Not provided")}</p>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return res.status(502).json({ error: "Email delivery failed" });
    }

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("Email API error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[char];
  });
}