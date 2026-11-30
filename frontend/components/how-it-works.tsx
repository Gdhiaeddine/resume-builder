'use client'

import { Badge } from '@/components/badge'
import { Container } from '@/components/container'
import { Reveal } from '@/components/reveal'
import { LayoutTemplate, PencilLine, Download, type LucideIcon } from 'lucide-react'

interface Step {
  label: string
  title: string
  description: string
  icon: LucideIcon
}

const steps: Step[] = [
  {
    label: 'Step 1',
    title: 'Choose Template',
    description: 'Pick a professional design that matches your style.',
    icon: LayoutTemplate,
  },
  {
    label: 'Step 2',
    title: 'Fill Information',
    description: 'Add your details using the guided resume builder.',
    icon: PencilLine,
  },
  {
    label: 'Step 3',
    title: 'Download PDF',
    description: 'Export a high-quality ATS-ready PDF instantly.',
    icon: Download,
  },
]

export function HowItWorks() {
  return (
    <section
      className="relative py-24 lg:py-32"
      aria-labelledby="how-heading"
    >
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <Badge>
              <span className="size-1.5 rounded-full bg-primary" />
              How it works
            </Badge>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              id="how-heading"
              className="mt-5 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]"
            >
              Three simple steps to your dream job
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              From blank page to polished, recruiter-ready resume in minutes.
            </p>
          </Reveal>
        </div>

        <div className="relative mt-20">
          {/* Connecting line (desktop) */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-9 hidden lg:block"
          >
            <div className="mx-auto h-px w-2/3 bg-[linear-gradient(to_right,transparent,var(--border)_15%,var(--border)_85%,transparent)]" />
          </div>

          <ol className="grid gap-12 lg:grid-cols-3 lg:gap-8">
            {steps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 0.12}>
                <div className="flex flex-col items-center text-center">
                  <div className="relative">
                    <div className="flex size-18 items-center justify-center rounded-2xl border border-border bg-card shadow-[0_12px_28px_-14px_rgba(15,23,42,0.28)]">
                      <step.icon className="size-7 text-primary" />
                    </div>
                    <span className="absolute -right-2 -top-2 flex size-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground shadow-[0_6px_16px_-4px_rgba(37,99,235,0.6)]">
                      {i + 1}
                    </span>
                  </div>
                  <p className="mt-6 text-sm font-semibold uppercase tracking-wide text-primary">
                    {step.label}
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-xs text-pretty leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  )
}
