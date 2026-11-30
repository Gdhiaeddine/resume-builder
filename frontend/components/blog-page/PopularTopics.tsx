'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/container'
import { ArrowRight, TrendingUp } from 'lucide-react'
import { popularTopics } from './data'

export function PopularTopics() {
  return (
    <section className="py-12 lg:py-16 bg-secondary/50">
      <Container>
        <div className="mb-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-foreground sm:text-3xl"
          >
            Popular Topics
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-2 text-muted-foreground"
          >
            Explore our most popular content categories
          </motion.p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {popularTopics.map((topic, index) => (
            <motion.button
              key={topic.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 text-left transition-all duration-300 hover:shadow-lg hover:border-primary/20 hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between mb-3">
                <TrendingUp className="size-5 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="text-xs font-medium text-muted-foreground">
                  {topic.count} articles
                </span>
              </div>
              <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                {topic.title}
              </h3>
              <div className="mt-3 flex items-center gap-1 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                Browse
                <ArrowRight className="size-3.5" />
              </div>
            </motion.button>
          ))}
        </div>
      </Container>
    </section>
  )
}
