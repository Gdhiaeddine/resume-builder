'use client'

import { motion } from 'framer-motion'
import { Clock, Shield, Bookmark, ArrowRight } from 'lucide-react'
import { CoverLetterExample } from './data'
import { cn } from '@/lib/utils'
import Link from 'next/link'

interface ExampleCardProps {
  example: CoverLetterExample
  index: number
}

export function ExampleCard({ example, index }: ExampleCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.03 }}
      className="group relative rounded-2xl border border-border bg-card overflow-hidden transition-all duration-300 hover:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.1)] hover:-translate-y-1"
    >
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div className="text-3xl">{example.icon}</div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2 py-0.5 text-xs font-medium text-success">
              <Shield className="size-3" />
              ATS {example.atsScore}%
            </span>
            <button
              className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
              aria-label="Bookmark"
            >
              <Bookmark className="size-4" />
            </button>
          </div>
        </div>

        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
          {example.title}
        </h3>

        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
          {example.description}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-muted-foreground">
            {example.industry}
          </span>
          <span className="inline-flex items-center rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-muted-foreground">
            {example.experienceLevel}
          </span>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="size-3" />
            {example.readingTime} min
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <Link
            href={`/cover-letter-examples/${example.slug}`}
            className="flex-1 flex items-center justify-center gap-1 rounded-xl border border-border px-4 py-2.5 text-sm font-medium text-foreground hover:bg-secondary transition-colors"
          >
            View Example
          </Link>
          <Link
            href="/create"
            className="flex-1 flex items-center justify-center gap-1 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary/90 transition-colors"
          >
            Use Template
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  )
}
