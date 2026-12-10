'use client' // Error boundaries must be Client Components

import { WaterFill } from '@/components/preview3/water-fill'

/*
 * Self-contained on purpose: no stylesheet or font imports. When this file imported the site's stylesheets,
 * the bundler moved them into this file's CSS chunk, which the 404 page then only preloaded, so the 404
 * rendered unstyled. This page only shows if the root layout itself fails, so a few inline rules are enough;
 * the water-fill rules mirror components/preview3/r3.css.
 */
const CSS = `
  .ge { min-height: 100vh; display: grid; place-items: center; padding: 48px 20px; background: #f3f7fc; color: #071a3d;
        font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; text-align: center; }
  .ge .r3-wf { display: block; width: 100%; height: auto; max-width: 560px; margin: 0 auto; font-family: inherit; }
  .ge h1 { margin: 28px 0 0; font-size: clamp(2rem, 5vw, 3.2rem); line-height: 1.05; letter-spacing: -0.02em; }
  .ge h1 span { color: #1e90ff; }
  .ge p { margin: 16px auto 0; max-width: 44ch; font-size: 17px; line-height: 1.65; color: #5b6782; }
  .ge-actions { margin-top: 32px; display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; }
  .ge-btn { display: inline-flex; align-items: center; min-height: 52px; padding: 0 26px; border: 0; border-radius: 999px;
            font: 600 16px/1 inherit; cursor: pointer; text-decoration: none; background: #1e90ff; color: #fff; }
  .ge-btn-dark { background: #071a3d; }
  .ge-btn:focus-visible { outline: 2px solid #1e90ff; outline-offset: 3px; }
  .r3-wf-water { transform: translateY(var(--wf-y)); animation: ge-rise 2.6s cubic-bezier(0.22, 0.8, 0.24, 1) both, ge-bob 4.5s ease-in-out 2.6s infinite; }
  .r3-wf-wave { animation: ge-flow 3.4s linear infinite; }
  .r3-wf-wave-back { opacity: 0.75; animation-duration: 5.5s; animation-direction: reverse; }
  @keyframes ge-rise { from { transform: translateY(240px); } }
  @keyframes ge-bob { 0%, 100% { transform: translateY(var(--wf-y)); } 50% { transform: translateY(calc(var(--wf-y) + 6px)); } }
  @keyframes ge-flow { to { transform: translateX(-640px); } }
  @media (prefers-reduced-motion: reduce) { .r3-wf-water, .r3-wf-wave { animation: none; } }
`

/** 500 for failures in the root layout itself, the rare case app/(site)/error.tsx cannot catch. */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        <title>Something went wrong | RMCL</title>
        <style>{CSS}</style>
        <main className="ge">
          <div>
            <WaterFill text="500" label="Error 500" />
            <h1>
              Something went <span>wrong</span>
            </h1>
            <p>Our server hit a problem loading the site. It is usually temporary: try again, or come back in a few minutes.</p>
            <div className="ge-actions">
              <button type="button" onClick={() => retry()} className="ge-btn">
                Try again
              </button>
              {/* A full page load on purpose: the app itself crashed, so client-side navigation can't be trusted */}
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
              <a href="/" className="ge-btn ge-btn-dark">
                Back to the homepage
              </a>
            </div>
          </div>
        </main>
      </body>
    </html>
  )
}
