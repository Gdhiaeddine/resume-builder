'use client'

import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { Container } from '@/components/container'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import { ArrowRight, Check, ShieldCheck } from 'lucide-react'
import Link from 'next/link'

type Accent = 'blue' | 'slate' | 'emerald' | 'amber'

interface Template {
  name: string
  style: string
  accent: Accent
  layout: 'top' | 'sidebar' | 'centered'
  featured?: boolean
}

const templates: Template[] = [
  { name: 'Modern', style: 'Most Popular', accent: 'blue', layout: 'sidebar', featured: true },
  { name: 'Minimal', style: 'Clean & Simple', accent: 'slate', layout: 'top' },
  { name: 'Executive', style: 'Senior Roles', accent: 'slate', layout: 'top' },
  { name: 'Creative', style: 'Stand Out', accent: 'amber', layout: 'sidebar' },
  { name: 'Classic', style: 'Timeless', accent: 'emerald', layout: 'centered' },
  { name: 'Technical', style: 'Engineering', accent: 'blue', layout: 'sidebar' },
]

const accentMap: Record<Accent, string> = {
  blue: 'bg-primary',
  slate: 'bg-slate-700',
  emerald: 'bg-emerald-500',
  amber: 'bg-amber-500',
}
const accentSoft: Record<Accent, string> = {
  blue: 'bg-primary/15',
  slate: 'bg-slate-300',
  emerald: 'bg-emerald-200',
  amber: 'bg-amber-200',
}

function Line({ w, className }: { w: string; className?: string }) {
  return <div className={cn('h-1.5 rounded-full bg-slate-200', w, className)} />
}

function MiniResume({ template }: { template: Template }) {
  const dot = accentMap[template.accent]
  const soft = accentSoft[template.accent]

  return (
    <div className="aspect-[3/4] w-full overflow-hidden rounded-2xl bg-white p-5 shadow-inner ring-1 ring-slate-100">
      {template.layout === 'sidebar' && (
        <div className="flex h-full gap-3">
          <div className={cn('flex w-1/3 flex-col gap-2 rounded-lg p-2.5', soft)}>
            <div className={cn('size-7 rounded-full', dot)} />
            <Line w="w-full" className="mt-1 bg-white/70" />
            <Line w="w-3/4" className="bg-white/70" />
            <div className="mt-3 space-y-1.5">
              <Line w="w-full" className="bg-white/60" />
              <Line w="w-5/6" className="bg-white/60" />
              <Line w="w-2/3" className="bg-white/60" />
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-2.5">
            <Line w="w-2/3" className={cn('h-2.5', dot)} />
            <Line w="w-1/3" />
            <div className="mt-2 space-y-1.5">
              <Line w="w-full" />
              <Line w="w-11/12" />
              <Line w="w-4/5" />
            </div>
            <Line w="w-1/2" className={cn('mt-3 h-2', dot, 'opacity-70')} />
            <div className="space-y-1.5">
              <Line w="w-full" />
              <Line w="w-3/4" />
            </div>
          </div>
        </div>
      )}

      {template.layout === 'top' && (
        <div className="flex h-full flex-col gap-3">
          <div className={cn('flex items-center gap-3 rounded-lg p-2.5', soft)}>
            <div className={cn('size-8 rounded-full', dot)} />
            <div className="flex-1 space-y-1.5">
              <Line w="w-1/2" className="bg-white/70" />
              <Line w="w-1/3" className="bg-white/70" />
            </div>
          </div>
          <Line w="w-1/3" className={cn('mt-1 h-2', dot)} />
          <div className="space-y-1.5">
            <Line w="w-full" />
            <Line w="w-11/12" />
            <Line w="w-3/4" />
          </div>
          <Line w="w-1/3" className={cn('mt-2 h-2', dot)} />
          <div className="grid grid-cols-2 gap-2">
            <Line w="w-full" />
            <Line w="w-full" />
            <Line w="w-5/6" />
            <Line w="w-2/3" />
          </div>
        </div>
      )}

      {template.layout === 'centered' && (
        <div className="flex h-full flex-col items-center gap-2.5">
          <div className={cn('mt-1 size-9 rounded-full', dot)} />
          <Line w="w-1/2" className="h-2" />
          <Line w="w-1/3" />
          <div className={cn('my-1 h-px w-full', soft)} />
          <div className="w-full space-y-1.5">
            <Line w="w-full" />
            <Line w="w-11/12" />
            <Line w="w-full" />
            <Line w="w-4/5" />
          </div>
          <Line w="w-1/3" className={cn('mt-2 h-2 self-start', dot)} />
          <div className="w-full space-y-1.5">
            <Line w="w-full" />
            <Line w="w-2/3" />
          </div>
        </div>
      )}
    </div>
  )
}

export function Templates() {
  return (
    <section
      id="templates"
      className="relative overflow-hidden bg-secondary py-24 lg:py-32"
      aria-labelledby="templates-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8%] top-[10%] size-96 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.1),transparent_70%)] blur-3xl"
      />
      <Container className="relative">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <Reveal>
              <Badge>
                <span className="size-1.5 rounded-full bg-primary" />
                Modèles de CV
              </Badge>
            </Reveal>
            <Reveal delay={0.05}>
              <h2
                id="templates-heading"
                className="mt-5 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]"
              >
                Modèles de CV Prêts à l’Emploi
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
                Designs modernes et conformes ATS pour tous les secteurs d’activité en Algérie et à l’étranger.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <Link href="/create">
              <Button variant="secondary" size="md" className="group">
                Tous les Modèles
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {templates.map((template, i) => (
            <Reveal as="li" key={template.name} delay={(i % 3) * 0.08}>
              <Link href={`/create?template=${template.name.toLowerCase()}`} className="block h-full cursor-pointer">
                <article className="group relative h-full">
                  <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_30px_60px_-24px_rgba(15,23,42,0.28)]">
                    <div className="relative">
                      <MiniResume template={template} />
                      {template.featured && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.85 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.3, duration: 0.4 }}
                          className="absolute -right-2 top-4 flex items-center gap-2 rounded-xl border border-border bg-white px-3 py-2 shadow-lg"
                        >
                          <span className="flex size-7 items-center justify-center rounded-lg bg-success/15 text-success">
                            <ShieldCheck className="size-4" />
                          </span>
                          <span className="text-xs font-semibold leading-tight text-foreground">
                            Score 98%
                            <span className="block text-[10px] font-medium text-success">
                              Conforme ATS
                            </span>
                          </span>
                        </motion.div>
                      )}
                      {/* Hover overlay */}
                      <div className="pointer-events-none absolute inset-0 flex items-end justify-center rounded-2xl bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <span className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-foreground shadow-lg">
                          Utiliser ce modèle
                          <ArrowRight className="size-4" />
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between px-2 pb-1 pt-4">
                      <div>
                        <h3 className="font-bold text-foreground">{template.name}</h3>
                        <p className="text-sm text-muted-foreground">{template.style}</p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2.5 py-1 text-xs font-medium text-success">
                        <Check className="size-3" />
                        ATS
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
