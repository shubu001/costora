import { useState } from 'react'
import {
  modelPricing,
  type ModelPricing,
} from '../data/modelPricing'
import type { WorkloadInput } from '../utils/costCalculator'

interface WorkloadIntakeProps {
  onApply: (workload: WorkloadInput) => void
}

function parseNumber(value: string): number {
  const cleaned = value.replace(/,/g, '').trim().toLowerCase()
  const multiplier = cleaned.endsWith('k')
    ? 1000
    : cleaned.endsWith('m')
      ? 1000000
      : 1

  return Number.parseFloat(cleaned) * multiplier
}

function extractValue(
  text: string,
  patterns: RegExp[],
): number | null {
  for (const pattern of patterns) {
    const match = text.match(pattern)

    if (match?.[1]) {
      const value = parseNumber(match[1])
      if (Number.isFinite(value)) return value
    }
  }

  return null
}

export default function WorkloadIntake({
  onApply,
}: WorkloadIntakeProps) {
  const [description, setDescription] = useState('')
  const [provider, setProvider] = useState('')
  const [model, setModel] = useState('')
  const [requests, setRequests] = useState('')
  const [inputTokens, setInputTokens] = useState('')
  const [outputTokens, setOutputTokens] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [reviewReady, setReviewReady] = useState(false)

  const providers = Array.from(
    new Set(modelPricing.map((item) => item.provider)),
  )

  const availableModels = modelPricing.filter(
    (item) => item.provider === provider,
  )

  function handleExtract() {
    setError('')
    setMessage('')
    setReviewReady(false)

    if (!description.trim()) {
      setError('Please describe your AI workload first.')
      return
    }

    const text = description.toLowerCase()

    const matchedProvider = providers.find((item) => {
      const name = item.toLowerCase()

      if (name === 'google gemini') {
        return text.includes('google') || text.includes('gemini')
      }

      if (name === 'hosted open-weight') {
        return (
          text.includes('hosted open-weight') ||
          text.includes('open weight')
        )
      }

      return text.includes(name)
    })

    const matchedModel = modelPricing.find((item) =>
      text.includes(item.model.toLowerCase()),
    )

    const extractedRequests = extractValue(text, [
      /([\d,.]+k?)\s*(?:monthly\s*)?(?:api\s*)?(?:requests|calls)/i,
      /(?:requests|calls)\s*(?:per month|monthly)?\s*[:=]?\s*([\d,.]+k?)/i,
    ])

    const extractedInput = extractValue(text, [
      /([\d,.]+k?)\s*input\s*tokens?/i,
      /input\s*tokens?\s*[:=]?\s*([\d,.]+k?)/i,
    ])

    const extractedOutput = extractValue(text, [
      /([\d,.]+k?)\s*output\s*tokens?/i,
      /output\s*tokens?\s*[:=]?\s*([\d,.]+k?)/i,
    ])

    if (!matchedProvider && !matchedModel) {
      setError(
        'Could not identify the provider or model. Mention a provider such as OpenAI or Anthropic.',
      )
      return
    }

    const selectedProvider =
      matchedModel?.provider ?? matchedProvider ?? ''

    const selectedModel =
      matchedModel?.model ??
      modelPricing.find(
        (item) => item.provider === selectedProvider,
      )?.model ??
      ''

    setProvider(selectedProvider)
    setModel(selectedModel)
    setRequests(extractedRequests?.toString() ?? '')
    setInputTokens(extractedInput?.toString() ?? '')
    setOutputTokens(extractedOutput?.toString() ?? '')

    setReviewReady(true)

    const missing: string[] = []

    if (extractedRequests === null) missing.push('monthly requests')
    if (extractedInput === null) missing.push('input tokens')
    if (extractedOutput === null) missing.push('output tokens')

    if (missing.length > 0) {
      setMessage(
        `Provider and model detected. Please review and enter: ${missing.join(', ')}.`,
      )
    } else {
      setMessage('Workload details extracted. Review the values below.')
    }
  }

  function handleProviderChange(value: string) {
    setProvider(value)

    const firstModel = modelPricing.find(
      (item) => item.provider === value,
    )

    setModel(firstModel?.model ?? '')
  }

  function handleApply() {
    setError('')

    const requestCount = Number(requests)
    const inputCount = Number(inputTokens)
    const outputCount = Number(outputTokens)

    if (!provider || !model) {
      setError('Please select a provider and model.')
      return
    }

    if (
      !Number.isInteger(requestCount) ||
      !Number.isInteger(inputCount) ||
      !Number.isInteger(outputCount) ||
      requestCount <= 0 ||
      inputCount < 0 ||
      outputCount < 0
    ) {
      setError(
        'Enter valid whole numbers. Requests must be greater than zero and tokens cannot be negative.',
      )
      return
    }

    onApply({
      provider,
      model,
      monthlyRequests: requestCount,
      inputTokensPerRequest: inputCount,
      outputTokensPerRequest: outputCount,
    })

    setMessage('Workload applied to the Costora analyzer successfully.')
  }

  return (
    <section
      style={{
        margin: '30px 0',
        padding: '24px',
        borderRadius: '18px',
        border: '1px solid rgba(255,255,255,0.13)',
        background: 'rgba(255,255,255,0.035)',
        color: 'inherit',
      }}
    >
      <span
        style={{
          color: '#a78bfa',
          fontSize: '11px',
          fontWeight: 700,
          letterSpacing: '2px',
        }}
      >
        NATURAL LANGUAGE INTAKE
      </span>

      <h3 style={{ fontSize: '22px', margin: '10px 0' }}>
        Describe your AI workload.
      </h3>

      <p style={{ opacity: 0.7, fontSize: '13px', lineHeight: 1.6 }}>
        Enter your usage details in plain English. Costora will identify
        the available information for you to review.
      </p>

      <textarea
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        placeholder="Example: I use OpenAI GPT-6.3 Astra with 100,000 monthly API requests, 1,000 input tokens and 500 output tokens per request."
        rows={5}
        style={{
          width: '100%',
          boxSizing: 'border-box',
          padding: '15px',
          marginTop: '12px',
          borderRadius: '10px',
          border: '1px solid rgba(255,255,255,0.15)',
          background: 'rgba(255,255,255,0.06)',
          color: 'inherit',
          font: 'inherit',
          resize: 'vertical',
        }}
      />

      <button
        type="button"
        className="primary-button"
        onClick={handleExtract}
        style={{ marginTop: '14px' }}
      >
        Extract Workload Details ↗
      </button>

      {error && (
        <p style={{ color: '#ff8585', fontSize: '13px' }}>
          {error}
        </p>
      )}

      {message && (
        <p style={{ color: '#55d6a5', fontSize: '13px' }}>
          {message}
        </p>
      )}

      {reviewReady && (
        <div style={{ marginTop: '24px' }}>
          <h4>Review extracted details</h4>

          <p style={{ opacity: 0.65, fontSize: '12px' }}>
            Check and correct these values before applying them.
          </p>

          <div className="form-group">
            <label>AI Provider</label>
            <select
              value={provider}
              onChange={(event) =>
                handleProviderChange(event.target.value)
              }
            >
              {providers.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>AI Model</label>
            <select
              value={model}
              onChange={(event) => setModel(event.target.value)}
            >
              {availableModels.map((item: ModelPricing) => (
                <option key={item.id} value={item.model}>
                  {item.model} — {item.tier}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Monthly API Requests</label>
            <input
              type="number"
              min="1"
              step="1"
              value={requests}
              onChange={(event) => setRequests(event.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Average Input Tokens / Request</label>
            <input
              type="number"
              min="0"
              step="1"
              value={inputTokens}
              onChange={(event) => setInputTokens(event.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Average Output Tokens / Request</label>
            <input
              type="number"
              min="0"
              step="1"
              value={outputTokens}
              onChange={(event) => setOutputTokens(event.target.value)}
            />
          </div>

          <button
            type="button"
            className="primary-button"
            onClick={handleApply}
            style={{ marginTop: '12px' }}
          >
            Apply to Cost Analyzer ↗
          </button>
        </div>
      )}
    </section>
  )
}