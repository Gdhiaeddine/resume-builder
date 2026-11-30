'use client'

import { Container } from '@/components/container'
import { Button } from '@/components/button'
import { Badge } from '@/components/badge'
import { motion } from 'framer-motion'
import { Mail, ArrowRight, FileText, Shield, Bot } from 'lucide-react'
import Link from 'next/link'

export function CoverLetterHero() {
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
                <Mail className="size-4 text-primary" />
                Professional Cover Letter Examples
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            >
              Cover Letter Examples for{' '}
              <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
                Every Profession
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-lg leading-relaxed text-muted-foreground lg:text-xl"
            >
              Browse professionally written cover letter examples for hundreds of
              careers. Learn how to write a compelling cover letter and customize it
              in minutes.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <Button variant="primary" size="lg">
                Browse Examples
                <ArrowRight className="size-4" />
              </Button>
              <Link href="/create">
                <Button variant="secondary" size="lg">
                  Create Cover Letter
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-10 flex items-center gap-8 text-sm text-muted-foreground"
            >
              <div className="flex items-center gap-2">
                <FileText className="size-4 text-primary" />
                <span>50+ Examples</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="size-4 text-primary" />
                <span>ATS Optimized</span>
              </div>
              <div className="flex items-center gap-2">
                <Bot className="size-4 text-primary" />
                <span>AI Assisted</span>
              </div>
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
                {/* Simulated cover letter */}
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
                  <Shield className="size-5 text-success" />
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
                  <Bot className="size-5 text-primary" />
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
