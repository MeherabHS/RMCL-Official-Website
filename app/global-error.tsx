'use client' // Error boundaries must be Client Components

import './globals.css'
import '@/components/preview3/r3.css'
import { RotateCw } from 'lucide-react'
import { inter } from '@/lib/fonts'
import { ErrorView } from '@/components/preview3/error-view'
import { Accent, ButtonLink } from '@/components/preview3/ui'

/**
 * 500 for errors in the root layout itself, the rare case app/(site)/error.tsx cannot catch. It replaces
 * the whole document, so it brings its own html, body, styles and font (no site header or footer).
 */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en" className={`${inter.className} ${inter.variable}`}>
      <body style={{ margin: 0 }}>
        <title>Something went wrong | RMCL</title>
        <div className={`${inter.variable} r3`}>
          <ErrorView
            code="500"
            title={
              <>
                Something went <Accent>wrong</Accent>
              </>
            }
            body="Our server hit a problem loading the site. It is usually temporary: try again, or come back in a few minutes."
            actions={
              <>
                <button type="button" onClick={() => retry()} className="r3-btn r3-btn-blue">
                  Try again
                  <span className="r3-btn-dot" aria-hidden>
                    <RotateCw className="h-4 w-4" />
                  </span>
                </button>
                <ButtonLink href="/" variant="dark">
                  Back to the homepage
                </ButtonLink>
              </>
            }
          />
        </div>
      </body>
    </html>
  )
}
