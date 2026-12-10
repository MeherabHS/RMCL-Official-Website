import type { Metadata } from 'next'
// Imported here as well as in the shell: the root 404 is rendered outside app/(site) and did not get it otherwise
import '@/components/preview3/r3.css'
import { R3Shell } from '@/components/preview3/shell'
import MotionRoot from '@/components/preview3/motion-root'
import { ErrorView } from '@/components/preview3/error-view'
import { Accent, ButtonLink } from '@/components/preview3/ui'

// Next sends the 404 status and a noindex tag for this page itself
export const metadata: Metadata = { title: 'Page not found' }

/**
 * 404 for unknown URLs and notFound() calls. It sits above app/(site)/layout.tsx in the tree, so it brings
 * the site's header and footer itself.
 */
export default function NotFound() {
  return (
    <MotionRoot>
      <R3Shell>
        <ErrorView
          code="404"
          title={
            <>
              This page has <Accent>drifted</Accent> away
            </>
          }
          body="The page you were looking for has moved or no longer exists. Try one of RMCL’s main pages below, or get in touch and we’ll point you to the right study."
          actions={
            <>
              <ButtonLink href="/" variant="blue">
                Back to the homepage
              </ButtonLink>
              <ButtonLink href="/contact" variant="dark">
                Contact RMCL
              </ButtonLink>
            </>
          }
        />
      </R3Shell>
    </MotionRoot>
  )
}
