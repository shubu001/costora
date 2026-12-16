import { ImageResponse } from '@vercel/og'

export const config = {
  runtime: 'edge',
}

export default async function handler(req: Request) {
  const url = new URL(req.url)
  const id = url.pathname.split('/').pop()

  if (!id || !/^[0-9a-f-]{36}$/i.test(id)) {
    return new Response('Invalid report ID', { status: 400 })
  }

  const supabaseUrl = process.env.VITE_SUPABASE_URL
  const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseKey) {
    return new Response('Configuration missing', { status: 500 })
  }

  const response = await fetch(
    `${supabaseUrl}/rest/v1/reports?id=eq.${id}&select=report`,
    {
      headers: {
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
      },
    },
  )

  if (!response.ok) {
    return new Response('Report not found', { status: 404 })
  }

  const rows = await response.json()
  const report = rows?.[0]?.report

  if (!report) {
    return new Response('Report not found', { status: 404 })
  }

  const savings = Number(report.savingsPercentage) || 0
  const annualSavings = Number(report.annualSavings) || 0

  return new ImageResponse(
    (
      <div
        style={{
          width: '1200px',
          height: '630px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '70px',
          background: 'linear-gradient(135deg, #080d1b, #142d3c)',
          color: 'white',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 34, fontWeight: 800 }}>
          COSTORA<span style={{ color: '#36e6a0' }}>.</span>
        </div>

        <div
          style={{
            display: 'flex',
            marginTop: 55,
            fontSize: 27,
            color: '#9eb7c5',
          }}
        >
          YOUR AI COST OPTIMIZATION REPORT
        </div>

        <div
          style={{
            display: 'flex',
            marginTop: 20,
            fontSize: 76,
            fontWeight: 800,
            color: '#36e6a0',
          }}
        >
          {savings.toFixed(1)}% Savings
        </div>

        <div style={{ display: 'flex', marginTop: 30, fontSize: 34 }}>
          ${annualSavings.toLocaleString('en-US', {
            maximumFractionDigits: 2,
          })} estimated annual savings
        </div>

        <div
          style={{
            display: 'flex',
            marginTop: 55,
            fontSize: 23,
            color: '#9eb7c5',
          }}
        >
          Smarter AI. Lower Costs. Better Decisions.
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    },
  )
}