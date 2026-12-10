/**
 * Call after any admin change so the website shows it on the very next page load.
 * Clears both the cached database reads (by tag, with expire: 0 so no visitor is served the old copy
 * while it refreshes) and every cached page under the root layout (the public site and the admin previews).
 */
import { revalidatePath, revalidateTag } from 'next/cache'
import { CMS_TAGS } from '@/lib/cms-data'

export function refreshSite(...tags: (typeof CMS_TAGS)[keyof typeof CMS_TAGS][]) {
  for (const tag of tags) revalidateTag(tag, { expire: 0 })
  revalidatePath('/', 'layout')
  revalidatePath('/sitemap.xml') // route handler, outside the layout tree
}
