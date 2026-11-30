'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Globe, ArrowRight } from 'lucide-react'
import { ArticleAuthor } from './data'

interface AuthorCardProps {
  author: ArticleAuthor
}

export function AuthorCard({ author }: AuthorCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-3xl border border-border bg-card p-8"
    >
      <div className="flex flex-col sm:flex-row items-start gap-6">
        <div className="size-20 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center text-primary font-bold text-2xl shrink-0">
          {author.name.charAt(0)}
        </div>
        <div className="flex-1">
          <p className="text-xs text-primary font-semibold uppercase tracking-wider">
            Written by
          </p>
          <h3 className="text-xl font-bold text-foreground mt-1">{author.name}</h3>
          <p className="text-sm text-muted-foreground mt-0.5">{author.role}</p>
          <p className="mt-3 text-muted-foreground leading-relaxed">{author.bio}</p>

          <div className="mt-4 flex items-center gap-3">
            {author.social.twitter && (
              <a
                href={author.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-9 items-center justify-center rounded-xl border border-border text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                aria-label={`${author.name} on Twitter`}
              >
                <ExternalLink className="size-4" />
              </a>
            )}
            {author.social.linkedin && (
              <a
                href={author.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-9 items-center justify-center rounded-xl border border-border text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                aria-label={`${author.name} on LinkedIn`}
              >
                <Globe className="size-4" />
              </a>
            )}
            <button className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline ml-2">
              More Articles
              <ArrowRight className="size-3.5" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
