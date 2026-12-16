import { useState, type FormEvent } from 'react'
import './App.css'

import PublicReport from './components/PublicReport'

import { createShareableReport } from './lib/reportService'

import CostComparisonChart from './components/CostComparisonChart'
import WorkloadIntake from './components/WorkloadIntake'
import LeadCapture from './components/LeadCapture'

import { modelPricing } from './data/modelPricing'

import {
  analyzeWorkload,
  formatUSD,
  type WorkloadAnalysis,
  type WorkloadInput,
} from './utils/costCalculator'

import {
  optimizeWorkload,
  type OptimizationResult,
} from './optimization/optimizationEngine'

const providers = [
  'OpenAI',
  'Anthropic',
  'Google Gemini',
  'Mistral',
  'DeepSeek',
  'Hosted Open-Weight',
]

function App() {
  
  const [provider, setProvider] = useState('OpenAI')
  const [model, setModel] = useState('GPT-6.3 Astra')

  const [requests, setRequests] = useState('100000')
  const [inputTokens, setInputTokens] = useState('1000')
  const [outputTokens, setOutputTokens] = useState('500')

  const [analysis, setAnalysis] =
    useState<WorkloadAnalysis | null>(null)

  const [optimization, setOptimization] =
    useState<OptimizationResult | null>(null)

  const [error, setError] = useState('')

const [shareUrl, setShareUrl] = useState('')
const [shareLoading, setShareLoading] = useState(false)
const [shareError, setShareError] = useState('')

  const availableModels = modelPricing.filter(
    (item) => item.provider === provider,
  )

  function handleProviderChange(value: string) {
    setProvider(value)

    const firstModel = modelPricing.find(
      (item) => item.provider === value,
    )

    setModel(firstModel?.model ?? '')
    setAnalysis(null)
    setOptimization(null)
    setError('')
  }

  function handleAnalyze(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    setAnalysis(null)
    setOptimization(null)
    setError('')

    try {
      const workload: WorkloadInput = {
        provider,
        model,
        monthlyRequests: Number(requests),
        inputTokensPerRequest: Number(inputTokens),
        outputTokensPerRequest: Number(outputTokens),
      }

      const analysisResult = analyzeWorkload(workload)
      const optimizationResult = optimizeWorkload(workload)

      setAnalysis(analysisResult)
      setOptimization(optimizationResult)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again.',
      )
    }
  }
async function handleShareReport() {
    if (!analysis || !optimization) return

    setShareLoading(true)
    setShareError('')
    setShareUrl('')

    try {
      const url = await createShareableReport({
        provider,
        model,
        monthlyRequests: Number(requests),
        monthlyCost: analysis.current.monthlyCost,
        annualCost: analysis.current.annualCost,
        optimizedMonthlyCost: optimization.optimizedMonthlyCost,
        monthlySavings: optimization.monthlySavings,
        annualSavings: optimization.annualSavings,
        savingsPercentage: optimization.savingsPercentage,
      })

      setShareUrl(url)
      await navigator.clipboard.writeText(url)
    } catch (err) {
      setShareError(
        err instanceof Error
          ? err.message
          : 'Could not create share link. Please try again.',
      )
    } finally {
      setShareLoading(false)
    }
  }
  const reportMatch = window.location.pathname.match(
  /^\/report\/([^/]+)$/,
)

