'use client'

import { Container } from '@/components/container'
import { Counter } from '@/components/counter'
import { Reveal } from '@/components/reveal'
import { FileText, Star, Globe, TrendingUp, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

interface Stat {
  icon: LucideIcon
  tag: string
  value: ReactNode
  title: string
  description: string
}

const stats: Stat[] = [
  {
    icon: FileText,
    tag: '+18%',
    value: <Counter target={500} suffix="K+" />,
    title: 'Resumes Created',
    description: 'Professionals who built resumes with ResumePro.',
  },
  {
    icon: Star,
    tag: '4.9',
    value: <Counter target={4.9} decimals={1} suffix="/5" />,
    title: 'User Rating',
    description: 'Average rating from verified users.',
  },
  {
    icon: Globe,
    tag: 'Top',
    value: <Counter target={120} suffix="+" />,
    title: 'Countries',
    description: 'Users from around the world.',
  },
  {
    icon: TrendingUp,
    tag: '98%',
    value: <Counter target={98} suffix="%" />,
    title: 'ATS Success',
    description: 'Templates optimized for screening systems.',
  },
]

export function Stats() {
  return (
    <section
      className="relative overflow-hidden bg-secondary py-24 lg:py-32"
      aria-labelledby="stats-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid-pattern opacity-60 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black,transparent)]"
      />
      <Container className="relative">
        <h2 id="stats-heading" className="sr-only">
          ResumePro by the numbers
        </h2>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal as="li" key={stat.title} delay={(i % 4) * 0.08}>
              <article className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.24)]">
                <div className="flex items-center justify-between">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-primary">
                    <stat.icon className="size-5" />
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2.5 py-1 text-xs font-semibold text-success">
                    <TrendingUp className="size-3" />
                    {stat.tag}
                  </span>
                </div>
                <p className="mt-6 text-4xl font-extrabold tracking-tight text-foreground lg:text-[2.75rem]">
                  {stat.value}
                </p>
                <p className="mt-1 font-bold text-foreground">{stat.title}</p>
                <p className="mt-1 text-pretty text-sm leading-relaxed text-muted-foreground">
                  {stat.description}
                </p>
              </article>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
