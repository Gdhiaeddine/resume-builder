'use client'

import { Badge } from '@/components/badge'
import { Container } from '@/components/container'
import { Reveal } from '@/components/reveal'
import { ALGERIA_SECTORS } from '@/lib/algeria-data'
import {
  Activity,
  ArrowRight,
  Code,
  Flame,
  Landmark,
  Megaphone,
  TrendingUp,
  Users,
  Wrench,
  type LucideIcon,
} from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  Code,
  TrendingUp,
  Flame,
  Landmark,
  Wrench,
  Activity,
  Users,
  Megaphone,
}

interface TrendingSectorsProps {
  onSelectSector?: (sectorId: string) => void
}

export function TrendingSectors({ onSelectSector }: TrendingSectorsProps) {
  const handleSectorClick = (sectorId: string) => {
    if (onSelectSector) {
      onSelectSector(sectorId)
    }
    const el = document.getElementById('featured-jobs-section')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="relative py-20 lg:py-24" aria-labelledby="sectors-heading">
      <Container>
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <Badge>
                <span className="size-1.5 rounded-full bg-emerald-500" />
                Secteurs porteurs en Algérie
              </Badge>
            </Reveal>
            <Reveal delay={0.05}>
              <h2
                id="sectors-heading"
                className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
              >
                Explorez les secteurs qui recrutent le plus
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-2 text-pretty text-base text-muted-foreground sm:text-lg">
                Des opportunités d’emploi mises à jour quotidiennement dans toute l’Algérie.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ALGERIA_SECTORS.map((sector, i) => {
            const Icon = iconMap[sector.iconName] || TrendingUp
            return (
              <Reveal key={sector.id} delay={(i % 4) * 0.06}>
                <button
                  type="button"
                  onClick={() => handleSectorClick(sector.id)}
                  className="group relative flex w-full flex-col justify-between rounded-3xl border border-border bg-card p-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <Icon className="size-6" />
                      </div>
                      <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-bold text-foreground">
                        {sector.count}+ offres
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-foreground transition-colors group-hover:text-primary">
                      {sector.name}
                    </h3>
                  </div>

                  <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-primary">
                    <span>Voir les offres</span>
                    <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </button>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