if (reportMatch) {
  return (
    <PublicReport
      reportId={decodeURIComponent(reportMatch[1])}
    />
  )
}
  return (
    <div className="app">
      <header className="navbar">
        <a href="#" className="logo">
          Costora<span>.</span>
        </a>

        <nav>
          <a href="#features">Features</a>
          <a href="#analyzer">Analyzer</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#analyzer">
          <button className="nav-button">Get Started ↗️</button>
        </a>
      </header>

      <main>
        <section className="hero">
          <div className="hero-tag">
            ✦ AI COST INTELLIGENCE PLATFORM
          </div>

          <h1>
            Smarter AI.
            <br />
            <span>Lower Costs.</span>
            <br />
            Better Decisions.
          </h1>

          <p>
            Optimize your LLM spending with intelligent cost analysis.
            Compare models, discover savings and make smarter AI decisions.
          </p>

          <div className="hero-actions">
            <a href="#analyzer">
              <button className="primary-button">
                Analyze Your Workload ↗️
              </button>
            </a>

            <a href="#features">
              <button className="secondary-button">
                Explore Features
              </button>
            </a>
          </div>

          <div className="trust-line">
            ✦ Free to use &nbsp; ✦ No credit card required
          </div>
        </section>

        <section className="features" id="features">
          <div className="section-heading">
            <span>WHAT COSTORA DOES</span>
            <h2>Take control of your AI costs.</h2>
          </div>

          <div className="feature-grid">
            <article className="feature-card">
              <div className="feature-icon">⌁</div>
              <h3>Cost Analysis</h3>
              <p>
                Understand your current LLM spending and usage.
              </p>
            </article>

            <article className="feature-card">
              <div className="feature-icon">↗️</div>
              <h3>Smart Optimization</h3>
              <p>
                Discover opportunities to reduce your AI expenses.
              </p>
            </article>

            <article className="feature-card">
              <div className="feature-icon">◈</div>
              <h3>Model Comparison</h3>
              <p>
                Compare AI models and find the right option for your workload.
              </p>
            </article>
          </div>
        </section>

        <section className="analyzer" id="analyzer">
          <div className="section-heading">
            <span>START OPTIMIZING</span>
            <h2>Analyze your AI workload.</h2>
            <p>
              Enter your monthly usage details to calculate your costs.
            </p>
          </div>

          <WorkloadIntake
            onApply={(workload) => {
              setProvider(workload.provider)
              setModel(workload.model)
              setRequests(String(workload.monthlyRequests))
              setInputTokens(String(workload.inputTokensPerRequest))
              setOutputTokens(String(workload.outputTokensPerRequest))
              setAnalysis(null)
              setOptimization(null)
              setError('')
            }}
          />

          <form className="analyzer-form" onSubmit={handleAnalyze}>
            <div className="form-group">
              <label htmlFor="provider">AI Provider</label>

              <select
                id="provider"
                value={provider}
                onChange={(e) => handleProviderChange(e.target.value)}
              >
                {providers.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="model">AI Model</label>

              <select
                id="model"
                value={model}
                onChange={(e) => {
                  setModel(e.target.value)
                  setAnalysis(null)
                  setOptimization(null)
                  setError('')
                }}
                disabled={availableModels.length === 0}
                required
              >
                {availableModels.map((item) => (
                  <option key={item.id} value={item.model}>
                    {item.model} — {item.tier}
                  </option>
                ))}
              </select>
            </div>

            {availableModels.length === 0 && (
              <p className="pricing-notice">
                Hosted open-weight pricing depends on the hosting provider.
                Custom pricing will be supported in a later stage.
              </p>
            )}

            <div className="form-group">
              <label htmlFor="requests">Monthly API Requests</label>

              <input
                id="requests"
                type="number"
                min="1"
                step="1"
                value={requests}
                onChange={(e) => setRequests(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="inputTokens">
                Average Input Tokens / Request
              </label>

              <input
                id="inputTokens"
                type="number"
                min="0"
                step="1"
                value={inputTokens}
                onChange={(e) => setInputTokens(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="outputTokens">
                Average Output Tokens / Request
              </label>

              <input
                id="outputTokens"
                type="number"
                min="0"
                step="1"
                value={outputTokens}
                onChange={(e) => setOutputTokens(e.target.value)}
                required
              />
            </div>

            <button
              className="primary-button analyze-button"
              type="submit"
              disabled={availableModels.length === 0}
            >
              Calculate My AI Costs ↗️
            </button>
          </form>

          {error && (
            <div className="analysis-result">
              <h3>Unable to calculate</h3>
              <p>{error}</p>
            </div>
          )}

          {analysis && (
            <div className="analysis-result">
              <div className="result-heading">
                <span>✓</span>
                <h3>Cost Analysis Complete</h3>
              </div>

              <p>
                Provider: <strong>{analysis.current.provider}</strong>
              </p>

              <p>
                Model: <strong>{analysis.current.model}</strong>
              </p>

              <div className="result-grid">
                <div>
                  <span>Monthly Input Cost</span>
                  <strong>{formatUSD(analysis.current.inputCost)}</strong>
                </div>

                <div>
                  <span>Monthly Output Cost</span>
                  <strong>{formatUSD(analysis.current.outputCost)}</strong>
                </div>

                <div>
                  <span>Total Monthly Cost</span>
                  <strong>{formatUSD(analysis.current.monthlyCost)}</strong>
                </div>

                <div>
                  <span>Projected Annual Cost</span>
                  <strong>{formatUSD(analysis.current.annualCost)}</strong>
                </div>
              </div>

              <CostComparisonChart analysis={analysis} />

              <p>
                Monthly input tokens:{' '}
                <strong>
                  {analysis.current.inputTokens.toLocaleString()}
                </strong>
              </p>

              <p>
                Monthly output tokens:{' '}
                <strong>
                  {analysis.current.outputTokens.toLocaleString()}
                </strong>
              </p>

              {analysis.alternatives.length > 0 && (
                <div className="alternatives">
                  <h3>Lower-cost model alternatives</h3>

                  <p className="result-note">
                    Same provider and workload, compared using the
                    configured model pricing.
                  </p>

                  {analysis.alternatives.slice(0, 3).map((item) => (
                    <div className="alternative-row" key={item.model}>
                      <div>
                        <strong>{item.model}</strong>
                        <span>{item.tier}</span>
                      </div>

                      <div>
                        <strong>
                          {formatUSD(item.monthlyCost)} / month
                        </strong>
                        <span>
                          Save {formatUSD(item.monthlySavings)} (
                          {item.savingsPercentage.toFixed(1)}%)
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {optimization && (
                <section className="optimization-results">
                  <div className="section-heading">
                    <span>YOUR OPTIMIZATION REPORT</span>
                    <h2>Make every token count.</h2>
                  </div>

                  <div className="result-grid">
                    <div>
                      <span>Current Monthly Spend</span>
                      <strong>
                        {formatUSD(optimization.baselineMonthlyCost)}
                      </strong>
                    </div>

                    <div>
                      <span>Optimized Monthly Spend</span>
                      <strong>
                        {formatUSD(optimization.optimizedMonthlyCost)}
                      </strong>
                    </div>

                    <div>
                      <span>Estimated Monthly Savings</span>
                      <strong>
                        {formatUSD(optimization.monthlySavings)}
                      </strong>
                    </div>

                    <div>
                      <span>Estimated Annual Savings</span>
                      <strong>
                        {formatUSD(optimization.annualSavings)}
                      </strong>
                    </div>
                  </div>

                  <div className="savings-highlight">
                    <span>Estimated total cost reduction</span>
                    <strong>
                      {optimization.savingsPercentage.toFixed(1)}%
                    </strong>
                  </div>
<div className="share-report-section">
  <button
    type="button"
    className="primary-button"
    onClick={handleShareReport}
    disabled={shareLoading}
  >
    {shareLoading ? 'Creating Link...' : '🔗 Share Report'}
  </button>

  {shareUrl && (
    <p className="share-success">
      ✓ Share link copied! 
      <a href={shareUrl} target="_blank" rel="noreferrer">
        Open Report
      </a>
    </p>
  )}

  {shareError && (
    <p className="share-error">{shareError}</p>
  )}
</div>
                  <h3>Optimization breakdown</h3>

                  <div className="alternatives">
                    {optimization.steps.map((step) => (
                      <div className="alternative-row" key={step.name}>
                        <div>
                          <strong>{step.name}</strong>
                          <span>{step.description}</span>
                        </div>

                        <div>
                          <strong>
                            Save {formatUSD(step.monthlySavings)}
                          </strong>
                          <span>
                            Remaining: {formatUSD(step.remainingMonthlyCost)}
                          </span>
                        </div>

                        <p className="result-note">
                          Assumption: {step.assumption}
                        </p>
                      </div>
                    ))}
                  </div>

                  {optimization.recommendedModel && (
                    <p>
                      Suggested lower-cost routing model:{' '}
                      <strong>{optimization.recommendedModel}</strong>
                    </p>
                  )}

                  <p className="result-note">
                    These are scenario estimates, not guaranteed savings.
                    Actual results depend on model quality, cache behavior,
                    batch eligibility and provider contract terms.
                    Validate model quality and published pricing before
                    making production changes.
                  </p>
                </section>
              )}

              <p className="result-note">
                Estimates use the configured input and output token rates.
                Actual bills may vary due to provider pricing, caching,
                batch processing, context length and other usage charges.
              </p>
            </div>
          )}
        </section>

        <LeadCapture />
      </main>

      <footer>
        <div className="logo">
          Costora<span>.</span>
        </div>

        <p>Smarter AI. Lower Costs. Better Decisions.</p>

        <p>©️ 2026 Costora. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App