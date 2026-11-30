import type { Metadata } from 'next'
import { HeroSection } from '@/components/cover-letter-page/HeroSection'
import { FeaturedExamples } from '@/components/cover-letter-page/FeaturedExamples'
import { ProfessionGrid } from '@/components/cover-letter-page/ProfessionGrid'
import { HowToWrite } from '@/components/cover-letter-page/HowToWrite'
import { Benefits } from '@/components/cover-letter-page/Benefits'
import { FAQ } from '@/components/cover-letter-page/FAQ'
import { FinalCTA } from '@/components/final-cta'

export const metadata: Metadata = {
  title: 'Cover Letter Examples | Free Templates & Samples | Resume Builder',
  description:
    'Browse 50+ free cover letter examples for every industry and experience level. ATS-optimized, recruiter-approved templates you can customize in minutes.',
  keywords: [
    'cover letter examples',
    'cover letter templates',
    'professional cover letter',
    'ATS cover letter',
    'cover letter samples',
    'job application cover letter',
  ],
  openGraph: {
    title: 'Cover Letter Examples | Free Templates & Samples',
    description:
      'Browse 50+ free cover letter examples for every industry. ATS-optimized and recruiter-approved.',
    type: 'website',
  },
}

export default function CoverLetterExamplesPage() {
  return (
    <div id="examples">
      <HeroSection />
      <FeaturedExamples />
      <ProfessionGrid />
      <HowToWrite />
      <Benefits />
      <FAQ />
      <FinalCTA />
    </div>
  )
}
