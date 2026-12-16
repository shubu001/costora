# Costora — Pricing Sources

## 1. Purpose

This document records the official pricing sources used to estimate LLM API costs.

All prices must be verified against official provider documentation before being used in production calculations.

## 2. Supported Providers

| Provider | Official Pricing Source |
|---|---|
| OpenAI | https://openai.com/api/pricing/ |
| Anthropic | https://docs.anthropic.com/en/docs/about-claude/pricing |
| Google Gemini | https://ai.google.dev/gemini-api/docs/pricing |
| Mistral | https://mistral.ai/pricing |
| DeepSeek | https://api-docs.deepseek.com/quick_start/pricing |
| Hosted Open-Weight | Depends on the selected hosting provider |

## 3. Pricing Methodology

Costora calculates estimated API costs using:

Input Cost = (Monthly Input Tokens / 1,000,000) × Input Price Per Million

Output Cost = (Monthly Output Tokens / 1,000,000) × Output Price Per Million

Monthly Cost = Input Cost + Output Cost

Annual Cost = Monthly Cost × 12

## 4. Pricing Considerations

Actual provider charges may differ due to:

- Model version changes
- Cached input pricing
- Batch API discounts
- Context-length pricing
- Regional pricing
- Additional service charges
- Provider-specific contracts

## 5. Pricing Verification Policy

- Prefer official provider pricing pages.
- Record the model name and exact model version.
- Record input and output rates separately.
- Record the date each price was checked.
- Recheck prices before releasing updates.
- Never invent missing pricing values.
- Clearly label estimated or assumed discounts.

## 6. Optimization Assumptions

The following are scenario assumptions, not universal provider guarantees:

- Prompt caching hit rate: 30%
- Batch-eligible workload: 50%
- Illustrative batch discount: 50%
- Committed-capacity discount: 20%

Actual eligibility and discounts depend on provider terms.

## 7. Data Accuracy

Costora's cost engine uses deterministic arithmetic.

AI-generated pricing values must never be accepted as authoritative pricing data.

Last verification date: Pending