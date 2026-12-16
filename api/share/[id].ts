import type { VercelRequest, VercelResponse } from '@vercel/node'
import { createClient } from '@supabase/supabase-js'

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }
    return entities[char]
  })
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse,
) {
  const id = Array.isArray(req.query.id) ? req.query.id[0] : req.query.id

  if (req.method !== 'GET' || !id || !/^[0-9a-f-]{36}$/i.test(id)) {
    return res.status(400).send('Invalid report link')
  }

  const supabaseUrl = process.env.VITE_SUPABASE_URL
  const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseKey) {
    return res.status(500).send('Server configuration missing')
  }

  try {
    const supabase = createClient(supabaseUrl, supabaseKey)

    const { data, error } = await supabase
      .from('reports')
      .select('report')
      .eq('id', id)
      .single()

    if (error || !data) {
      return res.status(404).send('Report not found')
    }

    const report = data.report

    const savings = Number(report.savingsPercentage) || 0
    const annualSavings = Number(report.annualSavings) || 0

    const title = escapeHtml(
      `Costora Report — ${savings.toFixed(1)}% Estimated Savings`,
    )

    const description = escapeHtml(
      `Explore this AI cost optimization report. Estimated annual savings: $${annualSavings.toFixed(2)}.`,
    )

    const reportUrl = `https://costora-ai.vercel.app/report/${id}`
    const imageUrl = `https://costora-ai.vercel.app/api/og/${id}`

    res.setHeader('Content-Type', 'text/html; charset=utf-8')
    res.setHeader('Cache-Control', 'public, max-age=60, s-maxage=300')

    return res.status(200).send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />

  <title>${title}</title>
  <meta name="description" content="${description}" />

  <link rel="canonical" href="${reportUrl}" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Costora" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:url" content="${reportUrl}" />
<meta property="og:image" content="${imageUrl}" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />

<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${title}" />
<meta name="twitter:description" content="${description}" />
<meta name="twitter:image" content="${imageUrl}" />

  <meta http-equiv="refresh" content="0;url=${reportUrl}" />
</head>
<body>
  <p>Opening your Costora report...</p>
  <a href="${reportUrl}">Open report</a>
  <script>window.location.replace(${JSON.stringify(reportUrl)});</script>
</body>
</html>`)
  } catch (error) {
    console.error('Share preview error:', error)
    return res.status(500).send('Unable to load report preview')
  }
}