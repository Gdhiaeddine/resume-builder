'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/container'
import { ArticleCard } from './ArticleCard'
import { Article } from './data'

interface TrendingGridProps {
  articles: Article[]
}

export function TrendingGrid({ articles }: TrendingGridProps) {
  return (
    <section className="py-12 lg:py-16">
      <Container>
        <div className="mb-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-foreground sm:text-3xl"
          >
            Trending Articles
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-2 text-muted-foreground"
          >
            Most popular articles this week
          </motion.p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.slice(0, 6).map((article, index) => (
            <ArticleCard key={article.id} article={article} index={index} />
          ))}
        </div>
      </Container>
    </section>
  )
}
