import type { VercelRequest, VercelResponse } from '@vercel/node'

function escapeXml(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&apos;',
    }
    return entities[char]
  })
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse,
) {
  const id = Array.isArray(req.query.id) ? req.query.id[0] : req.query.id

  if (!id || !/^[0-9a-f-]{36}$/i.test(id)) {
    return res.status(400).send('Invalid report ID')
  }

  const supabaseUrl = process.env.VITE_SUPABASE_URL
  const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseKey) {
    return res.status(500).send('Configuration missing')
  }

  try {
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
      return res.status(404).send('Report not found')
    }

    const rows = await response.json() as Array<{ report: Record<string, unknown> }>
    const report = rows[0]?.report

    if (!report) {
      return res.status(404).send('Report not found')
    }

    const savings = Number(report.savingsPercentage) || 0
    const annualSavings = Number(report.annualSavings) || 0

    const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#080d1b"/>
          <stop offset="100%" stop-color="#142d3c"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="630" fill="url(#bg)"/>
      <text x="90" y="120" fill="white" font-size="52" font-weight="bold">COSTORA.</text>
      <text x="90" y="230" fill="#9eb7c5" font-size="30">YOUR AI COST OPTIMIZATION REPORT</text>
      <text x="90" y="350" fill="#36e6a0" font-size="92" font-weight="bold">${escapeXml(savings.toFixed(1))}% Savings</text>
      <text x="90" y="430" fill="white" font-size="40">$${escapeXml(annualSavings.toFixed(2))} estimated annual savings</text>
      <text x="90" y="540" fill="#9eb7c5" font-size="28">Smarter AI. Lower Costs. Better Decisions.</text>
    </svg>`

    res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8')
    res.setHeader('Cache-Control', 'public, max-age=60')
    return res.status(200).send(svg)
  } catch (error) {
    console.error('OG image error:', error)
    return res.status(500).send('Unable to generate preview')
  }
}