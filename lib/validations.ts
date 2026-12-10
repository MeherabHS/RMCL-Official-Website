/**
 * Zod validation schemas for all admin API inputs.
 * Centralizes input validation to prevent malformed/malicious data.
 */
import { z } from 'zod'

// ── Slug format ───────────────────────────────────────────────────────────────

const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export const slugSchema = z
  .string()
  .min(1, 'Slug is required')
  .max(200, 'Slug too long')
  .regex(slugRegex, 'Slug must be lowercase alphanumeric with hyphens only')

/** Empty (auto-generate from title) or a valid slug; blocks "/" and ".." reaching URLs and cache paths. */
const optionalSlug = slugSchema.or(z.literal(''))

/** Site-relative image path (e.g. /uploads/x.webp) or empty. No external or protocol-relative URLs. */
const imagePath = z
  .string()
  .max(500, 'Image path too long')
  .regex(/^(\/(?!\/)[\w\-./]*)?$/, 'Image must be an uploaded file path like /uploads/name.webp')

// ── About Item ────────────────────────────────────────────────────────────────

export const createAboutItemSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200, 'Title too long'),
  description: z.string().min(1, 'Description is required').max(2000, 'Description too long'),
  image: imagePath.optional().default(''),
  slug: optionalSlug.optional().default(''),
  order: z.number().int().min(0).max(1000).optional(),
})

export const updateAboutItemSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  description: z.string().min(1).max(2000).optional(),
  image: imagePath.optional(),
  slug: slugSchema.optional(),
  order: z.number().int().min(0).max(1000).optional(),
  published: z.boolean().optional(),
})

// ── Insight Post ──────────────────────────────────────────────────────────────

export const createInsightPostSchema = z.object({
  title: z.string().min(1, 'Title is required').max(300, 'Title too long'),
  summary: z.string().min(1, 'Summary is required').max(1000, 'Summary too long'),
  content: z.string().min(1, 'Content is required').max(50000, 'Content too long'),
  image: imagePath.optional().default(''),
  slug: optionalSlug.optional().default(''),
  published: z.boolean().optional().default(true),
})

export const updateInsightPostSchema = z.object({
  title: z.string().min(1).max(300).optional(),
  summary: z.string().min(1).max(1000).optional(),
  content: z.string().min(1).max(50000).optional(),
  image: imagePath.optional(),
  slug: slugSchema.optional(),
  published: z.boolean().optional(),
})

// ── Team Member ───────────────────────────────────────────────────────────────

export const createTeamMemberSchema = z.object({
  name: z.string().min(1, 'Name is required').max(200, 'Name too long'),
  role: z.string().min(1, 'Role is required').max(200, 'Role too long'),
  department: z.string().min(1, 'Department is required').max(200, 'Department too long'),
  profileTag: z.string().max(200).optional().default(''),
  imageUrl: z.string().max(500).optional().default(''),
  bio: z.string().max(10000).optional().default(''),
  expertise: z.string().max(5000).optional().default(''),
  linkedinUrl: z.string().max(500).optional().default(''),
  email: z.string().max(254).optional().default(''),
  phone: z.string().max(50).optional().default(''),
  sortOrder: z.number().int().min(0).max(9999).optional().default(0),
  featured: z.boolean().optional().default(false),
  active: z.boolean().optional().default(true),
})

export const updateTeamMemberSchema = z.object({
  name: z.string().min(1).max(200).optional(),
  role: z.string().min(1).max(200).optional(),
  department: z.string().min(1).max(200).optional(),
  profileTag: z.string().max(200).optional(),
  imageUrl: z.string().max(500).optional(),
  bio: z.string().max(10000).optional(),
  expertise: z.string().max(5000).optional(),
  linkedinUrl: z.string().max(500).optional(),
  email: z.string().max(254).optional(),
  phone: z.string().max(50).optional(),
  sortOrder: z.number().int().min(0).max(9999).optional(),
  featured: z.boolean().optional(),
  active: z.boolean().optional(),
})

// ── Login ─────────────────────────────────────────────────────────────────────

export const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').max(100, 'Email too long'),
  password: z.string().min(1, 'Password is required').max(200, 'Password too long'),
})

// ── Contact Form ──────────────────────────────────────────────────────────────

export const contactFormSchema = z.object({
  name: z.string().min(1, 'Name is required').max(200, 'Name too long'),
  email: z.string().email('Invalid email').max(200, 'Email too long'),
  subject: z.string().min(1, 'Subject is required').max(300, 'Subject too long'),
  message: z.string().min(1, 'Message is required').max(5000, 'Message too long'),
  // Honeypot field — should always be empty
  website: z.string().max(0, 'Bot detected').optional().default(''),
})
