'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/container'
import Link from 'next/link'

const industries = [
  { name: 'Technology', icon: '💻', slug: 'software-engineer-resume' },
  { name: 'Healthcare', icon: '🏥', slug: 'nurse-resume' },
  { name: 'Finance', icon: '💰', slug: 'financial-analyst-resume' },
  { name: 'Engineering', icon: '⚙️', slug: 'mechanical-engineer-resume' },
  { name: 'Education', icon: '📚', slug: 'teacher-resume' },
  { name: 'Marketing', icon: '📣', slug: 'marketing-manager-resume' },
  { name: 'Sales', icon: '💼', slug: 'sales-representative-resume' },
  { name: 'Design', icon: '🎨', slug: 'product-designer-resume' },
  { name: 'Business', icon: '📈', slug: 'project-manager-resume' },
  { name: 'Legal', icon: '⚖️', slug: 'lawyer-resume' },
  { name: 'Construction', icon: '🏗️', slug: 'civil-engineer-resume' },
  { name: 'Hospitality', icon: '🏨', slug: 'hotel-manager-resume' },
]

export function IndustryGrid() {
  return (
    <section className="py-20 lg:py-28">
      <Container>
        <div className="mx-auto max-w-2xl text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Popular Industries
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-lg text-muted-foreground"
          >
            Browse resume examples by industry
          </motion.p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <Link
                href={`/examples/${industry.slug}`}
                className="group flex flex-col items-center rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:shadow-lg hover:border-primary/20 hover:-translate-y-1"
              >
                <span className="text-4xl mb-3">{industry.icon}</span>
                <span className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                  {industry.name}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
