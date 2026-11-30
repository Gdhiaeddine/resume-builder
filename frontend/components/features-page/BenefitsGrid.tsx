'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/container'
import {
  TrendingUp,
  Clock,
  Shield,
  Users,
  Palette,
  Pencil,
  Cloud,
  Award,
} from 'lucide-react'

const benefits = [
  {
    icon: TrendingUp,
    title: 'Land More Interviews',
    description: 'Our users get 3x more interview callbacks with ATS-optimized resumes.',
  },
  {
    icon: Clock,
    title: 'Save Time',
    description: 'Create a professional resume in under 5 minutes with our smart builder.',
  },
  {
    icon: Shield,
    title: 'ATS Friendly',
    description: 'Every template passes applicant tracking systems with a 98% success rate.',
  },
  {
    icon: Users,
    title: 'Recruiter Approved',
    description: 'Templates designed with input from hiring managers and recruiters.',
  },
  {
    icon: Palette,
    title: 'Beautiful Templates',
    description: 'Choose from dozens of professionally designed templates for any industry.',
  },
  {
    icon: Pencil,
    title: 'Easy Editing',
    description: 'Intuitive drag-and-drop builder with real-time preview.',
  },
  {
    icon: Cloud,
    title: 'Cloud Sync',
    description: 'Access your resumes from any device with automatic cloud saving.',
  },
  {
    icon: Award,
    title: 'Professional Design',
    description: 'Stand out with stunning typography and layouts that impress.',
  },
]

export function BenefitsGrid() {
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
            Benefits That Matter
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-lg text-muted-foreground"
          >
            Why thousands of job seekers choose ResumePro
          </motion.p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group rounded-3xl border border-border bg-card p-6 text-center transition-all duration-300 hover:shadow-lg hover:border-primary/20"
            >
              <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <benefit.icon className="size-7" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">{benefit.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
