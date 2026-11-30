'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/container'
import { Button } from '@/components/button'
import { ArrowRight, Check } from 'lucide-react'
import Link from 'next/link'

interface FeatureSectionProps {
  title: string
  heading: string
  description: string
  benefits: string[]
  reversed?: boolean
  icon: React.ReactNode
  color: string
}

export function FeatureSection({
  title,
  heading,
  description,
  benefits,
  reversed = false,
  icon,
  color,
}: FeatureSectionProps) {
  return (
    <section className="py-16 lg:py-24">
      <Container>
        <div
          className={`grid gap-12 lg:grid-cols-2 lg:items-center ${
            reversed ? 'lg:grid-flow-col-dense' : ''
          }`}
        >
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: reversed ? 40 : -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={reversed ? 'lg:col-start-2' : ''}
          >
            <div className={`mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium ${color}`}>
              {icon}
              {title}
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {heading}
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              {description}
            </p>

            <ul className="mt-8 space-y-3">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <div className="flex size-5 shrink-0 items-center justify-center rounded-full bg-success/10 mt-0.5">
                    <Check className="size-3 text-success" />
                  </div>
                  <span className="text-muted-foreground">{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Link href="/create">
                <Button variant="primary" size="lg">
                  Get Started Free
                  <ArrowRight className="size-4" />
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Illustration */}
          <motion.div
            initial={{ opacity: 0, x: reversed ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className={`relative ${reversed ? 'lg:col-start-1' : ''}`}
          >
            <div className="relative rounded-3xl border border-border bg-secondary/50 p-8">
              <div className="rounded-2xl bg-white p-6 shadow-lg">
                <div className="space-y-4">
                  <div className="h-6 w-1/3 rounded bg-slate-800" />
                  <div className="h-3 w-1/4 rounded bg-slate-300" />
                  <div className="h-px w-full bg-slate-200" />
                  <div className="space-y-2">
                    <div className="h-2 w-full rounded bg-slate-100" />
                    <div className="h-2 w-5/6 rounded bg-slate-100" />
                    <div className="h-2 w-4/5 rounded bg-slate-100" />
                  </div>
                  <div className="h-px w-full bg-slate-200" />
                  <div className="space-y-2">
                    <div className="h-2 w-1/3 rounded bg-slate-100" />
                    <div className="h-2 w-full rounded bg-slate-100" />
                    <div className="h-2 w-3/4 rounded bg-slate-100" />
                  </div>
                  <div className="h-px w-full bg-slate-200" />
                  <div className="flex gap-2">
                    {['React', 'TypeScript', 'Node.js'].map((skill) => (
                      <div
                        key={skill}
                        className="h-6 px-3 rounded-full bg-primary/10 flex items-center"
                      >
                        <span className="text-xs text-primary">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
