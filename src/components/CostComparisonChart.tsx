import type { WorkloadAnalysis } from '../utils/costCalculator'
import { formatUSD } from '../utils/costCalculator'

interface CostComparisonChartProps {
  analysis: WorkloadAnalysis
}

export default function CostComparisonChart({
  analysis,
}: CostComparisonChartProps) {
  const models = [
    {
      name: analysis.current.model,
      cost: analysis.current.monthlyCost,
      label: 'Current model',
      current: true,
    },
    ...analysis.alternatives.slice(0, 3).map((item) => ({
      name: item.model,
      cost: item.monthlyCost,
      label: item.tier,
      current: false,
    })),
  ]

  const maximumCost = Math.max(
    ...models.map((item) => item.cost),
    0.0001,
  )

  return (
    <section
      style={{
        marginTop: '28px',
        padding: '24px',
        border: '1px solid rgba(255,255,255,0.12)',
        borderRadius: '18px',
        background: 'rgba(255,255,255,0.035)',
        color: 'inherit',
      }}
    >
      <div style={{ marginBottom: '24px' }}>
        <span
          style={{
            color: '#9b8cff',
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '2px',
          }}
        >
          VISUAL COST BREAKDOWN
        </span>

        <h3 style={{ margin: '8px 0', fontSize: '22px' }}>
          Monthly model comparison
        </h3>

        <p style={{ opacity: 0.65, fontSize: '13px', margin: 0 }}>
          Compare estimated monthly costs for the same workload.
        </p>
      </div>

      {models.map((item) => {
        const width = Math.max(
          (item.cost / maximumCost) * 100,
          item.cost > 0 ? 1 : 0,
        )

        return (
          <div key={item.name} style={{ marginBottom: '22px' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '9px',
                flexWrap: 'wrap',
              }}
            >
              <div>
                <strong style={{ display: 'block', fontSize: '14px' }}>
                  {item.name}
                </strong>
                <span style={{ opacity: 0.6, fontSize: '11px' }}>
                  {item.label}
                </span>
              </div>

              <strong
                style={{
                  fontSize: '14px',
                  color: item.current ? '#ffffff' : '#55d6a5',
                }}
              >
                {formatUSD(item.cost)}
              </strong>
            </div>

            <div
              style={{
                height: '12px',
                width: '100%',
                background: 'rgba(255,255,255,0.08)',
                borderRadius: '20px',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${width}%`,
                  height: '100%',
                  borderRadius: '20px',
                  background: item.current
                    ? 'linear-gradient(90deg, #7770ff, #a78bfa)'
                    : 'linear-gradient(90deg, #16a879, #55d6a5)',
                  transition: 'width 0.5s ease',
                }}
              />
            </div>
          </div>
        )
      })}

      <p
        style={{
          margin: '20px 0 0',
          fontSize: '12px',
          opacity: 0.6,
          lineHeight: 1.6,
        }}
      >
        Estimates are based on configured model pricing and identical token
        usage. Actual provider charges may vary.
      </p>
    </section>
  )
}