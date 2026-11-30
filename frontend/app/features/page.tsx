import type { Metadata } from 'next'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { FeaturesHero } from '@/components/features-page/FeaturesHero'
import { FeatureGrid } from '@/components/features-page/FeatureGrid'
import { FeatureSection } from '@/components/features-page/FeatureSection'
import { ComparisonSection } from '@/components/features-page/ComparisonSection'
import { HowItWorks } from '@/components/features-page/HowItWorks'
import { ProductShowcase } from '@/components/features-page/ProductShowcase'
import { BenefitsGrid } from '@/components/features-page/BenefitsGrid'
import { Testimonials } from '@/components/features-page/Testimonials'
import { FAQ } from '@/components/features-page/FAQ'
import { FinalCTA } from '@/components/final-cta'
import {
  FileText,
  Sparkles,
  Shield,
  Palette,
  Download,
  Briefcase,
  BarChart3,
} from 'lucide-react'

export const metadata: Metadata = {
  title:
    'Resume Builder Features — ATS Templates, AI Writing, PDF Export | ResumePro',
  description:
    'Explore ResumePro features: professional resume builder, ATS optimization, AI writing assistant, live preview, customizable templates, one-click PDF export, cover letter builder, and cloud saving.',
  keywords: [
    'resume builder',
    'free resume builder',
    'online resume builder',
    'ATS resume builder',
    'AI resume builder',
    'resume templates',
    'resume creator',
    'CV builder',
    'professional resume maker',
    'resume generator',
    'resume maker',
    'cover letter builder',
    'ATS resume',
    'resume templates free',
    'professional resume',
    'job application',
  ],
  openGraph: {
    title: 'Resume Builder Features — ATS Templates, AI Writing, PDF Export',
    description:
      'Explore ResumePro features: professional resume builder, ATS optimization, AI writing assistant, live preview, customizable templates, one-click PDF export.',
    url: 'https://www.resumepro.com/features',
    siteName: 'ResumePro',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Resume Builder Features — ATS Templates, AI Writing, PDF Export',
    description:
      'Explore ResumePro features: professional resume builder, ATS optimization, AI writing assistant, live preview, customizable templates, one-click PDF export.',
  },
  alternates: {
    canonical: 'https://www.resumepro.com/features',
  },
}

const softwareApplicationSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'ResumePro',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  description:
    'Professional resume builder with ATS optimization, AI writing assistance, and customizable templates.',
  url: 'https://www.resumepro.com',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    ratingCount: '12500',
  },
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'ResumePro',
  url: 'https://www.resumepro.com',
  logo: 'https://www.resumepro.com/logo.png',
  sameAs: [
    'https://twitter.com/resumepro',
    'https://linkedin.com/company/resumepro',
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://www.resumepro.com',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Features',
      item: 'https://www.resumepro.com/features',
    },
  ],
}

export default function FeaturesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareApplicationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      <div className="min-h-screen bg-background">
        <Navbar />

        <main>
          <FeaturesHero />

          <FeatureGrid />

          <FeatureSection
            title="Resume Builder"
            heading="Professional Resume Builder"
            description="Our intuitive resume builder makes it easy to create professional resumes. Add sections, customize layouts, and build your perfect resume with our drag-and-drop interface."
            benefits={[
              'Drag-and-drop section reordering',
              'Real-time preview as you edit',
              'Smart content suggestions',
              'Multiple section templates',
              'Customizable fonts and colors',
            ]}
            icon={<FileText className="size-4" />}
            color="bg-blue-50 text-blue-600"
          />

          <FeatureSection
            title="AI Writing"
            heading="AI-Powered Writing Assistant"
            description="Let our AI help you write powerful resume content. From bullet points to professional summaries, our AI assistant crafts compelling content that highlights your achievements."
            benefits={[
              'AI-generated bullet points',
              'Professional summary writing',
              'Achievement quantification',
              'Industry-specific keywords',
              'Tone and style optimization',
            ]}
            reversed
            icon={<Sparkles className="size-4" />}
            color="bg-purple-50 text-purple-600"
          />

          <FeatureSection
            title="ATS Optimization"
            heading="ATS Resume Checker"
            description="Ensure your resume passes applicant tracking systems with our built-in ATS checker. Get a compatibility score and actionable recommendations to improve your resume."
            benefits={[
              'Real-time ATS scoring',
              'Keyword optimization',
              'Format compatibility check',
              'Industry-specific recommendations',
              'Before/after comparison',
            ]}
            icon={<Shield className="size-4" />}
            color="bg-emerald-50 text-emerald-600"
          />

          <FeatureSection
            title="Templates"
            heading="Professional Resume Templates"
            description="Choose from dozens of recruiter-approved templates designed for every industry and career level. Each template is ATS-friendly and customizable."
            benefits={[
              '100+ professional templates',
              'ATS-friendly designs',
              'Industry-specific layouts',
              'Fully customizable colors',
              'Regular new additions',
            ]}
            reversed
            icon={<Palette className="size-4" />}
            color="bg-pink-50 text-pink-600"
          />

          <FeatureSection
            title="PDF Export"
            heading="One-Click PDF Export"
            description="Download your resume as a high-quality PDF with perfect formatting. Our export preserves fonts, spacing, and layout for both digital and print."
            benefits={[
              'Print-ready quality',
              'Preserves all formatting',
              'Optimized file size',
              'Compatible with all devices',
              'Shareable link option',
            ]}
            icon={<Download className="size-4" />}
            color="bg-orange-50 text-orange-600"
          />

          <FeatureSection
            title="Cover Letters"
            heading="Cover Letter Generator"
            description="Create matching cover letters that complement your resume. Our templates and AI help you write compelling cover letters that stand out."
            benefits={[
              'Matching cover letter templates',
              'AI-powered content suggestions',
              'Customizable for each job',
              'Professional formatting',
              'One-click download',
            ]}
            reversed
            icon={<Briefcase className="size-4" />}
            color="bg-indigo-50 text-indigo-600"
          />

          <FeatureSection
            title="Job Matching"
            heading="Job-Specific Resume Optimization"
            description="Tailor your resume for specific job postings. Our AI analyzes job descriptions and suggests optimizations to increase your match rate."
            benefits={[
              'Job description analysis',
              'Keyword matching',
              'Skill gap identification',
              'Customization suggestions',
              'Match score tracking',
            ]}
            icon={<BarChart3 className="size-4" />}
            color="bg-teal-50 text-teal-600"
          />

          <FeatureSection
            title="Analytics"
            heading="Resume Analytics"
            description="Track your resume performance with built-in analytics. See how many views your resume gets and optimize for better results."
            benefits={[
              'View tracking',
              'Download analytics',
              'Performance insights',
              'A/B testing support',
              'Conversion metrics',
            ]}
            reversed
            icon={<BarChart3 className="size-4" />}
            color="bg-cyan-50 text-cyan-600"
          />

          <ComparisonSection />

          <HowItWorks />

          <ProductShowcase />

          <BenefitsGrid />

          <Testimonials />

          <FAQ />

          <FinalCTA />
        </main>

        <Footer />
      </div>
    </>
  )
}
