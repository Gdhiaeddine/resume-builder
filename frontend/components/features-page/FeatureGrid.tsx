'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/container'
import {
  FileText,
  Shield,
  Sparkles,
  Eye,
  Palette,
  Download,
  Settings,
  Globe,
  Cloud,
  Share2,
  BookOpen,
  Briefcase,
} from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/button'
import { ArrowRight } from 'lucide-react'

const features = [
  {
    icon: FileText,
    title: 'Professional Resume Builder',
    description:
      'Create professional resumes with our intuitive drag-and-drop builder. Add sections, customize layouts, and build your perfect resume in minutes.',
    color: 'blue',
  },
  {
    icon: Shield,
    title: 'ATS Optimization',
    description:
      'Every template is tested against 50+ applicant tracking systems. Ensure your resume gets past automated filters and into human hands.',
    color: 'green',
  },
  {
    icon: Sparkles,
    title: 'AI Resume Writer',
    description:
      'Let AI help you write powerful bullet points, professional summaries, and job descriptions that highlight your achievements.',
    color: 'purple',
  },
  {
    icon: Eye,
    title: 'Live Resume Preview',
    description:
      'See your resume update in real-time as you edit. What you see is exactly what you get when you download your PDF.',
    color: 'cyan',
  },
  {
    icon: Palette,
    title: 'Professional Templates',
    description:
      'Choose from dozens of recruiter-approved templates designed for every industry and career level.',
    color: 'pink',
  },
  {
    icon: Download,
    title: 'One-Click PDF Export',
    description:
      'Download your resume as a high-quality PDF with perfect formatting. Ready to send to any employer.',
    color: 'orange',
  },
  {
    icon: Settings,
    title: 'Resume Customization',
    description:
      'Customize colors, fonts, spacing, and layout to match your personal brand. Make your resume uniquely yours.',
    color: 'indigo',
  },
  {
    icon: Globe,
    title: 'Multiple Languages',
    description:
      'Create resumes in multiple languages. Perfect for international job seekers and multilingual professionals.',
    color: 'teal',
  },
  {
    icon: Cloud,
    title: 'Cloud Saving',
    description:
      'Your resumes are automatically saved to the cloud. Access them from any device, anytime, anywhere.',
    color: 'blue',
  },
  {
    icon: Share2,
    title: 'Resume Sharing',
    description:
      'Share your resume with a unique link. Perfect for networking and sending your resume to recruiters.',
    color: 'green',
  },
  {
    icon: BookOpen,
    title: 'Cover Letter Builder',
    description:
      'Create matching cover letters that complement your resume. Stand out with a complete application package.',
    color: 'purple',
  },
  {
    icon: Briefcase,
    title: 'Job Matching',
    description:
      'Get personalized template recommendations based on your target job and industry.',
    color: 'amber',
  },
]

const colorMap: Record<string, string> = {
  blue: 'bg-blue-50 text-blue-600',
  green: 'bg-emerald-50 text-emerald-600',
  purple: 'bg-purple-50 text-purple-600',
  cyan: 'bg-cyan-50 text-cyan-600',
  pink: 'bg-pink-50 text-pink-600',
  orange: 'bg-orange-50 text-orange-600',
  indigo: 'bg-indigo-50 text-indigo-600',
  teal: 'bg-teal-50 text-teal-600',
  amber: 'bg-amber-50 text-amber-600',
}

export function FeatureGrid() {
  return (
    <section className="py-20 lg:py-28">
      <Container>
        <div className="mx-auto max-w-2xl text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Powerful Features for Your Job Search
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-lg text-muted-foreground"
          >
            Everything you need to create a professional resume that gets results
          </motion.p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group relative rounded-3xl border border-border bg-card p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              <div
                className={`mb-4 flex size-12 items-center justify-center rounded-2xl ${colorMap[feature.color]}`}
              >
                <feature.icon className="size-6" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
              <div className="mt-4">
                <Link
                  href="/create"
                  className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                >
                  Learn more
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
