import type { Metadata } from 'next'

export const metadata: Metadata = {
  title:
    'Resume Tips, Career Advice & Job Search Guides | ResumePro Blog',
  description:
    'Expert resume writing tips, ATS guides, interview advice, cover letter examples, career strategies, and job search resources. Land your dream job with our comprehensive guides.',
  keywords: [
    'resume tips',
    'resume examples',
    'resume templates',
    'CV examples',
    'cover letter examples',
    'career advice',
    'job interview tips',
    'ATS resume',
    'resume writing',
    'online resume maker',
    'professional resume',
    'job search',
    'resume builder',
    'free resume builder',
  ],
  openGraph: {
    title: 'Resume Tips, Career Advice & Job Search Guides | ResumePro Blog',
    description:
      'Expert resume writing tips, ATS guides, interview advice, cover letter examples, career strategies, and job search resources.',
    url: 'https://www.resumepro.com/blog',
    siteName: 'ResumePro',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Resume Tips, Career Advice & Job Search Guides | ResumePro Blog',
    description:
      'Expert resume writing tips, ATS guides, interview advice, cover letter examples, career strategies, and job search resources.',
  },
  alternates: {
    canonical: 'https://www.resumepro.com/blog',
  },
}

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
