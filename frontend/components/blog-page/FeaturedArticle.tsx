'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/container'
import { Button } from '@/components/button'
import { ArrowRight, Clock, Eye, Calendar } from 'lucide-react'
import { Article, formatDate, formatViews } from './data'
import Link from 'next/link'

interface FeaturedArticleProps {
  article: Article
}

export function FeaturedArticle({ article }: FeaturedArticleProps) {
  return (
    <section className="py-12 lg:py-16">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl border border-border bg-card"
        >
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Image */}
            <div className="relative aspect-[16/10] lg:aspect-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-2xl bg-white/80 shadow-lg">
                    <span className="text-3xl">📝</span>
                  </div>
                  <p className="text-sm font-medium text-primary">Featured Article</p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-col justify-center p-8 lg:p-12">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  {article.category}
                </span>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="size-3" />
                  {article.readingTime} min read
                </div>
              </div>

              <h2 className="text-2xl font-bold text-foreground sm:text-3xl lg:text-4xl">
                {article.title}
              </h2>

              <p className="mt-4 text-muted-foreground leading-relaxed">
                {article.excerpt}
              </p>

              <div className="mt-6 flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm">
                    {article.author.name.charAt(0)}
                  </div>
                  <span>{article.author.name}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="size-3.5" />
                  {formatDate(article.publishedAt)}
                </div>
                <div className="flex items-center gap-1">
                  <Eye className="size-3.5" />
                  {formatViews(article.views)}
                </div>
              </div>

              <div className="mt-8">
                <Link href={`/blog/${article.slug}`}>
                  <Button variant="primary" size="lg">
                    Read Article
                    <ArrowRight className="size-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
