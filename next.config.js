/** @type {import('next').NextConfig} */
const isDev = process.env.NODE_ENV === 'development'

/**
 * Google Fonts are loaded from layout.tsx (stylesheet + font files).
 * next dev may require unsafe-eval for the bundler runtime.
 */
function contentSecurityPolicy() {
  const scriptSrc = isDev
    ? "script-src 'self' 'unsafe-inline' 'unsafe-eval'"
    : "script-src 'self' 'unsafe-inline'"
  return [
    "default-src 'self'",
    "img-src 'self' data: blob:",
    scriptSrc,
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' data: https://fonts.gstatic.com",
    "connect-src 'self'",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
  ].join('; ')
}

const nextConfig = {
  // Explicitly set the output file tracing root to avoid workspace root detection issues
  // when there are multiple package-lock.json files on the server.
  outputFileTracingRoot: require('path').join(__dirname),

  // Dev uses webpack via `npm run dev` (--webpack). Use `npm run dev:turbo` for Turbopack.

  async redirects() {
    return [
      {
        source: '/services/health-economics',
        destination: '/services/livelihood',
        permanent: true,
      },
      {
        source: '/services/market-research',
        destination: '/services/technology',
        permanent: true,
      },
      {
        source: '/services/tvet-skills',
        destination: '/services/education-tvet-skills',
        permanent: true,
      },
    ]
  },

  // Other configurations
  reactStrictMode: true,

  // Prisma needs to be externalized for server-side usage
  serverExternalPackages: ['@prisma/client'],

  // Local assets only — no remote image hosts (see public/assets)
  images: {
    remotePatterns: [],
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'Content-Security-Policy', value: contentSecurityPolicy() },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
      // Cache uploaded images aggressively (immutable filenames with timestamps)
      {
        source: '/uploads/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      // Cache static assets
      {
        source: '/assets/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, stale-while-revalidate=604800',
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig
