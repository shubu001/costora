import { modelPricing } from '../data/modelPricing'
import {
  calculateModelCost,
  type WorkloadInput,
} from '../utils/costCalculator'

export interface OptimizationAssumptions {
  routingShare: number
  cacheHitRate: number
  batchEligibleRate: number
  batchDiscountRate: number
  committedEligibleRate: number
  committedDiscountRate: number
}

export interface OptimizationStep {
  name: string
  description: string
  monthlySavings: number
  remainingMonthlyCost: number
  assumption: string
}

export interface OptimizationResult {
  baselineMonthlyCost: number
  optimizedMonthlyCost: number
  monthlySavings: number
  annualSavings: number
  savingsPercentage: number
  recommendedModel: string | null
  steps: OptimizationStep[]
  assumptions: OptimizationAssumptions
}

export const DEFAULT_ASSUMPTIONS: OptimizationAssumptions = {
  routingShare: 0.30,
  cacheHitRate: 0.30,
  batchEligibleRate: 0.50,
  batchDiscountRate: 0.50,
  committedEligibleRate: 1,
  committedDiscountRate: 0.20,
}

function validateRate(name: string, value: number): void {
  if (!Number.isFinite(value) || value < 0 || value > 1) {
    throw new Error(`${name} must be between 0 and 1.`)
  }
}

function validateAssumptions(
  assumptions: OptimizationAssumptions,
): void {
  validateRate('Routing share', assumptions.routingShare)
  validateRate('Cache hit rate', assumptions.cacheHitRate)
  validateRate('Batch eligible rate', assumptions.batchEligibleRate)
  validateRate('Batch discount rate', assumptions.batchDiscountRate)
  validateRate(
    'Committed eligible rate',
    assumptions.committedEligibleRate,
  )
  validateRate(
    'Committed discount rate',
    assumptions.committedDiscountRate,
  )

  if (assumptions.committedDiscountRate !== 0.20) {
    throw new Error(
      'The assignment requires a 20% committed-capacity discount.',
    )
  }
}

function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 1_000_000) / 1_000_000
}

