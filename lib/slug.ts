/**
 * Generate a URL-safe slug from a title string.
 * Handles duplicates by appending a numeric suffix.
 */
export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/[\s_]+/g, '-') // Replace spaces/underscores with hyphens
    .replace(/-+/g, '-') // Collapse multiple hyphens
    .replace(/^-|-$/g, '') // Trim leading/trailing hyphens
}

/**
 * Generate a unique slug by checking existing slugs.
 * If the base slug exists, appends -1, -2, etc.
 */
export function generateUniqueSlug(title: string, existingSlugs: string[]): string {
  const base = generateSlug(title)
  if (!existingSlugs.includes(base)) return base

  let counter = 1
  while (existingSlugs.includes(`${base}-${counter}`)) {
    counter++
  }
  return `${base}-${counter}`
}
