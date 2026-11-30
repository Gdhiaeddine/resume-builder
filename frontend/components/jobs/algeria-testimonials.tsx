'use client'

import { Badge } from '@/components/badge'
import { Container } from '@/components/container'
import { Reveal } from '@/components/reveal'
import { ALGERIA_TESTIMONIALS } from '@/lib/algeria-data'
import { CheckCircle2, MapPin, Quote, Star } from 'lucide-react'

export function AlgeriaTestimonials() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-28" aria-labelledby="testimonials-heading">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <Badge>
              <span className="size-1.5 rounded-full bg-primary" />
              Témoignages
            </Badge>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              id="testimonials-heading"
              className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
            >
              Ils ont trouvé leur job en Algérie grâce à nous
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-2 text-pretty text-base text-muted-foreground sm:text-lg">
              Découvrez les retours d’expérience de professionnels et recruteurs partout en Algérie.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ALGERIA_TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <div className="relative flex h-full flex-col justify-between rounded-3xl border border-border bg-card p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md sm:p-8">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: t.rating }).map((_, idx) => (
                        <Star key={idx} className="size-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <Quote className="size-6 rotate-180 text-muted-foreground/30" />
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-foreground/90 sm:text-base">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-border/60 pt-4">
                  <span
                    className={`flex size-11 items-center justify-center rounded-2xl ${t.avatarBg} text-sm font-bold text-white shadow-sm`}
                  >
                    {t.avatar}
                  </span>
                  <div>
                    <div className="flex items-center gap-1.5 font-bold text-foreground">
                      <span>{t.name}</span>
                      {t.verified && <CheckCircle2 className="size-4 text-emerald-500" />}
                    </div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                    <div className="flex items-center gap-1 text-[11px] text-primary">
                      <MapPin className="size-3" />
                      <span>{t.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
