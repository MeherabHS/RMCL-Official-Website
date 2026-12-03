/**
 * Homepage hero partner marquee — logos under `public/assets/`.
 */
export interface Partner {
  name: string
  /** Public path to logo relative to site root. */
  logo: string
  alt: string
  /** Render box edge in px — tune per asset so perceived footprint matches peers. */
  logoSize?: number
}

/** Default logo box when `logoSize` is omitted. */
export const DEFAULT_PARTNER_LOGO_SIZE_PX = 200

export const partners: Partner[] = [
  {
    name: 'Directorate General of Health Services, Bangladesh',
    logo: '/assets/dghs.png',
    alt: 'Directorate General of Health Services, Bangladesh logo',
    logoSize: 110,
  },
  {
    name: 'Bangladesh Medical University',
    logo: '/assets/bmmu.jpg',
    alt: 'Bangladesh Medical University logo',
    logoSize: 110,
  },
  {
    name: 'Family Planning Association of Bangladesh',
    logo: '/assets/fpa.png',
    alt: 'Family Planning Association of Bangladesh logo',
    logoSize: 110,
  },
  {
    name: 'ICT Division, Bangladesh',
    logo: '/assets/ict.png',
    alt: 'ICT Division, Bangladesh logo',
    logoSize: 110,
  },
  {
    name: 'Department of Agricultural Extension',
    logo: '/assets/dae.png',
    alt: 'Department of Agricultural Extension logo',
    logoSize: 110,
  },
  {
    name: 'Department of Agricultural Marketing, Bangladesh',
    logo: '/assets/dam.png',
    alt: 'Department of Agricultural Marketing, Bangladesh logo',
    logoSize: 110,
  },
  {
    name: 'Department of Social Services, Bangladesh',
    logo: '/assets/dss.png',
    alt: 'Department of Social Services, Bangladesh logo',
    logoSize: 110,
  },
  {
    name: 'Local Government Engineering Department, Bangladesh',
    logo: '/assets/lged.png',
    alt: 'Local Government Engineering Department, Bangladesh logo',
    logoSize: 150,
  },
  {
    name: 'United Nations',
    logo: '/assets/un-emblem.png',
    alt: 'United Nations emblem',
    logoSize: 52,
  },
  {
    name: 'UNICEF',
    logo: '/assets/unicef.png',
    alt: 'UNICEF logo',
    logoSize: 110,
  },
  {
    name: 'UNAIDS',
    logo: '/assets/unaids.png',
    alt: 'UNAIDS logo',
    logoSize: 110,
  },
  {
    name: 'International Justice Mission',
    logo: '/assets/ijm-logo.webp',
    alt: 'International Justice Mission logo',
    logoSize: 150,
  },
  {
    name: 'Save the Children',
    logo: '/assets/savethechildren.png',
    alt: 'Save the Children logo',
    logoSize: 150,
  },
  {
    name: 'World Bank',
    logo: '/assets/world-bank-img.jpg',
    alt: 'World Bank logo',
    logoSize: 110,
  },
  {
    name: 'International Fund for Agricultural Development, Bangladesh',
    logo: '/assets/ifad.png',
    alt: 'International Fund for Agricultural Development logo',
    logoSize: 100,
  },
  {
    name: 'Monash University',
    logo: '/assets/monash.jpg',
    alt: 'Monash University logo',
    logoSize: 110,
  },
  {
    name: 'University of Georgia',
    logo: '/assets/uga.png',
    alt: 'University of Georgia logo',
    logoSize: 110,
  },
  {
    name: 'Avas',
    logo: '/assets/avas.png',
    alt: 'Avas logo',
    logoSize: 110,
  },
  {
    name: 'Harm Reduction International',
    logo: '/assets/hri.jpeg',
    alt: 'Harm Reduction International logo',
    logoSize: 110,
  },
  {
    name: 'CARE Bangladesh',
    logo: '/assets/care.jpeg',
    alt: 'CARE Bangladesh logo',
    logoSize: 110,
  },
  {
    name: 'Padakkhep Manabik Unnayan Kendra',
    logo: '/assets/pd.jpeg',
    alt: 'Padakkhep Manabik Unnayan Kendra logo',
    logoSize: 110,
  },
  {
    name: 'Potika Unnayan Sangstha',
    logo: '/assets/pus.jpeg',
    alt: 'Potika Unnayan Sangstha logo',
    logoSize: 50,
  },
  {
    name: 'World Vision',
    logo: '/assets/wv.jpeg',
    alt: 'World Vision logo',
    logoSize: 50,
  },
]