'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { CoverLetterExample } from './data'

interface RelatedExamplesProps {
  currentSlug: string
  industry: string
}

function getRelatedExamples(
  currentSlug: string,
  industry: string
): CoverLetterExample[] {
  const { examples } = require('./data')
  return examples
    .filter(
      (e: CoverLetterExample) =>
        e.slug !== currentSlug && e.industry === industry
    )
    .slice(0, 3)
}

export function RelatedExamples({ currentSlug, industry }: RelatedExamplesProps) {
  const related = getRelatedExamples(currentSlug, industry)

  if (related.length === 0) return null

  return (
    <section className="py-12 lg:py-16 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground">Related Examples</h2>
          <p className="mt-2 text-muted-foreground">
            More cover letters in {industry}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((example: CoverLetterExample, index: number) => (
            <motion.article
              key={example.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group rounded-2xl border border-border bg-card p-5 transition-all hover:shadow-lg hover:-translate-y-1"
            >
              <div className="text-3xl mb-3">{example.icon}</div>
              <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                {example.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                {example.description}
              </p>
              <div className="mt-4">
                <Link
                  href={`/cover-letter-examples/${example.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                >
                  View Example
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
