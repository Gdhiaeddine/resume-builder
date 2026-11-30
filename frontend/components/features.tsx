'use client'

import { Badge } from '@/components/badge'
import { Container } from '@/components/container'
import { Reveal } from '@/components/reveal'
import {
  Clock,
  FileText,
  Download,
  Sparkles,
  Smartphone,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react'

interface Feature {
  icon: LucideIcon
  title: string
  description: string
}

const features: Feature[] = [
  {
    icon: Clock,
    title: 'Create in 5 Minutes',
    description: 'Build a professional resume quickly with a guided workflow.',
  },
  {
    icon: FileText,
    title: 'Professional Templates',
    description: 'Choose from modern ATS-friendly designs built by experts.',
  },
  {
    icon: Download,
    title: 'One-Click PDF Export',
    description: 'Download a high-quality PDF instantly, ready to send.',
  },
  {
    icon: Sparkles,
    title: 'AI Writing Assistant',
    description: 'Generate summaries and improve your experience descriptions.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Friendly',
    description: 'Create and edit your resume from any device, anywhere.',
  },
  {
    icon: ShieldCheck,
    title: 'ATS Optimized',
    description: 'Designed to pass modern applicant tracking systems.',
  },
]

export function Features() {
  return (
    <section
      id="features"
      className="relative py-24 lg:py-32"
      aria-labelledby="features-heading"
    >
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <Badge>
              <span className="size-1.5 rounded-full bg-primary" />
              Features
            </Badge>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              id="features-heading"
              className="mt-5 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]"
            >
              Everything you need to land the interview
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              Powerful tools that make building a standout resume effortless, fast,
              and completely stress-free.
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <Reveal as="li" key={feature.title} delay={(i % 3) * 0.08}>
              <article className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-[0_24px_48px_-20px_rgba(37,99,235,0.28)]">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div className="flex size-14 items-center justify-center rounded-2xl bg-accent text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-[0_10px_24px_-8px_rgba(37,99,235,0.6)]">
                  <feature.icon className="size-6" />
                </div>
                <h3 className="mt-6 text-xl font-bold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </article>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
