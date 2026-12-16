import { modelPricing, type ModelPricing } from '../data/modelPricing'

export interface WorkloadInput {
  provider: string
  model: string
  monthlyRequests: number
  inputTokensPerRequest: number
  outputTokensPerRequest: number
}

export interface CostBreakdown {
  model: string
  provider: string
  tier: ModelPricing['tier']
  inputTokens: number
  outputTokens: number
  inputCost: number
  outputCost: number
  monthlyCost: number
  annualCost: number
}

export interface ModelComparison {
  model: string
  provider: string
  tier: ModelPricing['tier']
  monthlyCost: number
  annualCost: number
  monthlySavings: number
  savingsPercentage: number
}

export interface WorkloadAnalysis {
  current: CostBreakdown
  alternatives: ModelComparison[]
  currency: 'USD'
}

const TIER_ORDER: Record<ModelPricing['tier'], number> = {
  Flagship: 3,
  'Mid-range': 2,
  Small: 1,
}

function validateWorkload(workload: WorkloadInput): void {
  const values = [
    workload.monthlyRequests,
    workload.inputTokensPerRequest,
    workload.outputTokensPerRequest,
  ]

  if (!workload.provider.trim() || !workload.model.trim()) {
    throw new Error('Provider and model are required.')
  }

  if (!values.every(Number.isFinite)) {
    throw new Error('Usage values must be valid numbers.')
  }

  if (workload.monthlyRequests <= 0) {
    throw new Error('Monthly requests must be greater than zero.')
  }

  if (
    workload.inputTokensPerRequest < 0 ||
    workload.outputTokensPerRequest < 0
  ) {
    throw new Error('Token values cannot be negative.')
  }

  if (
    !Number.isInteger(workload.monthlyRequests) ||
    !Number.isInteger(workload.inputTokensPerRequest) ||
    !Number.isInteger(workload.outputTokensPerRequest)
  ) {
    throw new Error('Usage values must be whole numbers.')
  }
}

function findPricing(
  provider: string,
  model: string,
): ModelPricing {
  const pricing = modelPricing.find(
    (item) =>
      item.provider.toLowerCase() === provider.toLowerCase() &&
      item.model.toLowerCase() === model.toLowerCase(),
  )

  if (!pricing) {
    throw new Error(
      `Pricing is unavailable for ${provider} - ${model}.`,
    )
  }

  if (
    !Number.isFinite(pricing.inputPerMillion) ||
    !Number.isFinite(pricing.outputPerMillion) ||
    pricing.inputPerMillion < 0 ||
    pricing.outputPerMillion < 0
  ) {
    throw new Error('Invalid model pricing configuration.')
  }

  return pricing
}

export function calculateModelCost(
  workload: WorkloadInput,
  pricing: ModelPricing,
): CostBreakdown {
  validateWorkload(workload)

  const inputTokens =
    workload.monthlyRequests * workload.inputTokensPerRequest

  const outputTokens =
    workload.monthlyRequests * workload.outputTokensPerRequest

  const inputCost =
    (inputTokens / 1_000_000) * pricing.inputPerMillion

  const outputCost =
    (outputTokens / 1_000_000) * pricing.outputPerMillion

  const monthlyCost = inputCost + outputCost

  return {
    model: pricing.model,
    provider: pricing.provider,
    tier: pricing.tier,
    inputTokens,
    outputTokens,
    inputCost,
    outputCost,
    monthlyCost,
    annualCost: monthlyCost * 12,
  }
}

export function analyzeWorkload(
  workload: WorkloadInput,
): WorkloadAnalysis {
  validateWorkload(workload)

  const currentPricing = findPricing(
    workload.provider,
    workload.model,
  )

  const current = calculateModelCost(
    workload,
    currentPricing,
  )

  const alternatives = modelPricing
    .filter(
      (item) =>
        item.provider.toLowerCase() ===
          currentPricing.provider.toLowerCase() &&
        item.id !== currentPricing.id &&
        TIER_ORDER[item.tier] < TIER_ORDER[currentPricing.tier],
    )
    .map((item): ModelComparison => {
      const result = calculateModelCost(workload, item)

      const monthlySavings =
        current.monthlyCost - result.monthlyCost

      return {
        model: item.model,
        provider: item.provider,
        tier: item.tier,
        monthlyCost: result.monthlyCost,
        annualCost: result.annualCost,
        monthlySavings: Math.max(0, monthlySavings),
        savingsPercentage:
          current.monthlyCost > 0
            ? Math.max(
                0,
                (monthlySavings / current.monthlyCost) * 100,
              )
            : 0,
      }
    })
    .sort((a, b) => a.monthlyCost - b.monthlyCost)

  return {
    current,
    alternatives,
    currency: 'USD',
  }
}

export function formatUSD(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 4,
    maximumFractionDigits: 4,
  }).format(amount)
}