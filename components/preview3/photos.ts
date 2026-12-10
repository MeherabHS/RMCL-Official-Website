/**
 * Every photograph the round 3 site uses, in one place. RMCL's own images come first:
 *   - /assets/*   the live site's own photos (offices, sector images, team)
 *   - /uploads/*  images RMCL uploaded to the CMS (report covers and real fieldwork)
 *   - /assets/field/*  licensed Wikimedia stand-ins, only where RMCL has nothing on the subject
 * `position` is a Tailwind object-position class for frames that need a specific crop.
 */
/** `fit: 'contain'` marks a report cover: shown whole on a light panel, never cropped to fill. */
export type Photo = { src: string; alt: string; position?: string; fit?: 'contain'; /** A 3:4 portrait photo: page heroes show it whole in a matching frame instead of cropping it */ portrait?: boolean }

/** Classes for an <Image fill> showing this photo: covers sit whole and padded, photos fill. */
export const imgClass = (p: Photo) => (p.fit === 'contain' ? 'object-contain p-[6%]' : `object-cover ${p.position ?? ''}`)
/** Background for the frame holding this photo. */
export const frameClass = (p: Photo) => (p.fit === 'contain' ? 'bg-[#EEF3F9]' : 'bg-[#DBE3EF]')

export const P = {
  // RMCL offices
  officeValues: { src: '/assets/hero-bg-v2.jpeg', alt: 'The values wall in the RMCL office in Dhaka', position: 'object-[center_35%]', portrait: true },
  officeWall: { src: '/assets/about-use2.png', alt: 'RMCL office wall reading: together we deliver results where data drives decisions', position: 'object-[center_45%]' },

  // RMCL's own sector images (live homepage)
  publicHealth: { src: '/assets/im1.png', alt: 'A public health research report' },
  livelihoods: { src: '/assets/im2.png', alt: 'Hands holding harvested grain' },
  digital: { src: '/assets/im5.png', alt: 'An analyst working with code and data on screen' },
  // /assets/im6.png (staged team with RMCL logo) is not used: it looks AI-generated, a credibility risk.
  systemsDesign: { src: '/assets/about-us.jpeg', alt: 'Digital system design sketches and user flows pinned to a wall' },

  // RMCL project reports (CMS uploads): only for case studies and insights, never for general service or sector pages
  fieldwork: {
    src: '/uploads/1778596611098-4654f6079fbcb3bbb27a3172.jpeg',
    alt: 'Cover of RMCL’s background research report on operationalising the Krishak Smart Card, with photographs of its field interviews', fit: 'contain',
  },

  // Licensed stand-ins (see photo-credits.json)
  healthWorker: { src: '/assets/field/health-worker-dhaka.jpg', alt: 'A community health worker in Dhaka' },
  ricePlanting: { src: '/assets/field/rice-planting-bd.jpg', alt: 'A farmer transplanting rice seedlings in Bangladesh' },
  household: { src: '/assets/field/village-household-bd.jpg', alt: 'A mother and child at home in a Bangladeshi village' },
  flood: { src: '/assets/field/char-after-flood-bd.jpg', alt: 'Homes on a river island in Bangladesh after a flood' },
  charCrossing: { src: '/assets/field/char-crossing-bd.jpg', alt: 'Villagers crossing a river island in Bangladesh by horse cart and bicycle' },
  dialogueKe: { src: '/assets/field/community-dialogue-ke.jpg', alt: 'Women at a community dialogue in Kajiado County, Kenya' },
  smallholdersKe: { src: '/assets/field/smallholders-ke.jpg', alt: 'Two smallholder farmers tending maize in Kenya' },
  marketKe: { src: '/assets/field/market-road-ke.jpg', alt: 'Bananas carried to market by motorbike near Mount Kenya' },
  greenhouseKe: { src: '/assets/field/greenhouse-ke.jpg', alt: 'A farmer inside a greenhouse in northern Kenya' },
  surveyInterview: { src: '/assets/field/survey-interview.jpg', alt: 'A field researcher interviewing a woman at home with a questionnaire' },
  workshopNotes: { src: '/assets/field/workshop-notes-ke.jpg', alt: 'Workshop participants writing notes around a table' },
  workshopTable: { src: '/assets/field/workshop-table-ke.jpg', alt: 'A facilitated group exercise at a capacity-building workshop' },
  focusGroupWomen: { src: '/assets/field/focus-group-women.jpg', alt: 'Women taking part in a community focus group discussion' },
  dataTeam: { src: '/assets/field/data-analysis-team.jpg', alt: 'A team reviewing data on a screen during an analysis session' },
  focusGroupVillage: { src: '/assets/field/focus-group-village.jpg', alt: 'Villagers in a focus group discussion under a tree' },
  consultation: { src: '/assets/field/consultation-roundtable.jpg', alt: 'Stakeholders around a table at a policy consultation' },
  classroom: { src: '/assets/field/classroom-bd.jpg', alt: 'Students following a presentation in a classroom in Bangladesh' },
} satisfies Record<string, Photo>

/** img1–img6 are RMCL logo placeholders, not photographs; anything showing photos skips them. */
export const isPlaceholderImage = (src?: string | null) => !src || /\/assets\/img[1-6]\.png$/.test(src)
