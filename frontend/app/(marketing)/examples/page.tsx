import type { Metadata } from 'next'
import { ExamplesHero } from '@/components/examples-page/ExamplesHero'
import { FeaturedExamples } from '@/components/examples-page/FeaturedExamples'
import { ResumeExamplesGrid } from '@/components/examples-page/ResumeExamplesGrid'
import { CategoryGrid } from '@/components/examples-page/CategoryGrid'
import { IndustryGrid } from '@/components/examples-page/IndustryGrid'
import { HowToUse } from '@/components/examples-page/HowToUse'
import { Benefits } from '@/components/examples-page/Benefits'
import { FAQ } from '@/components/examples-page/FAQ'
import { FinalCTA } from '@/components/final-cta'

export const metadata: Metadata = {
  title: 'Resume Examples for Every Profession | ResumePro',
  description:
    'Browse professionally written resume examples for hundreds of careers. Learn how to structure your resume, highlight your skills, and land more interviews with ATS-friendly examples.',
  keywords: [
    'resume examples',
    'resume samples',
    'professional resume',
    'ATS resume',
    'resume templates',
    'job application resume',
    'career resume examples',
  ],
  openGraph: {
    title: 'Resume Examples for Every Profession | ResumePro',
    description:
      'Browse 60+ professionally written resume examples for every industry and experience level. ATS-optimized and recruiter-approved.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Resume Examples for Every Profession | ResumePro',
    description:
      'Browse 60+ professionally written resume examples for every industry and experience level.',
  },
}

export default function ExamplesPage() {
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Resume Examples for Every Profession',
    description:
      'Browse professionally written resume examples for hundreds of careers. ATS-optimized and recruiter-approved.',
    url: 'https://resumepro.app/examples',
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://resumepro.app' },
      { '@type': 'ListItem', position: 2, name: 'Resume Examples', item: 'https://resumepro.app/examples' },
    ],
  }

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'ResumePro',
    url: 'https://resumepro.app',
    logo: 'https://resumepro.app/logo.png',
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />

      <ExamplesHero />
      <FeaturedExamples />
      <ResumeExamplesGrid />
      <CategoryGrid />
      <IndustryGrid />
      <HowToUse />
      <Benefits />
      <FAQ />
      <FinalCTA />
    </>
  )
}
