const { Pool } = require('pg')
const { PrismaPg } = require('@prisma/adapter-pg')
const { PrismaClient } = require('@prisma/client')

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

const teamMembers = [
  {
    name: 'Furkan Hossain',
    role: 'Chairman & CEO',
    department: 'Public Health',
    profileTag: 'PUBLIC HEALTH RESEARCH',
    imageUrl: '/assets/furkan-hossain.png',
    sortOrder: 1,
    active: true,
    featured: true,
    bio: 'Furkan Hossain is Chairman and CEO of Research and Management Consultants Ltd.',
    expertise:
      'Public Health Research\nMonitoring and Evaluation\nHIV and Key Population Studies',
  },
  {
    name: 'Rozina Akter',
    role: 'Director, Finance and Administration',
    department: 'Gender & Protection',
    imageUrl: '/assets/rozina-akter.png',
    sortOrder: 7,
    active: true,
    featured: false,
    bio: 'Rozina Akter is Director of Finance and Administration at RMCL.',
    expertise:
      'Gender-Based Violence Response\nInclusive SRHR\nResearch & Advocacy',
  },
]

async function main() {
  const existing = await prisma.teamMember.count()

  if (existing === 0) {
    await prisma.teamMember.createMany({
      data: teamMembers,
    })

    console.log(`✓ Seeded ${teamMembers.length} team members`)
  } else {
    console.log(`ℹ Existing team members found: ${existing}`)
  }
}

main()
  .catch((err) => {
    console.error(err)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
    await pool.end()
  })
