'use client'

import { motion } from 'framer-motion'
import { LucideIcon } from 'lucide-react'

interface FeatureCardProps {
  feature: {
    icon: LucideIcon
    title: string
    description: string
  }
  index: number
}

export function FeatureCard({ feature, index }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
      className="flex items-start gap-3 rounded-xl border border-white/60 bg-white/70 backdrop-blur-sm p-4 shadow-sm"
    >
      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
        <feature.icon className="size-5 text-primary" />
      </div>
      <div>
        <h3 className="font-semibold text-foreground">{feature.title}</h3>
        <p className="text-sm text-muted-foreground mt-0.5">{feature.description}</p>
      </div>
    </motion.div>
  )
}
