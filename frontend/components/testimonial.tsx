'use client'

import { Container } from '@/components/container'
import { Reveal } from '@/components/reveal'
import { BadgeCheck, Quote, Star } from 'lucide-react'

export function Testimonial() {
  return (
    <section
      className="relative overflow-hidden py-24 lg:py-32"
      aria-labelledby="testimonial-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.08),transparent_70%)] blur-2xl" />
      </div>
      <Container>
        <Reveal>
          <figure className="relative mx-auto max-w-3xl overflow-hidden rounded-[2rem] border border-border bg-card p-10 text-center shadow-[0_30px_70px_-40px_rgba(15,23,42,0.35)] lg:p-14">
            <Quote
              aria-hidden="true"
              className="mx-auto size-10 rotate-180 text-primary/25"
            />
            <div
              className="mt-5 flex items-center justify-center gap-1"
              aria-label="Rated 5 out of 5 stars"
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <blockquote
              id="testimonial-heading"
              className="mt-6 text-balance text-2xl font-semibold leading-snug text-foreground lg:text-[1.75rem] lg:leading-[1.4]"
            >
              &ldquo;ResumePro helped me create a stunning resume that got me
              interviews at top companies within two weeks. The ATS optimization
              feature was a game changer.&rdquo;
            </blockquote>

            <figcaption className="mt-8 flex items-center justify-center gap-4">
              <span
                className="flex size-14 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-700 text-lg font-bold text-white"
                aria-hidden="true"
              >
                LA
              </span>
              <div className="text-left">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-foreground">Leslie Alexander</span>
                  <BadgeCheck className="size-4 text-primary" />
                  <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-medium text-primary">
                    Verified
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Product Manager at Google
                </p>
              </div>
            </figcaption>
          </figure>
        </Reveal>
      </Container>
    </section>
  )
}
