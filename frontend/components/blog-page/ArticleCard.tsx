'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Clock, Eye, Heart, Calendar, Bookmark, ArrowRight } from 'lucide-react'
import { Article, formatDate, formatViews } from './data'
import { cn } from '@/lib/utils'
import Link from 'next/link'

interface ArticleCardProps {
  article: Article
  index: number
  variant?: 'default' | 'compact'
}

export function ArticleCard({ article, index, variant = 'default' }: ArticleCardProps) {
  const [isBookmarked, setIsBookmarked] = useState(false)

  if (variant === 'compact') {
    return (
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.05 }}
        className="group flex gap-4 rounded-2xl border border-border bg-card p-4 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
      >
        <div className="size-20 shrink-0 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
          <span className="text-2xl">📄</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold text-primary">{article.category}</span>
            <span className="text-xs text-muted-foreground">·</span>
            <span className="text-xs text-muted-foreground">{article.readingTime} min</span>
          </div>
          <h3 className="font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
            {article.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-1 mt-1">{article.excerpt}</p>
        </div>
      </motion.article>
    )
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="group relative rounded-3xl border border-border bg-card overflow-hidden transition-all duration-300 hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.12)] hover:-translate-y-1"
    >
      {/* Thumbnail */}
      <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-primary/10 to-primary/5">
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-4xl">📝</span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
            {article.category}
          </span>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="size-3" />
            {article.readingTime} min read
          </div>
        </div>

        <Link href={`/blog/${article.slug}`}>
          <h3 className="text-lg font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
            {article.title}
          </h3>
        </Link>

        <p className="mt-2 text-sm text-muted-foreground line-clamp-2 leading-relaxed">
          {article.excerpt}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <div className="size-6 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-[10px]">
                {article.author.name.charAt(0)}
              </div>
              <span>{article.author.name}</span>
            </div>
            <span>·</span>
            <div className="flex items-center gap-1">
              <Calendar className="size-3" />
              {formatDate(article.publishedAt)}
            </div>
          </div>

          <button
            onClick={() => setIsBookmarked(!isBookmarked)}
            className={cn(
              'rounded-lg p-1.5 transition-colors',
              isBookmarked
                ? 'text-primary bg-primary/10'
                : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
            )}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark article'}
          >
            <Bookmark className={cn('size-4', isBookmarked && 'fill-current')} />
          </button>
        </div>

        <div className="mt-4 flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Eye className="size-3.5" />
              {formatViews(article.views)}
            </div>
            <div className="flex items-center gap-1">
              <Heart className="size-3.5" />
              {formatViews(article.likes)}
            </div>
          </div>

          <Link
            href={`/blog/${article.slug}`}
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            Read More
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  )
}
