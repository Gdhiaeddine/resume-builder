'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/container'
import { examples } from './data'
import { ExampleCard } from './ExampleCard'

export function FeaturedExamples() {
  const featured = examples.filter((e) => e.featured).slice(0, 6)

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
            Featured Examples
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-2 text-muted-foreground"
          >
            Most popular cover letter examples
          </motion.p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((example, index) => (
            <ExampleCard key={example.id} example={example} index={index} />
          ))}
        </div>
      </Container>
    </section>
  )
}
