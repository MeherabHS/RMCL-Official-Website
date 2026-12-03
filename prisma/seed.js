/**
 * Plain JavaScript seed script — runs directly with Node.js.
 * Usage: node prisma/seed.js
 *
 * Uses @prisma/adapter-pg with the direct PostgreSQL connection string
 * from the Prisma local dev server.
 */
const { Pool } = require('pg')
const { PrismaPg } = require('@prisma/adapter-pg')
const { PrismaClient } = require('@prisma/client')

// Direct postgres URL from the prisma dev server (port 51214)
const DIRECT_URL = process.env.DATABASE_URL
const pool = new Pool({ connectionString: DIRECT_URL })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

const aboutItems = [
  {
    title: 'Public Health',
    description: 'Comprehensive epidemiological research and health system strengthening strategies.',
    image: '/assets/im1.png',
    slug: 'public-health',
    order: 1,
    published: true,
  },
  {
    title: 'Livelihood',
    description: 'Socio-economic assessments, resilience analysis, and inclusive livelihood programme research.',
    image: '/assets/im2.png',
    slug: 'livelihood',
    order: 2,
    published: true,
  },
  {
    title: 'Agriculture',
    description: 'Evidence-based agriculture research, rural transformation, farmer services, and climate-resilient agricultural systems.',
    image: '/assets/im3.png',
    slug: 'agriculture-rural-transformation',
    order: 3,
    published: true,
  },
  {
    title: 'Environment & Climate',
    description: 'Climate adaptation research and environmental impact mitigation strategies.',
    image: '/assets/im4.png',
    slug: 'environment-climate',
    order: 4,
    published: true,
  },
  {
    title: 'Technology',
    description: 'Digital systems advisory, ICT implementation support, and technology-enabled programme design.',
    image: '/assets/im5.png',
    slug: 'technology',
    order: 5,
    published: true,
  },
  {
    title: 'Education, TVET & Skills Development',
    description: 'Education and TVET evidence — labour market assessments, skills systems, and workforce readiness.',
    image: '/assets/im6.png',
    slug: 'education-tvet-skills',
    order: 6,
    published: true,
  },
]

const insightPosts = [
  {
    title: 'Drug Use Trends in Bangladesh: Key Findings',
    summary: 'Analysis of national drug use patterns and implications for policy and intervention strategies.',
    content: 'Recent national-level studies indicate evolving patterns of stimulant use across urban and peri-urban populations in Bangladesh. The research draws on large-scale quantitative surveys, administrative datasets from treatment centres, and qualitative interviews conducted across six divisions.\n\nFindings point to significant shifts in substance type, demographic profile of users, and geographic distribution of drug-related harm — all of which have direct consequences for existing prevention and treatment infrastructure.',
    image: '/assets/img1.png',
    slug: 'drug-use-trends-in-bangladesh-key-findings',
    published: true,
  },
  {
    title: 'HIV Key Population Mapping: Strategic Implications',
    summary: 'Insights from national mapping studies to improve targeted HIV prevention and service delivery.',
    content: 'National HIV key population mapping studies in Bangladesh provide critical evidence on the size, distribution, and characteristics of populations at higher risk of HIV infection.\n\nRecent mapping exercises reveal dynamic geographic shifts, hidden population clusters, and service access gaps that challenge traditional program targeting approaches.',
    image: '/assets/img2.png',
    slug: 'hiv-key-population-mapping-strategic-implications',
    published: true,
  },
  {
    title: 'Data Quality Challenges in National Surveys',
    summary: 'Key risks in large-scale survey systems and approaches to strengthen data reliability.',
    content: 'Large-scale national surveys in Bangladesh generate critical evidence for government planning, donor programming, and policy development.\n\nHowever, systematic risks in survey design, field operations, data management, and quality assurance can undermine the reliability of findings.',
    image: '/assets/img3.png',
    slug: 'data-quality-challenges-in-national-surveys',
    published: true,
  },
  {
    title: 'Optimizing Immunization Data Systems (EPI)',
    summary: 'Improving data accuracy and monitoring frameworks for national immunization programs.',
    content: "RMCL was engaged to assess and strengthen data management systems under Bangladesh's Expanded Programme on Immunization (EPI).\n\nThe engagement identified critical gaps in data completeness, validation practices, and downstream use of routine immunization data for programme decision-making.",
    image: '/assets/img4.png',
    slug: 'optimizing-immunization-data-systems',
    published: true,
  },
  {
    title: 'Agriculture Baseline Study: Lessons Learned',
    summary: 'Field-level insights from large-scale baseline surveys in agricultural systems.',
    content: 'RMCL has conducted baseline surveys across agricultural programme areas in Bangladesh, generating foundational data for project monitoring and evaluation frameworks.\n\nThese assignments have revealed operational and methodological challenges specific to rural and agricultural data collection contexts.',
    image: '/assets/img5.png',
    slug: 'agriculture-baseline-study-lessons-learned',
    published: true,
  },
  {
    title: 'Strengthening Drug Monitoring Systems in Bangladesh',
    summary: 'Policy recommendations for building a robust national drug surveillance system.',
    content: 'Bangladesh requires a stronger, integrated drug monitoring system to track emerging substances, geographic hotspots, treatment demand, relapse patterns, and policy impact.\n\nCurrent information sources are often fragmented across enforcement, treatment, health, and community-level systems.',
    image: '/assets/img6.png',
    slug: 'strengthening-drug-monitoring-systems',
    published: true,
  },
]

async function main() {
  console.log('Seeding database...')

  for (const item of aboutItems) {
    await prisma.aboutItem.upsert({
      where: { slug: item.slug },
      update: item,
      create: item,
    })
  }
  console.log(`✓ Seeded ${aboutItems.length} about items`)

  for (const post of insightPosts) {
    await prisma.insightPost.upsert({
      where: { slug: post.slug },
      update: post,
      create: post,
    })
  }
  console.log(`✓ Seeded ${insightPosts.length} insight posts`)

  await prisma.cmsSetting.upsert({
    where: { key: 'about_initialized' },
    update: { value: 'true' },
    create: { key: 'about_initialized', value: 'true' },
  })
  console.log('✓ about_initialized flag set')

  await prisma.cmsSetting.upsert({
    where: { key: 'insights_initialized' },
    update: { value: 'true' },
    create: { key: 'insights_initialized', value: 'true' },
  })
  console.log('✓ insights_initialized flag set')

  await prisma.cmsSetting.upsert({
    where: { key: 'cms_initialized' },
    update: { value: 'true' },
    create: { key: 'cms_initialized', value: 'true' },
  })
  console.log('✓ cms_initialized flag set')

  console.log('Done!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
    await pool.end()
  })
