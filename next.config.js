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
      // Canonical host and scheme. These fire only when the proxy (nginx) passes the original
      // scheme/host through (`proxy_set_header X-Forwarded-Proto $scheme;` and
      // `proxy_set_header Host $host;`), so they cannot loop on HTTPS requests.
      // A 301 in nginx itself is still the better place for the HTTP -> HTTPS hop.
      {
        source: '/:path*',
        has: [{ type: 'header', key: 'x-forwarded-proto', value: 'http' }],
        destination: 'https://rm-consultants.asia/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.rm-consultants.asia' }],
        destination: 'https://rm-consultants.asia/:path*',
        permanent: true,
      },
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
      // Case studies and insights are one list, "Our work"; report articles keep their /insights/<slug> URLs
      { source: '/insights', destination: '/case-studies', permanent: true },
      // The redesign was previewed under /preview; links shared during review land on the live pages
      { source: '/preview/r3', destination: '/', permanent: true },
      { source: '/preview/r3/hero-original', destination: '/', permanent: true },
      { source: '/preview/r3/:path*', destination: '/:path*', permanent: true },
      { source: '/preview/:path*', destination: '/', permanent: true },
    ]
  },

  // Other configurations
  reactStrictMode: true,

  // Browsers reuse pages they already opened for this long when clicking around the site.
  // 30s is the lowest Next allows for static pages (default 5 min), so admin edits show up quickly.
  experimental: {
    staleTimes: { dynamic: 0, static: 30 },
  },

  // Prisma needs to be externalized for server-side usage
  serverExternalPackages: ['@prisma/client'],

  // Local assets only — no remote image hosts (see public/assets)
  images: {
    remotePatterns: [],
    // 75 is the default; 90 is used for people's portraits, where compression artefacts show most
    qualities: [75, 90],
    // Keep resized images 30 days (default 4 hours) so the server rarely resizes the same file twice.
    // CMS uploads get unique names; if a file in public/ is replaced under the same name, rename it or clear .next/cache/images.
    minimumCacheTTL: 60 * 60 * 24 * 30,
    // AVIF first (smallest photos), WebP for browsers without AVIF; each size is encoded once and cached.
    formats: ['image/avif', 'image/webp'],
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
          // Browsers only honour this over HTTPS; no includeSubDomains so other subdomains are unaffected.
          ...(isDev ? [] : [{ key: 'Strict-Transport-Security', value: 'max-age=31536000' }]),
        ],
      },
      // The admin editor iframes its own live preview; allow same-origin framing for that route only.
      // Listed after the catch-all so these values override it.
      {
        source: '/admin/preview/:path*',
        headers: [
          { key: 'Content-Security-Policy', value: contentSecurityPolicy().replace("frame-ancestors 'none'", "frame-ancestors 'self'") },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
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
