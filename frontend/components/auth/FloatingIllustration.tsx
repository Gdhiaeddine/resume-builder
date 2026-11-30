'use client'

import { motion } from 'framer-motion'
import { Badge } from '@/components/badge'
import { Sparkles, Shield, Check, FileText, Bot, Star } from 'lucide-react'
import { FeatureCard } from './FeatureCard'

const features = [
  {
    icon: Check,
    title: 'Auto Save',
    description: 'Your resumes are safely stored in the cloud.',
  },
  {
    icon: Shield,
    title: 'ATS Optimized',
    description: 'Create resumes that pass applicant tracking systems.',
  },
  {
    icon: Bot,
    title: 'AI Writing Assistant',
    description: 'Improve your resume with AI.',
  },
]

export function FloatingIllustration() {
  return (
    <div className="relative z-10 flex flex-col items-start justify-center h-full px-12 xl:px-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Badge className="mb-6 inline-flex">
          <Sparkles className="size-4 text-primary" />
          Welcome Back
        </Badge>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-4xl font-bold tracking-tight text-foreground xl:text-5xl"
      >
        Continue Building Your{' '}
        <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
          Professional Resume
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-4 text-lg text-muted-foreground max-w-lg"
      >
        Log in to access your resumes, templates, cover letters, and AI-powered career tools.
      </motion.p>

      {/* Feature cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-10 space-y-4"
      >
        {features.map((feature, index) => (
          <FeatureCard key={feature.title} feature={feature} index={index} />
        ))}
      </motion.div>

      {/* Floating illustration */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="relative mt-12 w-full max-w-lg"
      >
        {/* Main dashboard mockup */}
        <div className="relative rounded-2xl border border-white/60 bg-white/80 backdrop-blur-sm p-3 shadow-xl">
          <div className="rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 p-4">
            {/* Browser chrome */}
            <div className="flex items-center gap-1.5 mb-3">
              <div className="size-2.5 rounded-full bg-red-400" />
              <div className="size-2.5 rounded-full bg-amber-400" />
              <div className="size-2.5 rounded-full bg-green-400" />
            </div>
            {/* Resume preview */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="h-4 w-1/3 rounded bg-slate-800" />
              <div className="h-2.5 w-1/4 rounded bg-slate-300 mt-2" />
              <div className="h-px w-full bg-slate-200 my-3" />
              <div className="space-y-1.5">
                <div className="h-2 w-full rounded bg-slate-100" />
                <div className="h-2 w-5/6 rounded bg-slate-100" />
                <div className="h-2 w-4/5 rounded bg-slate-100" />
              </div>
              <div className="h-px w-full bg-slate-200 my-3" />
              <div className="flex gap-1.5">
                {['React', 'TS', 'Node'].map((s) => (
                  <div key={s} className="h-5 px-2 rounded-full bg-primary/10 flex items-center">
                    <span className="text-[8px] text-primary font-medium">{s}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Floating ATS badge */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-4 -right-4 rounded-xl border border-white/60 bg-white/90 backdrop-blur-sm p-3 shadow-lg"
        >
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-emerald-100">
              <Shield className="size-4 text-emerald-600" />
            </div>
            <div>
              <p className="text-xs font-semibold text-foreground">ATS Score</p>
              <p className="text-sm font-bold text-emerald-600">98%</p>
            </div>
          </div>
        </motion.div>

        {/* Floating AI badge */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          className="absolute -bottom-4 -left-4 rounded-xl border border-white/60 bg-white/90 backdrop-blur-sm p-3 shadow-lg"
        >
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10">
              <Bot className="size-4 text-primary" />
            </div>
            <div>
              <p className="text-xs font-semibold text-foreground">AI Writing</p>
              <p className="text-xs text-muted-foreground">Powered by GPT-4</p>
            </div>
          </div>
        </motion.div>

        {/* Floating rating */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute top-1/2 -left-8 rounded-xl border border-white/60 bg-white/90 backdrop-blur-sm p-3 shadow-lg hidden xl:block"
        >
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="size-3.5 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <p className="text-[10px] text-muted-foreground mt-1">500K+ users</p>
        </motion.div>
      </motion.div>
    </div>
  )
}
