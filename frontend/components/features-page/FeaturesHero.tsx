'use client'

import { Container } from '@/components/container'
import { Button } from '@/components/button'
import { Badge } from '@/components/badge'
import { motion } from 'framer-motion'
import { Sparkles, ArrowRight, Check } from 'lucide-react'
import Link from 'next/link'

const features = [
  'ATS-optimized templates',
  'AI-powered writing assistant',
  'Professional designs',
  'One-click PDF export',
]

export function FeaturesHero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-16 lg:pt-40 lg:pb-24">
      {/* Background gradients */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-b from-primary/5 via-primary/3 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-20 right-0 w-[400px] h-[400px] bg-gradient-to-bl from-primary/8 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-40 left-0 w-[300px] h-[300px] bg-gradient-to-tr from-primary/5 to-transparent rounded-full blur-3xl" />
      </div>

      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Left content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge className="mb-6 inline-flex">
                <Sparkles className="size-4 text-primary" />
                Resume Builder Features
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            >
              Everything You Need to Create the{' '}
              <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
                Perfect Resume
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-lg leading-relaxed text-muted-foreground lg:text-xl"
            >
              Create ATS-friendly resumes, customize professional templates, use AI
              writing tools, and download recruiter-ready PDFs in minutes.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <Link href="/create">
                <Button variant="primary" size="lg">
                  Create Resume Free
                  <ArrowRight className="size-4" />
                </Button>
              </Link>
              <Link href="/templates">
                <Button variant="secondary" size="lg">
                  Browse Templates
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-10 grid grid-cols-2 gap-3"
            >
              {features.map((feature, i) => (
                <div key={feature} className="flex items-center gap-2">
                  <div className="flex size-5 items-center justify-center rounded-full bg-success/10">
                    <Check className="size-3 text-success" />
                  </div>
                  <span className="text-sm text-muted-foreground">{feature}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right illustration */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative rounded-3xl border border-border bg-card p-2 shadow-2xl">
              <div className="rounded-2xl bg-secondary/50 p-6">
                {/* Simulated builder interface */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <div className="size-3 rounded-full bg-red-400" />
                    <div className="size-3 rounded-full bg-amber-400" />
                    <div className="size-3 rounded-full bg-green-400" />
                    <div className="ml-4 h-2 flex-1 rounded-full bg-border" />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="col-span-1 space-y-3">
                      <div className="h-8 rounded-lg bg-primary/10" />
                      <div className="h-8 rounded-lg bg-border/50" />
                      <div className="h-8 rounded-lg bg-border/50" />
                      <div className="h-8 rounded-lg bg-border/50" />
                      <div className="h-8 rounded-lg bg-border/50" />
                    </div>
                    <div className="col-span-2 rounded-xl bg-white p-4 shadow-sm">
                      <div className="space-y-3">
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
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="absolute -bottom-6 -left-6 rounded-2xl border border-border bg-card p-4 shadow-xl"
            >
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-success/10">
                  <Check className="size-5 text-success" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">ATS Score</p>
                  <p className="text-2xl font-bold text-success">98%</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="absolute -top-4 -right-4 rounded-2xl border border-border bg-card p-4 shadow-xl"
            >
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10">
                  <Sparkles className="size-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">AI Writing</p>
                  <p className="text-xs text-muted-foreground">Powered by GPT-4</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
