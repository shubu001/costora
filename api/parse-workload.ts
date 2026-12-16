import type { VercelRequest, VercelResponse } from "@vercel/node";

const MODEL = "gemini-3.5-flash-lite";

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: "Gemini API is not configured." });
  }

  try {
    const { description } = req.body ?? {};

    if (
      typeof description !== "string" ||
      description.trim().length < 5 ||
      description.length > 3000
    ) {
      return res.status(400).json({
        error: "Please provide a workload description between 5 and 3000 characters.",
      });
    }

    const prompt = `
Extract AI API workload information from the user's description.

Rules:
- Extract only information explicitly provided.
- Never invent missing values.
- monthlyRequests means total API requests per month.
- inputTokens and outputTokens mean average tokens per request.
- Convert values such as 100K to 100000.
- Return null for missing numeric values.
- Provider must be one of: OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek, Hosted Open-Weight.
- If the provider is unclear, return an empty string.
- Model must be the exact model name mentioned, or an empty string.
- If only a provider is mentioned, leave model empty.

User description:
${description.trim()}
`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0,
            responseMimeType: "application/json",
            responseJsonSchema: {
              type: "OBJECT",
              properties: {
                provider: { type: "STRING" },
                model: { type: "STRING" },
                monthlyRequests: { type: "INTEGER", nullable: true },
                inputTokens: { type: "INTEGER", nullable: true },
                outputTokens: { type: "INTEGER", nullable: true },
              },
              required: [
                "provider",
                "model",
                "monthlyRequests",
                "inputTokens",
                "outputTokens",
              ],
            },
          },
        }),
      }
    );

    if (!response.ok) {
      console.error("Gemini API status:", response.status);
      return res.status(502).json({
        error: "AI extraction failed. Please try again or enter details manually.",
      });
    }

    const result = await response.json();
    const content = result.candidates?.[0]?.content?.parts?.[0]?.text;

    if (typeof content !== "string") {
      return res.status(502).json({
        error: "AI returned an empty response. Please try again.",
      });
    }

    const parsed = JSON.parse(content);

    const validNumber = (value: unknown) =>
      value === null ||
      (Number.isSafeInteger(value) && Number(value) >= 0);

    if (
      typeof parsed.provider !== "string" ||
      typeof parsed.model !== "string" ||
      !validNumber(parsed.monthlyRequests) ||
      !validNumber(parsed.inputTokens) ||
      !validNumber(parsed.outputTokens)
    ) {
      return res.status(502).json({
        error: "AI returned invalid workload details. Please try manual entry.",
      });
    }

    return res.status(200).json({
      provider: parsed.provider,
      model: parsed.model,
      monthlyRequests: parsed.monthlyRequests,
      inputTokens: parsed.inputTokens,
      outputTokens: parsed.outputTokens,
    });
  } catch (error) {
    console.error("Workload extraction error:", error);
    return res.status(500).json({
      error: "Unable to process workload. Please try again.",
    });
  }
}