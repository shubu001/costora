import { describe, it, expect } from 'vitest'
import {
  calculateModelCost,
  analyzeWorkload,
  formatUSD,
  type WorkloadInput,
} from './costCalculator'
import { modelPricing } from '../data/modelPricing'

const workload: WorkloadInput = {
  provider: 'Mistral',
  model: 'Mistral Large 4',
  monthlyRequests: 1000,
  inputTokensPerRequest: 1000,
  outputTokensPerRequest: 500,
}

describe('Costora Cost Calculator', () => {
  it('calculates total monthly input and output tokens', () => {
    const pricing = modelPricing.find(
      (item) => item.id === 'mistral-flagship',
    )!

    const result = calculateModelCost(workload, pricing)

    expect(result.inputTokens).toBe(1_000_000)
    expect(result.outputTokens).toBe(500_000)
  })

  it('calculates monthly and annual model costs correctly', () => {
    const pricing = modelPricing.find(
      (item) => item.id === 'mistral-flagship',
    )!

    const result = calculateModelCost(workload, pricing)

    expect(result.inputCost).toBeCloseTo(0.7)
    expect(result.outputCost).toBeCloseTo(1.05)
    expect(result.monthlyCost).toBeCloseTo(1.75)
    expect(result.annualCost).toBeCloseTo(21)
  })

  it('rejects a workload with a missing provider', () => {
    expect(() =>
      calculateModelCost(
        { ...workload, provider: '' },
        modelPricing[0],
      ),
    ).toThrow('Provider and model are required.')
  })

  it('rejects zero monthly requests', () => {
    expect(() =>
      calculateModelCost(
        { ...workload, monthlyRequests: 0 },
        modelPricing[0],
      ),
    ).toThrow('Monthly requests must be greater than zero.')
  })

  it('rejects negative token values', () => {
    expect(() =>
      calculateModelCost(
        { ...workload, inputTokensPerRequest: -100 },
        modelPricing[0],
      ),
    ).toThrow('Token values cannot be negative.')
  })

  it('rejects fractional usage values', () => {
    expect(() =>
      calculateModelCost(
        { ...workload, monthlyRequests: 100.5 },
        modelPricing[0],
      ),
    ).toThrow('Usage values must be whole numbers.')
  })

  it('returns cheaper alternatives from the same provider', () => {
    const result = analyzeWorkload(workload)

    expect(result.current.provider).toBe('Mistral')
    expect(result.alternatives.length).toBeGreaterThan(0)

    result.alternatives.forEach((alternative) => {
      expect(alternative.provider).toBe('Mistral')
      expect(alternative.monthlyCost).toBeLessThan(
        result.current.monthlyCost,
      )
    })
  })

  it('formats amounts as USD with four decimal places', () => {
    expect(formatUSD(12.5)).toBe('$12.5000')
  })
})