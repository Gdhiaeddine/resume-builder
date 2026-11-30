'use client'

import { Container } from '@/components/container'
import { motion } from 'framer-motion'

const topAlgerianEmployers = [
  { name: 'Sonatrach', tag: 'Énergie & Pétrole', icon: 'SH' },
  { name: 'Yassir', tag: 'Tech & Mobilité', icon: 'YA' },
  { name: 'Cevital', tag: 'Agroalimentaire & Industrie', icon: 'CV' },
  { name: 'Ooredoo Algérie', tag: 'Télécoms', icon: 'OR' },
  { name: 'Djezzy', tag: 'Télécoms & Digital', icon: 'DJ' },
  { name: 'Société Générale', tag: 'Banque & Finance', icon: 'SG' },
  { name: 'Biopharm', tag: 'Santé & Pharmacie', icon: 'BP' },
  { name: 'Cosider', tag: 'BTP & Construction', icon: 'CS' },
]

export function AlgerianLogoCloud() {
  return (
    <section className="relative border-y border-border/70 bg-secondary/40 py-10" aria-label="Entreprises qui recrutent en Algérie">
      <Container>
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Des milliers de candidats recrutés au sein des plus grandes entreprises en Algérie
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {topAlgerianEmployers.map((company, i) => (
            <motion.div
              key={company.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className="flex flex-col items-center justify-center rounded-2xl border border-border/60 bg-card p-3.5 text-center shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-md"
            >
              <span className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-xs font-black text-primary">
                {company.icon}
              </span>
              <span className="mt-2 text-xs font-bold text-foreground line-clamp-1">
                {company.name}
              </span>
              <span className="text-[10px] text-muted-foreground line-clamp-1">
                {company.tag}
              </span>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
