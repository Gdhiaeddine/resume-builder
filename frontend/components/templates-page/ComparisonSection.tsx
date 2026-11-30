'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/container'
import { Shield, Users, Palette } from 'lucide-react'
import { comparisonFeatures } from './data'

const iconMap: Record<string, React.ReactNode> = {
  Shield: <Shield className="size-6" />,
  Users: <Users className="size-6" />,
  Palette: <Palette className="size-6" />,
}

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
            Why Our Templates?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-lg text-muted-foreground"
          >
            Every template is crafted with care to help you succeed
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {comparisonFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative rounded-3xl border border-border bg-card p-8 text-center hover:shadow-lg transition-shadow"
            >
              <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                {iconMap[feature.icon]}
              </div>
              <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
