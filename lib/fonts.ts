import { Inter } from 'next/font/google'

/**
 * One Inter for the whole site: a single variable file covers every weight the live design uses
 * (300–800) plus the optical-size axis the round 3 design uses (--f-text in r3.css).
 * Loading it once avoids ~10 separate font downloads competing with the hero image on phones.
 */
export const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--f-text', axes: ['opsz'] })
