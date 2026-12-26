import fs from 'node:fs'
import path from 'node:path'

/**
 * Injects canonical/absolute SEO URLs and generates dist/sitemap.xml & dist/robots.txt
 * when SITE_URL (e.g. https://username.github.io/unicon-web) is provided at build/deploy time.
 */
const rawSiteUrl = (process.env.SITE_URL || process.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '')
const distDir = path.resolve(process.cwd(), 'dist')
const indexPath = path.join(distDir, 'index.html')

if (!fs.existsSync(indexPath)) {
  console.error('dist/index.html not found. Run vite build first.')
  process.exit(1)
}

if (rawSiteUrl) {
  let parsed
  try {
    parsed = new URL(rawSiteUrl)
  } catch {
    console.error(`Invalid SITE_URL: ${rawSiteUrl}`)
    process.exit(1)
  }
  const cleanPath = parsed.pathname.replace(/\/+$/, '')
  const siteRoot = `${parsed.origin}${cleanPath}`
  let html = fs.readFileSync(indexPath, 'utf8')

  const canonicalTag = `    <link rel="canonical" href="${siteRoot}/" />\n    <meta property="og:url" content="${siteRoot}/" />\n`
  if (!html.includes('rel="canonical"')) {
    html = html.replace('  </head>', `${canonicalTag}  </head>`)
  }
  html = html.replaceAll('content="./unicon-logo.jpg"', `content="${siteRoot}/unicon-logo.jpg"`)
  html = html.replaceAll('content="/unicon-logo.jpg"', `content="${siteRoot}/unicon-logo.jpg"`)
  html = html.replaceAll('"image": "/unicon-logo.jpg"', `"image": "${siteRoot}/unicon-logo.jpg"`)
  fs.writeFileSync(indexPath, html, 'utf8')

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteRoot}/</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap, 'utf8')

  const robots = `User-agent: *
Allow: /

Sitemap: ${siteRoot}/sitemap.xml
`
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robots, 'utf8')
  console.log(`Generated canonical, sitemap.xml, and robots.txt for ${siteRoot}/`)
} else {
  console.log('SITE_URL not set; kept relative SEO metadata in dist/index.html and dist/robots.txt')
}
