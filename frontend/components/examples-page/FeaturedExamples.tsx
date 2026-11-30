'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Container } from '@/components/container'
import { SearchBar } from './SearchBar'
import { ResumeExampleCard } from './ResumeExampleCard'
import { resumeExamples, filterExamples, industries, experienceLevels } from './data'

export function FeaturedExamples() {
  const featured = resumeExamples.filter((e) => e.featured).slice(0, 6)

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
            Featured Resume Examples
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-2 text-muted-foreground"
          >
            Most popular resume examples chosen by job seekers
          </motion.p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((example, index) => (
            <ResumeExampleCard key={example.id} example={example} index={index} />
          ))}
        </div>
      </Container>
    </section>
  )
}
