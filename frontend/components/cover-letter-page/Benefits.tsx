'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/container'
import { FileText, Shield, Users, Settings, Sparkles, Wand2 } from 'lucide-react'

const benefits = [
  {
    icon: FileText,
    title: 'Professional Examples',
    description: 'Access 50+ professionally written cover letter examples for every industry.',
  },
  {
    icon: Shield,
    title: 'ATS Friendly',
    description: 'All examples are optimized to pass applicant tracking systems.',
  },
  {
    icon: Users,
    title: 'Recruiter Approved',
    description: 'Examples designed with input from hiring managers and recruiters.',
  },
  {
    icon: Settings,
    title: 'Easy to Customize',
    description: 'Personalize any example in minutes with our easy-to-use editor.',
  },
  {
    icon: Sparkles,
    title: 'Free Templates',
    description: 'Start with free templates and upgrade when you need more features.',
  },
  {
    icon: Wand2,
    title: 'AI Assisted',
    description: 'Let AI help you write and improve your cover letter content.',
  },
]

export function Benefits() {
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
            Why Use Our Cover Letter Examples
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-lg text-muted-foreground"
          >
            Everything you need to create a standout cover letter
          </motion.p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="rounded-3xl border border-border bg-card p-6 transition-all duration-300 hover:shadow-lg hover:border-primary/20"
            >
              <div className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <benefit.icon className="size-6" />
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
