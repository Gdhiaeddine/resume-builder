'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/container'
import { categories } from './data'
import Link from 'next/link'

export function CategoryGrid() {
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
            Popular Categories
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-2 text-muted-foreground"
          >
            Find cover letter examples by industry
          </motion.p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {categories.slice(0, 18).map((category, index) => (
            <motion.button
              key={category.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.03 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 text-left transition-all duration-300 hover:shadow-lg hover:border-primary/20 hover:-translate-y-0.5"
            >
              <div className="text-3xl mb-3">{category.icon}</div>
              <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors text-sm">
                {category.name}
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                {category.count} examples
              </p>
            </motion.button>
          ))}
        </div>
      </Container>
    </section>
  )
}
