import { useEffect, useState } from 'react'
import { getSharedReport } from '../lib/reportService'
import { formatUSD } from '../utils/costCalculator'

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
    return <main className="analysis-result">Loading report...</main>
  }

  if (error || !report) {
    return (
      <main className="analysis-result">
        <h2>Report unavailable</h2>
        <p>{error || 'This report could not be found.'}</p>
        <a href="/">Return to Costora</a>
      </main>
    )
  }

  return (
    <main className="analysis-result public-report">
      <a href="/" className="logo">
        Costora<span>.</span>
      </a>

      <div className="section-heading">
        <span>SHARED OPTIMIZATION REPORT</span>
        <h1>AI Cost Optimization Results</h1>
        <p>Smarter AI. Lower Costs. Better Decisions.</p>
      </div>

      <p>
        Provider: <strong>{report.provider}</strong>
      </p>

      <p>
        Model: <strong>{report.model}</strong>
      </p>

      <p>
        Monthly API requests:{' '}
        <strong>{report.monthlyRequests.toLocaleString()}</strong>
      </p>

      <div className="result-grid">
        <div>
          <span>Current Monthly Cost</span>
          <strong>{formatUSD(report.monthlyCost)}</strong>
        </div>

        <div>
          <span>Optimized Monthly Cost</span>
          <strong>{formatUSD(report.optimizedMonthlyCost)}</strong>
        </div>

        <div>
          <span>Estimated Monthly Savings</span>
          <strong>{formatUSD(report.monthlySavings)}</strong>
        </div>

        <div>
          <span>Estimated Annual Savings</span>
          <strong>{formatUSD(report.annualSavings)}</strong>
        </div>
      </div>

      <div className="savings-highlight">
        <span>Estimated cost reduction</span>
        <strong>{report.savingsPercentage.toFixed(1)}%</strong>
      </div>

      <p className="result-note">
        These figures are scenario estimates, not guaranteed savings.
        Actual costs depend on provider pricing, usage and workload behavior.
      </p>

      <a href="/" className="primary-button">
        Analyze your workload ↗
      </a>
    </main>
  )
}