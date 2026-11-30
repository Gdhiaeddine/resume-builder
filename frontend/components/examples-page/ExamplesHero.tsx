'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/container'
import { FileText, Shield, Users, Star, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export function ExamplesHero() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20 lg:py-28">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
      <div className="absolute -left-40 top-0 size-80 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -right-40 bottom-0 size-80 rounded-full bg-primary/5 blur-3xl" />

      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-medium text-primary"
          >
            <FileText className="size-4" />
            Professional Resume Examples
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            Resume Examples for Every{' '}
            <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Career and Industry
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-lg text-muted-foreground leading-relaxed"
          >
            Browse professionally written resume examples for hundreds of careers.
            Learn how to structure your resume, highlight your skills, and land more
            interviews with ATS-friendly examples.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link
              href="#examples"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-3.5 text-base font-semibold text-white transition-all hover:bg-primary/90 hover:shadow-lg"
            >
              Browse Examples
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/create"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-8 py-3.5 text-base font-semibold text-foreground transition-all hover:bg-secondary"
            >
              Create Resume Free
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-0 sm:divide-x divide-border"
          >
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-2xl font-bold text-foreground">
                <FileText className="size-5 text-primary" />
                62+
              </div>
              <p className="mt-1 text-sm text-muted-foreground">Examples</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-2xl font-bold text-foreground">
                <Users className="size-5 text-primary" />
                25k+
              </div>
              <p className="mt-1 text-sm text-muted-foreground">Downloads</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-2xl font-bold text-foreground">
                <Star className="size-5 text-primary" />
                4.9/5
              </div>
              <p className="mt-1 text-sm text-muted-foreground">Rating</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-2xl font-bold text-foreground">
                <Shield className="size-5 text-primary" />
                ATS
              </div>
              <p className="mt-1 text-sm text-muted-foreground">Optimized</p>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
