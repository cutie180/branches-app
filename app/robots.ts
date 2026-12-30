import { MetadataRoute } from 'next'

const disallow = [
  '/admin',
  '/admin/*',
  '/api/*',
  '/login',
  '/login/*',
  '/register',
  '/register/*',
  '/dashboard',
  '/dashboard/*',
  '/business-dashboard',
  '/business-dashboard/*',
  '/business/dashboard',
  '/business/dashboard/*',
]

// AI search / answer-engine crawlers are explicitly allowed to read public
// pages so ListPak can be cited in AI answers (same private areas blocked).
const aiBots = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'PerplexityBot',
  'Google-Extended',
  'CCBot',
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow },
      ...aiBots.map((userAgent) => ({ userAgent, allow: '/', disallow })),
    ],
    sitemap: 'https://www.listpak.com/sitemap.xml',
  }
}
