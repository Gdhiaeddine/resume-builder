'use client'

import { motion } from 'framer-motion'
import { Calendar, Clock, Eye, Heart, Share2, Bookmark } from 'lucide-react'
import { Article, formatDate, formatViews } from './data'

interface ArticleHeroProps {
  article: Article
}

export function ArticleHero({ article }: ArticleHeroProps) {
  return (
    <header className="pb-8 border-b border-border">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Meta */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            {article.category}
          </span>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Clock className="size-3.5" />
            {article.readingTime} min read
          </div>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Calendar className="size-3.5" />
            {formatDate(article.publishedAt)}
          </div>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          {article.title}
        </h1>

        {/* Excerpt */}
        <p className="mt-4 text-lg text-muted-foreground leading-relaxed max-w-3xl">
          {article.excerpt}
        </p>

        {/* Author & Actions */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="size-12 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center text-primary font-semibold text-lg">
              {article.author.name.charAt(0)}
            </div>
            <div>
              <p className="font-semibold text-foreground">{article.author.name}</p>
              <p className="text-sm text-muted-foreground">{article.author.role}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Eye className="size-4" />
              {formatViews(article.views)} views
            </div>
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Heart className="size-4" />
              {formatViews(article.likes)}
            </div>
          </div>
        </div>

        {/* Updated date */}
        {article.updatedAt !== article.publishedAt && (
          <p className="mt-4 text-sm text-muted-foreground">
            Updated on {formatDate(article.updatedAt)}
          </p>
        )}
      </motion.div>
    </header>
  )
}
