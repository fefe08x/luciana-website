import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'

function normalizeSiteUrl(value: string | undefined): string | null {
  if (!value?.trim()) return null

  try {
    const url = new URL(value.trim())
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null
    url.hash = ''
    url.search = ''
    if (!url.pathname.endsWith('/')) url.pathname = `${url.pathname}/`
    return url.href
  } catch {
    return null
  }
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function seoAssets(siteUrl: string | null): Plugin {
  return {
    name: 'luciana-seo',
    transformIndexHtml() {
      if (!siteUrl) return []

      return [
        {
          tag: 'link',
          attrs: { rel: 'canonical', href: siteUrl },
          injectTo: 'head',
        },
        {
          tag: 'meta',
          attrs: { property: 'og:url', content: siteUrl },
          injectTo: 'head',
        },
      ]
    },
    generateBundle() {
      const sitemapUrl = siteUrl
        ? new URL('sitemap.xml', siteUrl).href
        : null

      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n${
          sitemapUrl ? `\nSitemap: ${sitemapUrl}\n` : ''
        }`,
      })

      if (!siteUrl) return

      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${escapeXml(siteUrl)}</loc>\n  </url>\n</urlset>\n`,
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '')
  const rawBase = env.VITE_BASE_PATH || '/luciana-website/'
  const trimmedBase = rawBase.replace(/^\/+|\/+$/g, '')
  const base = trimmedBase ? `/${trimmedBase}/` : '/'
  const siteUrl = normalizeSiteUrl(env.VITE_SITE_URL)

  if (env.VITE_SITE_URL?.trim() && !siteUrl) {
    console.warn(
      'VITE_SITE_URL is not a valid http(s) URL. Canonical, og:url and sitemap.xml will be omitted.',
    )
  }

  return {
    base,
    plugins: [react(), tailwindcss(), seoAssets(siteUrl)],
  }
})
