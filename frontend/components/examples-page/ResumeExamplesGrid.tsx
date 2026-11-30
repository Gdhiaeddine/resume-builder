'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Container } from '@/components/container'
import { SearchBar } from './SearchBar'
import { ResumeExampleCard } from './ResumeExampleCard'
import { filterExamples, industries, experienceLevels, resumeExamples } from './data'

export function ResumeExamplesGrid() {
  const [search, setSearch] = useState('')
  const [industry, setIndustry] = useState('All')
  const [experienceLevel, setExperienceLevel] = useState('All')

  const filteredExamples = useMemo(
    () => filterExamples(search, industry, experienceLevel),
    [search, industry, experienceLevel]
  )

  return (
    <section className="py-12 lg:py-16" id="examples">
      <Container>
        <div className="mb-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-foreground sm:text-3xl"
          >
            All Resume Examples
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-2 text-muted-foreground"
          >
            Find the perfect example for your profession
          </motion.p>
        </div>

        <div className="mb-6">
          <SearchBar value={search} onChange={setSearch} />
        </div>

        <div className="mb-8 flex flex-wrap gap-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Industry</label>
            <select
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="rounded-xl border border-border bg-card px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            >
              {industries.map((ind) => (
                <option key={ind} value={ind}>{ind}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Experience Level</label>
            <select
              value={experienceLevel}
              onChange={(e) => setExperienceLevel(e.target.value)}
              className="rounded-xl border border-border bg-card px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            >
              {experienceLevels.map((level) => (
                <option key={level} value={level}>{level}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mb-6">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{filteredExamples.length}</span> examples found
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredExamples.map((example, index) => (
            <ResumeExampleCard key={example.id} example={example} index={index} />
          ))}
        </div>

        {filteredExamples.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-lg font-semibold text-foreground">No examples found</p>
            <p className="mt-2 text-muted-foreground">Try adjusting your search or filters</p>
          </div>
        )}
      </Container>
    </section>
  )
}
