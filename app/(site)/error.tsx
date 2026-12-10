'use client' // Error boundaries must be Client Components

import { useEffect } from 'react'
import { RotateCw } from 'lucide-react'
import { ErrorView } from '@/components/preview3/error-view'
import { Accent, ButtonLink } from '@/components/preview3/ui'

/** 500 for errors in any public page; renders inside the site layout, so the header and footer stay. */
export default function SiteError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    // The digest matches the server log entry; production hides the message itself
    console.error(error)
  }, [error])

  return (
    <>
      <title>Something went wrong | RMCL</title>
      <ErrorView
        code="500"
        title={
          <>
            Something went <Accent>wrong</Accent>
          </>
        }
        body="Our server hit a problem loading this page. It is usually temporary: try again, or come back in a few minutes."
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
    </>
  )
}
