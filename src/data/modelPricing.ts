export interface ModelPricing {
  id: string
  provider: string
  model: string
  tier: 'Flagship' | 'Mid-range' | 'Small'
  inputPerMillion: number
  outputPerMillion: number
  currency: 'USD'
  source: string
  pricingNote?: string
  verifiedDate: string
}

export const modelPricing: ModelPricing[] = [
  // OPENAI
  {
    id: 'openai-flagship',
    provider: 'OpenAI',
    model: 'GPT-6.3 Astra',
    tier: 'Flagship',
    inputPerMillion: 8,
    outputPerMillion: 40,
    currency: 'USD',
    source: 'https://developers.openai.com/api/docs/pricing',
    verifiedDate: '2026-12-16',
  },
  {
    id: 'openai-mid',
    provider: 'OpenAI',
    model: 'GPT-6.1 Terra',
    tier: 'Mid-range',
    inputPerMillion: 1,
    outputPerMillion: 5,
    currency: 'USD',
    source: 'https://developers.openai.com/api/docs/pricing',
    verifiedDate: '2026-12-16',
  },
  {
    id: 'openai-small',
    provider: 'OpenAI',
    model: 'GPT-6 Luna',
    tier: 'Small',
    inputPerMillion: 0.1,
    outputPerMillion: 0.5,
    currency: 'USD',
    source: 'https://developers.openai.com/api/docs/pricing',
    verifiedDate: '2026-12-16',
  },

  // ANTHROPIC
  {
    id: 'anthropic-flagship',
    provider: 'Anthropic',
    model: 'Claude Opus 5.5',
    tier: 'Flagship',
    inputPerMillion: 4,
    outputPerMillion: 20,
    currency: 'USD',
    source: 'https://platform.claude.com/docs/en/about-claude/pricing',
    verifiedDate: '2026-12-16',
  },
  {
    id: 'anthropic-mid',
    provider: 'Anthropic',
    model: 'Claude Sonnet 5.5',
    tier: 'Mid-range',
    inputPerMillion: 2,
    outputPerMillion: 10,
    currency: 'USD',
    source: 'https://platform.claude.com/docs/en/about-claude/pricing',
    verifiedDate: '2026-12-16',
  },
  {
    id: 'anthropic-small',
    provider: 'Anthropic',
    model: 'Claude Haiku 5.5',
    tier: 'Small',
    inputPerMillion: 0.1,
    outputPerMillion: 0.5,
    currency: 'USD',
    source: 'https://platform.claude.com/docs/en/about-claude/pricing',
    verifiedDate: '2026-12-16',
  },

  // GOOGLE GEMINI
  {
    id: 'gemini-flagship',
    provider: 'Google Gemini',
    model: 'Gemini 3.1 Pro Preview',
    tier: 'Flagship',
    inputPerMillion: 2,
    outputPerMillion: 12,
    currency: 'USD',
    source: 'https://ai.google.dev/gemini-api/docs/pricing',
    pricingNote: 'Standard rate for prompts up to 200K tokens.',
    verifiedDate: '2026-12-16',
  },
  {
    id: 'gemini-mid',
    provider: 'Google Gemini',
    model: 'Gemini 3.8 Flash',
    tier: 'Mid-range',
    inputPerMillion: 0.75,
    outputPerMillion: 3.75,
    currency: 'USD',
    source: 'https://ai.google.dev/gemini-api/docs/pricing',
    pricingNote: 'Introductory rate through 31 December 2026.',
    verifiedDate: '2026-12-16',
  },
  {
    id: 'gemini-small',
    provider: 'Google Gemini',
    model: 'Gemini 3.5 Flash-Lite',
    tier: 'Small',
    inputPerMillion: 0.3,
    outputPerMillion: 2.5,
    currency: 'USD',
    source: 'https://ai.google.dev/gemini-api/docs/pricing',
    verifiedDate: '2026-12-16',
  },

  // MISTRAL
  {
    id: 'mistral-flagship',
    provider: 'Mistral',
    model: 'Mistral Large 4',
    tier: 'Flagship',
    inputPerMillion: 0.7,
    outputPerMillion: 2.1,
    currency: 'USD',
    source: 'https://docs.mistral.ai/inference/pricing',
    verifiedDate: '2026-12-16',
  },
  {
    id: 'mistral-mid',
    provider: 'Mistral',
    model: 'Mistral Small 4',
    tier: 'Mid-range',
    inputPerMillion: 0.15,
    outputPerMillion: 0.6,
    currency: 'USD',
    source: 'https://docs.mistral.ai/inference/pricing',
    verifiedDate: '2026-12-16',
  },
  {
    id: 'mistral-small',
    provider: 'Mistral',
    model: 'Ministral 3 3B',
    tier: 'Small',
    inputPerMillion: 0.1,
    outputPerMillion: 0.1,
    currency: 'USD',
    source: 'https://docs.mistral.ai/inference/pricing',
    verifiedDate: '2026-12-16',
  },

  // DEEPSEEK
{
  id: 'deepseek-flagship',
  provider: 'DeepSeek',
  model: 'DeepSeek V4 Pro',
  tier: 'Flagship',
  inputPerMillion: 0.66,
  outputPerMillion: 1.98,
  currency: 'USD',
  source: 'https://api-docs.deepseek.com/quick_start/pricing/',
  pricingNote: 'Off-peak rates. Peak: $1.32 input and $3.96 output per million tokens.',
  verifiedDate: '2026-12-17',
},
{
  id: 'deepseek-small',
  provider: 'DeepSeek',
  model: 'DeepSeek V4.1 Flash',
  tier: 'Small',
  inputPerMillion: 0.15,
  outputPerMillion: 0.6,
  currency: 'USD',
  source: 'https://api-docs.deepseek.com/quick_start/pricing/',
  pricingNote: 'Off-peak rates. Peak: $0.30 input and $1.20 output per million tokens.',
  verifiedDate: '2026-12-17',
},

// TOGETHER AI — HOSTED OPEN-WEIGHT MODELS
{
  id: 'together-flagship',
  provider: 'Hosted Open-Weight',
  model: 'Muse Spark Open 816B A42B',
  tier: 'Flagship',
  inputPerMillion: 1.25,
  outputPerMillion: 4.25,
  currency: 'USD',
  source: 'https://www.together.ai/pricing',
  verifiedDate: '2026-12-17',
},
{
  id: 'together-mid',
  provider: 'Hosted Open-Weight',
  model: 'Qwen3.8 Flash',
  tier: 'Mid-range',
  inputPerMillion: 0.15,
  outputPerMillion: 0.47,
  currency: 'USD',
  source: 'https://www.together.ai/pricing',
  verifiedDate: '2026-12-17',
},
{
  id: 'together-small',
  provider: 'Hosted Open-Weight',
  model: 'Qwen3.5 9B',
  tier: 'Small',
  inputPerMillion: 0.17,
  outputPerMillion: 0.25,
  currency: 'USD',
  source: 'https://www.together.ai/pricing',
  verifiedDate: '2026-12-17',
},
]