/**
 * Basic XSS sanitization for CMS content.
 * Strips potentially dangerous HTML/script content from user-provided text.
 * 
 * For plain text content (About descriptions, Insight summaries), this escapes HTML entities.
 * For rich content (Insight articles), this strips dangerous tags while preserving safe formatting.
 */

/**
 * Escape HTML entities in a string to prevent XSS when rendering as text.
 */
export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
}

/**
 * Strip all HTML tags from a string, leaving only text content.
 * Use for fields that should never contain HTML (titles, summaries).
 */
export function stripHtml(str: string): string {
  return str.replace(/<[^>]*>/g, '')
}

/**
 * Sanitize content that may contain basic formatting.
 * Removes script tags, event handlers, iframes, objects, embeds, and dangerous attributes.
 * Preserves paragraph breaks (newlines).
 */
export function sanitizeContent(str: string): string {
  return str
    // Remove script tags and their content
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    // Remove style tags and their content
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')
    // Remove iframe, object, embed, form tags
    .replace(/<(iframe|object|embed|form|input|button|select|textarea)\b[^>]*>.*?<\/\1>/gi, '')
    .replace(/<(iframe|object|embed|form|input|button|select|textarea)\b[^>]*\/?>/gi, '')
    // Remove event handlers (onclick, onerror, onload, etc.)
    .replace(/\s*on\w+\s*=\s*["'][^"']*["']/gi, '')
    .replace(/\s*on\w+\s*=\s*\S+/gi, '')
    // Remove javascript: URLs
    .replace(/javascript\s*:/gi, '')
    // Remove data: URLs (potential XSS vector)
    .replace(/data\s*:\s*text\/html/gi, '')
    // Remove base64 encoded content in attributes
    .replace(/data\s*:\s*[^;]+;base64/gi, '')
}

/**
 * Sanitize a string for safe use as plain text content.
 * Strips HTML and trims whitespace.
 */
export function sanitizePlainText(str: string): string {
  return stripHtml(str).trim()
}
