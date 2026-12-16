import { useState } from 'react'
import {
  modelPricing,
  type ModelPricing,
} from '../data/modelPricing'
import type { WorkloadInput } from '../utils/costCalculator'

interface WorkloadIntakeProps {
  onApply: (workload: WorkloadInput) => void
}

interface ExtractedWorkload {
  provider: string
  model: string
  monthlyRequests: number | null
  inputTokens: number | null
  outputTokens: number | null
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
  const [loading, setLoading] = useState(false)

  const providers = Array.from(
    new Set(modelPricing.map((item) => item.provider)),
  )

  const availableModels = modelPricing.filter(
    (item) => item.provider === provider,
  )

  async function handleExtract() {
    setError('')
    setMessage('')
    setReviewReady(false)

    if (!description.trim()) {
      setError('Please describe your AI workload first.')
      return
    }

    if (description.trim().length < 5 || description.length > 3000) {
      setError('Description must be between 5 and 3000 characters.')
      return
    }

    setLoading(true)

    try {
      const response = await fetch('/api/parse-workload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          description: description.trim(),
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(
          result.error || 'AI extraction failed. Please enter details manually.',
        )
      }

      const extracted = result as ExtractedWorkload

      const matchedModel = modelPricing.find(
        (item) =>
          item.model.toLowerCase() ===
          String(extracted.model).trim().toLowerCase(),
      )

      const matchedProvider = providers.find(
        (item) =>
          item.toLowerCase() ===
          String(extracted.provider).trim().toLowerCase(),
      )

      const selectedProvider =
        matchedModel?.provider ?? matchedProvider ?? ''

      if (!selectedProvider) {
        setError(
          'AI could not identify a supported provider. Please use manual entry below.',
        )
        setProvider(providers[0] ?? '')
        setModel(
          modelPricing.find(
            (item) => item.provider === providers[0],
          )?.model ?? '',
        )
        setRequests('')
        setInputTokens('')
        setOutputTokens('')
        setReviewReady(true)
        return
      }

      const selectedModel =
        matchedModel?.provider === selectedProvider
          ? matchedModel.model
          : modelPricing.find(
              (item) => item.provider === selectedProvider,
            )?.model ?? ''

      setProvider(selectedProvider)
      setModel(selectedModel)
      setRequests(
        extracted.monthlyRequests?.toString() ?? '',
      )
      setInputTokens(
        extracted.inputTokens?.toString() ?? '',
      )
      setOutputTokens(
        extracted.outputTokens?.toString() ?? '',
      )

      setReviewReady(true)

      const missing: string[] = []

      if (extracted.monthlyRequests === null) {
        missing.push('monthly requests')
      }

      if (extracted.inputTokens === null) {
        missing.push('input tokens per request')
      }

      if (extracted.outputTokens === null) {
        missing.push('output tokens per request')
      }

      if (!matchedModel) {
        missing.push('model selection')
      }

      setMessage(
        missing.length > 0
          ? `AI extraction completed. Please review or enter: ${missing.join(', ')}.`
          : 'Gemini AI extracted your workload. Review the values before applying.',
      )
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'AI extraction failed. Please enter details manually.',
      )

      // Keep manual entry available even if the AI service fails.
      const fallbackProvider = provider || providers[0] || ''

      setProvider(fallbackProvider)

      setModel(
        model ||
          modelPricing.find(
            (item) => item.provider === fallbackProvider,
          )?.model ||
          '',
      )

      setReviewReady(true)
      setMessage(
        'You can manually enter or edit all workload details below.',
      )
    } finally {
      setLoading(false)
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
      !availableModels.some((item) => item.model === model)
    ) {
      setError('Please select a valid model for the chosen provider.')
      return
    }

    if (
      !Number.isSafeInteger(requestCount) ||
      !Number.isSafeInteger(inputCount) ||
      !Number.isSafeInteger(outputCount) ||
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
        AI-POWERED NATURAL LANGUAGE INTAKE
      </span>

      <h3 style={{ fontSize: '22px', margin: '10px 0' }}>
        Describe your AI workload.
      </h3>

      <p style={{ opacity: 0.7, fontSize: '13px', lineHeight: 1.6 }}>
        Describe your AI usage in plain English. Gemini will extract
        the workload details for you to review.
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
        disabled={loading}
        style={{ marginTop: '14px', opacity: loading ? 0.6 : 1 }}
      >
        {loading ? 'Gemini is analyzing...' : 'Extract with Gemini AI ↗️'}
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
            Apply to Cost Analyzer ↗️
          </button>
        </div>
      )}
    </section>
  )
}