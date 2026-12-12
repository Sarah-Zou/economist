import type { Metadata } from 'next'
import { getNewsletterPageCanonical } from '@/lib/newsletter-pagination'

const title = 'Newsletter | Pricing & Monetization Insights | Sarah Zou'
const description =
  'Selected essays on pricing, packaging and unit economics for technical founders. Browse Sarah Zou’s research notes and Substack archive.'
const canonical = getNewsletterPageCanonical(1)

export const metadata: Metadata = {
  title,
  description,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: { canonical },
  openGraph: { title, description, type: 'website', url: canonical },
  twitter: { card: 'summary_large_image', title, description },
}

export default function NewsletterLayout({ children }: { children: React.ReactNode }) {
  return children
}
