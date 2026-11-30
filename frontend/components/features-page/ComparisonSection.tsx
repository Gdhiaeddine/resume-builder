'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/container'
import { Zap, Shield, Palette, Sparkles, Settings, Download } from 'lucide-react'

const comparisons = [
  {
    category: 'Speed',
    resumePro: { value: '5 minutes', icon: Zap },
    traditional: { value: '2-3 hours', icon: null },
  },
  {
    category: 'ATS Compatibility',
    resumePro: { value: '98% pass rate', icon: Shield },
    traditional: { value: '40% pass rate', icon: null },
  },
  {
    category: 'Design Quality',
    resumePro: { value: 'Professional templates', icon: Palette },
    traditional: { value: 'Basic formatting', icon: null },
  },
  {
    category: 'AI Assistance',
    resumePro: { value: 'Built-in AI writer', icon: Sparkles },
    traditional: { value: 'None', icon: null },
  },
  {
    category: 'Customization',
    resumePro: { value: 'Full control', icon: Settings },
    traditional: { value: 'Limited options', icon: null },
  },
  {
    category: 'Export Quality',
    resumePro: { value: 'Print-ready PDF', icon: Download },
    traditional: { value: 'Varies by software', icon: null },
  },
]

export function ComparisonSection() {
  return (
    <section className="py-20 lg:py-28 bg-secondary/50">
      <Container>
        <div className="mx-auto max-w-2xl text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Why Choose ResumePro?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-lg text-muted-foreground"
          >
            See how we compare to traditional resume creation methods
          </motion.p>
        </div>

        <div className="mx-auto max-w-4xl">
          {/* Header */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-lg font-semibold text-foreground">Feature</div>
            <div className="text-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
                ResumePro
              </span>
            </div>
            <div className="text-center text-lg font-semibold text-muted-foreground">
              Traditional
            </div>
          </div>

          {/* Rows */}
          <div className="space-y-4">
            {comparisons.map((item, index) => (
              <motion.div
                key={item.category}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="grid grid-cols-3 gap-4 rounded-2xl border border-border bg-card p-4"
              >
                <div className="flex items-center gap-3">
                  <span className="font-medium text-foreground">{item.category}</span>
                </div>
                <div className="flex items-center justify-center">
                  <span className="inline-flex items-center gap-2 rounded-xl bg-success/10 px-4 py-2 text-sm font-medium text-success">
                    {item.resumePro.icon && <item.resumePro.icon className="size-4" />}
                    {item.resumePro.value}
                  </span>
                </div>
                <div className="flex items-center justify-center">
                  <span className="text-sm text-muted-foreground">{item.traditional.value}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
