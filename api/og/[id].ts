import type { VercelRequest, VercelResponse } from '@vercel/node'
import sharp from 'sharp'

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

function money(value: number) {
  return '$' + value.toLocaleString('en-US', {
    maximumFractionDigits: 0,
  })
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  const id = Array.isArray(req.query.id)
    ? req.query.id[0]
    : req.query.id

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
      }
    )

    if (!response.ok) {
      return res.status(404).send('Report not found')
    }

    const rows = await response.json() as Array<{
      report: Record<string, unknown>
    }>

    const report = rows[0]?.report

    if (!report) {
      return res.status(404).send('Report not found')
    }

    const savings = Number(report.savingsPercentage) || 0
    const annualSavings = Number(report.annualSavings) || 0
    const provider = escapeXml(String(report.provider || 'AI Provider'))
    const model = escapeXml(String(report.model || 'AI Model'))

    const svg = `
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#10172d"/>
          <stop offset="100%" stop-color="#182b48"/>
        </linearGradient>
        <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="100%" stop-color="#34d399"/>
        </linearGradient>
      </defs>

      <rect width="1200" height="630" fill="url(#bg)"/>
      <circle cx="1050" cy="80" r="230" fill="#38bdf8" opacity="0.07"/>
      <circle cx="100" cy="600" r="250" fill="#34d399" opacity="0.06"/>

      <text x="75" y="95" fill="#ffffff" font-size="46"
        font-family="Arial" font-weight="bold">COSTORA</text>
      <rect x="75" y="120" width="1050" height="3" fill="url(#accent)"/>

      <text x="75" y="205" fill="#a8b7d1" font-size="25"
        font-family="Arial">YOUR AI COST OPTIMIZATION REPORT</text>

      <text x="75" y="310" fill="#ffffff" font-size="92"
        font-family="Arial" font-weight="bold">${savings.toFixed(1)}%</text>

      <text x="75" y="360" fill="#34d399" font-size="30"
        font-family="Arial">Estimated cost reduction</text>

      <rect x="75" y="405" width="1050" height="125"
        rx="20" fill="#ffffff" opacity="0.08"/>

      <text x="110" y="455" fill="#a8b7d1" font-size="22"
        font-family="Arial">ESTIMATED ANNUAL SAVINGS</text>

      <text x="110" y="500" fill="#ffffff" font-size="42"
        font-family="Arial" font-weight="bold">${money(annualSavings)}</text>

      <text x="1125" y="585" fill="#a8b7d1" font-size="18"
        text-anchor="end" font-family="Arial">${provider} • ${model}</text>
    </svg>`

    const png = await sharp(Buffer.from(svg))
      .png()
      .toBuffer()

    res.setHeader('Content-Type', 'image/png')
    res.setHeader('Content-Length', png.length)
    res.setHeader('Cache-Control', 'public, max-age=60')
    res.setHeader('X-Content-Type-Options', 'nosniff')

    return res.status(200).send(png)
  } catch (error) {
    console.error('OG image error:', error)
    return res.status(500).send('Unable to generate preview')
  }
}