export function optimizeWorkload(
  workload: WorkloadInput,
  assumptions: OptimizationAssumptions = DEFAULT_ASSUMPTIONS,
): OptimizationResult {
  validateAssumptions(assumptions)

  const currentPricing = modelPricing.find(
    (item) =>
      item.provider.toLowerCase() === workload.provider.toLowerCase() &&
      item.model.toLowerCase() === workload.model.toLowerCase(),
  )

  if (!currentPricing) {
    throw new Error(
      `Pricing not found for ${workload.provider} - ${workload.model}.`,
    )
  }

  const baseline = calculateModelCost(workload, currentPricing)

  let remainingInputCost = baseline.inputCost
  let remainingOutputCost = baseline.outputCost

  const steps: OptimizationStep[] = []
  let recommendedModel: string | null = null

  // STEP 1: SMART ROUTING
  // Route only the configured share to a cheaper model
  // from the same provider.

  const alternatives = modelPricing
    .filter(
      (item) =>
        item.provider.toLowerCase() ===
          currentPricing.provider.toLowerCase() &&
        item.id !== currentPricing.id &&
        item.inputPerMillion <= currentPricing.inputPerMillion &&
        item.outputPerMillion <= currentPricing.outputPerMillion &&
        (item.inputPerMillion < currentPricing.inputPerMillion ||
          item.outputPerMillion < currentPricing.outputPerMillion),
    )
    .sort(
      (a, b) =>
        a.inputPerMillion + a.outputPerMillion -
        (b.inputPerMillion + b.outputPerMillion),
    )

  const routingModel = alternatives[0]

  if (routingModel && assumptions.routingShare > 0) {
    const alternativeCost = calculateModelCost(workload, routingModel)

    const share = assumptions.routingShare

    const routedInputCost =
      baseline.inputCost * (1 - share) +
      alternativeCost.inputCost * share

    const routedOutputCost =
      baseline.outputCost * (1 - share) +
      alternativeCost.outputCost * share

    const beforeRouting = remainingInputCost + remainingOutputCost

    remainingInputCost = routedInputCost
    remainingOutputCost = routedOutputCost

    const afterRouting = remainingInputCost + remainingOutputCost

    const saving = Math.max(0, beforeRouting - afterRouting)

    recommendedModel = routingModel.model

    steps.push({
      name: 'Smart Model Routing',
      description:
        'Routes a portion of requests to a lower-cost model from the same provider.',
      monthlySavings: roundMoney(saving),
      remainingMonthlyCost: roundMoney(afterRouting),
      assumption: `${(share * 100).toFixed(0)}% of requests are routed to ${routingModel.model}. Quality suitability must be tested separately.`,
    })
  } else {
    steps.push({
      name: 'Smart Model Routing',
      description: 'No eligible lower-cost model was found for this provider.',
      monthlySavings: 0,
      remainingMonthlyCost: roundMoney(
        remainingInputCost + remainingOutputCost,
      ),
      assumption: 'No routing savings assumed.',
    })
  }

  // STEP 2: CACHING
  // Assumes cache hits avoid the corresponding input-token cost.
  // This is an illustrative workload assumption, not a universal
  // provider cache price or guaranteed cache-hit rate.

  

  const cachingSavings =
    remainingInputCost * assumptions.cacheHitRate

  remainingInputCost -= cachingSavings

  const afterCaching = remainingInputCost + remainingOutputCost

  steps.push({
    name: 'Prompt Caching',
    description:
      'Reduces repeated input processing when requests can reuse cached prompts.',
    monthlySavings: roundMoney(cachingSavings),
    remainingMonthlyCost: roundMoney(afterCaching),
    assumption:
      `${(assumptions.cacheHitRate * 100).toFixed(0)}% effective input cache-hit rate. Cache storage, reads and provider-specific cache pricing are not separately modeled.`,
  })

  // STEP 3: BATCH PROCESSING
  // Discount applies only to the eligible share of the remaining
  // workload, after routing and caching.

  const beforeBatch = remainingInputCost + remainingOutputCost

  const batchSavings =
    beforeBatch *
    assumptions.batchEligibleRate *
    assumptions.batchDiscountRate

  const afterBatch = beforeBatch - batchSavings

  remainingInputCost *=
    afterBatch / (beforeBatch || 1)

  remainingOutputCost *=
    afterBatch / (beforeBatch || 1)

  steps.push({
    name: 'Batch Processing',
    description:
      'Applies a discount to the eligible portion of asynchronous batch requests.',
    monthlySavings: roundMoney(batchSavings),
    remainingMonthlyCost: roundMoney(afterBatch),
    assumption:
      `${(assumptions.batchEligibleRate * 100).toFixed(0)}% eligible workload and ${(assumptions.batchDiscountRate * 100).toFixed(0)}% illustrative discount. Actual provider batch terms vary.`,
  })

  // STEP 4: COMMITTED CAPACITY
  // Required assignment discount: exactly 20%.
  // Applies to the eligible share of the remaining spend.

  const beforeCommitment = remainingInputCost + remainingOutputCost

  const commitmentSavings =
    beforeCommitment *
    assumptions.committedEligibleRate *
    0.20

  const afterCommitment = beforeCommitment - commitmentSavings

  steps.push({
    name: 'Committed Capacity',
    description:
      'Applies the assignment-required 20% discount to eligible remaining spend.',
    monthlySavings: roundMoney(commitmentSavings),
    remainingMonthlyCost: roundMoney(afterCommitment),
    assumption:
      `${(assumptions.committedEligibleRate * 100).toFixed(0)}% of remaining spend is assumed eligible for a 20% commitment discount. Actual eligibility depends on provider terms.`,
  })

  // FINAL RESULT
  // Every optimization is applied to the remaining cost from
  // the previous step, preventing repeated discounting of the
  // same original spend.

  const optimizedMonthlyCost = Math.max(0, afterCommitment)
  const monthlySavings = Math.max(
    0,
    baseline.monthlyCost - optimizedMonthlyCost,
  )

  return {
    baselineMonthlyCost: roundMoney(baseline.monthlyCost),
    optimizedMonthlyCost: roundMoney(optimizedMonthlyCost),
    monthlySavings: roundMoney(monthlySavings),
    annualSavings: roundMoney(monthlySavings * 12),
    savingsPercentage:
      baseline.monthlyCost > 0
        ? roundMoney((monthlySavings / baseline.monthlyCost) * 100)
        : 0,
    recommendedModel,
    steps,
    assumptions,
  }
}