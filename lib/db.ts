import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import { Pool } from 'pg'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

function createPrismaClient(): PrismaClient | null {
  const url = process.env.DATABASE_URL
  if (!url) return null
  try {
    // For prisma+postgres:// URLs (Prisma local dev server), extract the direct postgres URL
    // from the base64-encoded API key and use the pg adapter.
    // For standard postgres:// URLs, use the pg adapter directly.
    let directUrl = url

    if (url.startsWith('prisma+postgres://')) {
      // Extract direct postgres URL from the API key payload
      try {
        const apiKeyParam = new URL(url).searchParams.get('api_key')
        if (apiKeyParam) {
          const payload = JSON.parse(Buffer.from(apiKeyParam, 'base64').toString('utf-8'))
          if (payload.databaseUrl) {
            directUrl = payload.databaseUrl
          }
        }
      } catch {
        // If extraction fails, fall through to try with the original URL
      }
    }

    if (directUrl.startsWith('postgres://') || directUrl.startsWith('postgresql://')) {
      const pool = new Pool({
        connectionString: directUrl,
        // Prevent long hangs when DB is slow to respond
        connectionTimeoutMillis: 5000,
        idleTimeoutMillis: 10000,
        max: 5,
      })
      const adapter = new PrismaPg(pool)
      return new PrismaClient({ adapter })
    }

    // Fallback: try without adapter (may work with some URL schemes)
    return new PrismaClient()
  } catch {
    return null
  }
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient()

if (process.env.NODE_ENV !== 'production' && prisma) {
  globalForPrisma.prisma = prisma
}
