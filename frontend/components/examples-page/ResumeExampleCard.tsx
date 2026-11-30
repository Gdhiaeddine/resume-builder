'use client'

import { motion } from 'framer-motion'
import { Shield, Clock, ArrowRight, Download, Bookmark, Eye } from 'lucide-react'
import { ResumeExample, formatNumber } from './data'
import Link from 'next/link'

interface ResumeExampleCardProps {
  example: ResumeExample
  index: number
}

export function ResumeExampleCard({ example, index }: ResumeExampleCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.03 }}
      className="group relative rounded-2xl border border-border bg-card overflow-hidden transition-all duration-300 hover:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.1)] hover:-translate-y-1"
    >
      {/* Resume Preview */}
      <div className="relative h-48 bg-gradient-to-br from-secondary/50 to-secondary/30 p-4 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center opacity-10 text-8xl font-bold text-primary">
          CV
        </div>
        <div className="relative h-full rounded-lg bg-white p-3 shadow-sm border border-border/50">
          <div className="space-y-1.5">
            <div className="h-2 w-20 rounded bg-primary/20" />
            <div className="h-1.5 w-16 rounded bg-foreground/10" />
            <div className="h-1 w-24 rounded bg-muted-foreground/10" />
            <div className="mt-3 space-y-1">
              <div className="h-1 w-full rounded bg-muted-foreground/5" />
              <div className="h-1 w-3/4 rounded bg-muted-foreground/5" />
              <div className="h-1 w-5/6 rounded bg-muted-foreground/5" />
            </div>
            <div className="mt-2 space-y-1">
              <div className="h-1 w-full rounded bg-muted-foreground/5" />
              <div className="h-1 w-2/3 rounded bg-muted-foreground/5" />
            </div>
          </div>
        </div>
        <div className="absolute top-3 right-3 flex gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2 py-0.5 text-xs font-medium text-success">
            <Shield className="size-3" />
            ATS {example.atsScore}%
          </span>
        </div>
        <div className="absolute bottom-3 left-3">
          <span className="text-3xl">{example.icon}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <span className="inline-flex items-center rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
            {example.industry}
          </span>
          <span className="inline-flex items-center rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-muted-foreground">
            {example.experienceLevel}
          </span>
        </div>

        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
          {example.title}
        </h3>

        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
          {example.description}
        </p>

        <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Eye className="size-3.5" />
            {formatNumber(example.views)}
          </div>
          <div className="flex items-center gap-1">
            <Download className="size-3.5" />
            {formatNumber(example.downloads)}
          </div>
          <div className="flex items-center gap-1">
            <Clock className="size-3.5" />
            {example.readingTime} min
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <Link
            href={`/examples/${example.slug}`}
            className="flex-1 flex items-center justify-center gap-1 rounded-xl border border-border px-4 py-2.5 text-sm font-medium text-foreground hover:bg-secondary transition-colors"
          >
            View Example
          </Link>
          <Link
            href="/create"
            className="flex-1 flex items-center justify-center gap-1 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary/90 transition-colors"
          >
            Use This Resume
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  )
}
