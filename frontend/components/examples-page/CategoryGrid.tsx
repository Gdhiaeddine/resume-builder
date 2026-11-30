'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/container'
import { Briefcase } from 'lucide-react'
import Link from 'next/link'

const popularCategories = [
  { name: 'Software Development', icon: '💻', count: 12, slug: 'software-engineer-resume' },
  { name: 'Information Technology', icon: '🖥️', count: 8, slug: 'cloud-engineer-resume' },
  { name: 'Artificial Intelligence', icon: '🤖', count: 3, slug: 'ai-engineer-resume' },
  { name: 'Cybersecurity', icon: '🔒', count: 2, slug: 'cybersecurity-analyst-resume' },
  { name: 'Data Science', icon: '📊', count: 3, slug: 'data-scientist-resume' },
  { name: 'Marketing', icon: '📣', count: 5, slug: 'marketing-manager-resume' },
  { name: 'Sales', icon: '💼', count: 3, slug: 'sales-representative-resume' },
  { name: 'Finance', icon: '💰', count: 3, slug: 'financial-analyst-resume' },
  { name: 'Accounting', icon: '📋', count: 2, slug: 'accountant-resume' },
  { name: 'Healthcare', icon: '🏥', count: 4, slug: 'nurse-resume' },
  { name: 'Nursing', icon: '🩺', count: 2, slug: 'nurse-resume' },
  { name: 'Education', icon: '📚', count: 4, slug: 'teacher-resume' },
  { name: 'Engineering', icon: '⚙️', count: 4, slug: 'mechanical-engineer-resume' },
  { name: 'Human Resources', icon: '👥', count: 3, slug: 'hr-manager-resume' },
  { name: 'Legal', icon: '⚖️', count: 3, slug: 'lawyer-resume' },
  { name: 'Business', icon: '📈', count: 6, slug: 'project-manager-resume' },
  { name: 'Customer Service', icon: '🎧', count: 5, slug: 'customer-service-resume' },
  { name: 'Hospitality', icon: '🏨', count: 3, slug: 'hotel-manager-resume' },
  { name: 'Design', icon: '🎨', count: 5, slug: 'product-designer-resume' },
  { name: 'Entry Level', icon: '🌟', count: 3, slug: 'student-resume' },
]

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
            Find resume examples for your industry
          </motion.p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {popularCategories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.02 }}
            >
              <Link
                href={`/examples/${category.slug}`}
                className="group flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition-all duration-200 hover:shadow-md hover:border-primary/20 hover:-translate-y-0.5"
              >
                <span className="text-2xl">{category.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-foreground group-hover:text-primary transition-colors truncate">
                    {category.name}
                  </div>
                  <div className="text-xs text-muted-foreground">{category.count} examples</div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
