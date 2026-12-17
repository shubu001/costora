import { useEffect, useState } from 'react'
import { getSharedReport } from '../lib/reportService'
import { formatUSD } from '../utils/costCalculator'
import './PublicReport.css'

interface PublicReportProps {
  reportId: string
}

interface ReportData {
  provider: string
  model: string
  monthlyRequests: number
  monthlyCost: number
  annualCost: number
  optimizedMonthlyCost: number
  monthlySavings: number
  annualSavings: number
  savingsPercentage: number
}

export default function PublicReport({ reportId }: PublicReportProps) {
  const [report, setReport] = useState<ReportData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadReport() {
      try {
        const result = await getSharedReport(reportId)
        setReport(result.report as ReportData)
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Unable to load report.',
        )
      } finally {
        setLoading(false)
      }
    }

    loadReport()
  }, [reportId])

  if (loading) {
    return (
      <main className="public-report-page">
        <div className="public-report-state">
          <img src="/costora-logo.webp" alt="Costora" />
          <div className="report-loader" />
          <p>Preparing your optimization report...</p>
        </div>
      </main>
    )
  }

  if (error || !report) {
    return (
      <main className="public-report-page">
        <div className="public-report-state report-error">
          <img src="/costora-logo.webp" alt="Costora" />
          <h1>Report unavailable</h1>
          <p>{error || 'This report could not be found.'}</p>
          <a href="/" className="report-primary-button">
            Return to Costora ↗
          </a>
        </div>
      </main>
    )
  }

  return (
    <main className="public-report-page">
      <div className="public-report-shell">

        <header className="public-report-header">
          <a href="/" className="public-report-brand">
            <img src="/costora-logo.webp" alt="Costora" />
          </a>

          <span className="public-report-status">
            <span className="status-dot" />
            SHARED OPTIMIZATION REPORT
          </span>
        </header>

        <section className="public-report-hero">
          <span className="report-eyebrow">YOUR AI COST INTELLIGENCE</span>

          <h1>
            AI Cost Optimization
            <span> Results.</span>
          </h1>

          <p>
            A clearer view of your AI spending, potential savings
            and smarter workload economics.
          </p>
        </section>

        <section className="report-workload-card">
          <div className="workload-item">
            <span>AI PROVIDER</span>
            <strong>{report.provider}</strong>
          </div>

          <div className="workload-divider" />

          <div className="workload-item">
            <span>SELECTED MODEL</span>
            <strong>{report.model}</strong>
          </div>

          <div className="workload-divider" />

          <div className="workload-item">
            <span>MONTHLY API REQUESTS</span>
            <strong>{report.monthlyRequests.toLocaleString()}</strong>
          </div>
        </section>

        <section className="report-metrics-section">
          <div className="report-section-heading">
            <div>
              <span>FINANCIAL OVERVIEW</span>
              <h2>Your cost breakdown.</h2>
            </div>
            <p>Estimated values in USD</p>
          </div>

          <div className="report-metrics-grid">
            <article className="report-metric-card">
              <span className="metric-icon">↗</span>
              <p>Current Monthly Cost</p>
              <strong>{formatUSD(report.monthlyCost)}</strong>
              <small>Based on current workload</small>
            </article>

            <article className="report-metric-card optimized-card">
              <span className="metric-icon">✦</span>
              <p>Optimized Monthly Cost</p>
              <strong>{formatUSD(report.optimizedMonthlyCost)}</strong>
              <small>After estimated optimizations</small>
            </article>

            <article className="report-metric-card savings-card">
              <span className="metric-icon">↓</span>
              <p>Estimated Monthly Savings</p>
              <strong>{formatUSD(report.monthlySavings)}</strong>
              <small>Potential monthly reduction</small>
            </article>

            <article className="report-metric-card annual-card">
              <span className="metric-icon">◷</span>
              <p>Estimated Annual Savings</p>
              <strong>{formatUSD(report.annualSavings)}</strong>
              <small>Projected over 12 months</small>
            </article>
          </div>
        </section>

        <section className="report-savings-card">
          <div className="savings-copy">
            <span>YOUR OPTIMIZATION POTENTIAL</span>
            <h2>Make every token count.</h2>
            <p>
              Your workload could reduce its estimated AI costs
              through smarter model and usage optimization.
            </p>
          </div>

          <div className="savings-percentage">
            <strong>{report.savingsPercentage.toFixed(1)}%</strong>
            <span>Estimated cost reduction</span>
          </div>
        </section>

        <div className="report-disclaimer">
          <span>ⓘ</span>
          <p>
            These figures are scenario estimates, not guaranteed savings.
            Actual costs depend on provider pricing, usage patterns,
            model quality, caching and workload behavior.
          </p>
        </div>

        <section className="report-cta">
          <div>
            <span>READY TO OPTIMIZE?</span>
            <h2>Build smarter AI economics.</h2>
            <p>Analyze your own workload with Costora.</p>
          </div>

          <a href="/app" className="report-primary-button">
            Analyze Your Workload <span>↗</span>
          </a>
        </section>

        <footer className="public-report-footer">
          <a href="/">
            <img src="/costora-logo.webp" alt="Costora" />
          </a>

          <p>Smarter AI. Lower Costs. Better Decisions.</p>

          <span>© 2026 Costora. All rights reserved.</span>
        </footer>

      </div>
    </main>
  )
}