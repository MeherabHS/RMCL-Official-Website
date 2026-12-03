import type { Metadata } from 'next'
import { ContactPage } from '../../components/ui/contact-page'

export const metadata: Metadata = {
  title: 'Contact RMCL',
  description:
    'Contact Research and Management Consultants Ltd (RMCL) for public health research, monitoring and evaluation, technical assistance, digital transformation, policy advisory, and development consulting services in Bangladesh and internationally.',
  keywords: [
    'Contact RMCL',
    'Research Consulting Bangladesh',
    'Public Health Consulting Contact',
    'Monitoring and Evaluation Bangladesh',
    'Development Consulting Firm',
    'RMCL Dhaka Office',
  ],
  alternates: {
    canonical: 'https://rm-consultants.asia/contact',
  },
  openGraph: {
    title: 'Contact RMCL | Research & Management Consultants Ltd',
    description:
      'Get in touch with RMCL for research, public health, ICT, M&E, policy advisory, and development consulting services.',
    url: 'https://rm-consultants.asia/contact',
    type: 'website',
  },
}

export default function Contact() {
  return <ContactPage />
}
