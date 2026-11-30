'use client'

import { Footer } from '@/components/footer'
import { Navbar } from '@/components/navbar'
import { AlgeriaHero } from '@/components/jobs/algeria-hero'
import { AlgerianLogoCloud } from '@/components/jobs/algerian-logo-cloud'
import { TrendingSectors } from '@/components/jobs/trending-sectors'
import { WilayaExplorer } from '@/components/jobs/wilaya-explorer'
import { FeaturedJobs } from '@/components/jobs/featured-jobs'
import { CvBuilderPromo } from '@/components/jobs/cv-builder-promo'
import { RecruiterBanner } from '@/components/jobs/recruiter-banner'
import { AlgeriaTestimonials } from '@/components/jobs/algeria-testimonials'
import { AlgeriaFAQ } from '@/components/jobs/algeria-faq'
import { FinalCTA } from '@/components/final-cta'
import { Templates } from '@/components/templates'
import { ALGERIA_FAQS, FEATURED_ALGERIAN_JOBS } from '@/lib/algeria-data'
import { useState } from 'react'

export default function Page() {
  const [searchKeyword, setSearchKeyword] = useState('')
  const [searchWilaya, setSearchWilaya] = useState('')
  const [searchSector, setSearchSector] = useState('')

  const handleHeroSearch = (keyword: string, wilaya: string) => {
    setSearchKeyword(keyword)
    setSearchWilaya(wilaya)
    const el = document.getElementById('featured-jobs-section')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleSectorSelect = (sectorId: string) => {
    setSearchSector(sectorId)
    const el = document.getElementById('featured-jobs-section')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleWilayaSelect = (wilayaCode: string) => {
    setSearchWilaya(wilayaCode)
    const el = document.getElementById('featured-jobs-section')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // Structured Data (JSON-LD) for Algeria Job Portal & CV Builder
  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'EmploiPro Algérie',
    url: 'https://resumepro.app',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://resumepro.app/?q={search_term_string}',
      'query-input': 'required name=search_term_string',
    },
  }

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'EmploiPro Algérie',
    url: 'https://resumepro.app',
    logo: 'https://resumepro.app/logo.png',
    areaServed: {
      '@type': 'Country',
      name: 'Algeria',
    },
  }

  const softwareAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Générateur de CV ATS Algérie — EmploiPro',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web, Mobile, Desktop',
    description:
      'Créateur de CV en ligne gratuit conforme aux normes ATS et aux standards des recruteurs en Algérie.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'DZD',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      ratingCount: '25400',
    },
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: ALGERIA_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }

  const jobPostingsSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: FEATURED_ALGERIAN_JOBS.map((job, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'JobPosting',
        title: job.title,
        description: job.description,
        hiringOrganization: {
          '@type': 'Organization',
          name: job.company,
        },
        jobLocation: {
          '@type': 'Place',
          address: {
            '@type': 'PostalAddress',
            addressLocality: job.wilaya,
            addressCountry: 'DZ',
          },
        },
        employmentType:
          job.contractType === 'CDI'
            ? 'FULL_TIME'
            : job.contractType === 'Stage PFE'
            ? 'INTERN'
            : 'OTHER',
      },
    })),
  }

  return (
    <>
      {/* Structured data for Google Search & Google for Jobs */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingsSchema) }}
      />

      <div className="min-h-screen bg-background selection:bg-emerald-500 selection:text-white">
        <Navbar />

        <main>
          {/* 1. Hero Section with Algerian Job Search & CV quick trigger */}
          <AlgeriaHero onSearch={handleHeroSearch} />

          {/* 2. Top Algerian Employers Social Proof */}
          <AlgerianLogoCloud />

          {/* 3. Trending Sectors in Algeria */}
          <TrendingSectors onSelectSector={handleSectorSelect} />

          {/* 4. Wilaya Explorer Bar */}
          <WilayaExplorer onSelectWilaya={handleWilayaSelect} />

          {/* 5. Main Job Board Feed with Filters & Apply Modal */}
          <FeaturedJobs
            filterKeyword={searchKeyword}
            filterWilaya={searchWilaya}
            filterSector={searchSector}
          />

          {/* 6. AI CV Builder Showcase tailored to Algerian Market */}
          <CvBuilderPromo />

          {/* 7. Resume Templates Gallery */}
          <Templates />

          {/* 8. Algerian Recruiter CTA Banner */}
          <RecruiterBanner />

          {/* 9. Testimonials from Algerian Candidates & Recruiters */}
          <AlgeriaTestimonials />

          {/* 10. Algerian Career & CV FAQ with Schema */}
          <AlgeriaFAQ />

          {/* 11. Final High-Impact CTA */}
          <FinalCTA />
        </main>

        <Footer />
      </div>
    </>
  )
}
