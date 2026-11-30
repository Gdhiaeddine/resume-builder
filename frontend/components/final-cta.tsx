'use client'

import { Button } from '@/components/button'
import { Container } from '@/components/container'
import { Reveal } from '@/components/reveal'
import { ArrowRight, Check, FileText, Search } from 'lucide-react'
import Link from 'next/link'

export function FinalCTA() {
  return (
    <section
      className="relative py-20 lg:py-28"
      aria-labelledby="cta-heading"
    >
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-[#0f172a] px-6 py-16 text-center shadow-[0_40px_80px_-40px_rgba(15,23,42,0.6)] sm:px-12 lg:py-20">
            {/* Decorative background */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
              <div className="absolute left-1/2 top-[-20%] h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.35),transparent_70%)] blur-2xl" />
              <div className="absolute bottom-[-30%] left-[10%] size-72 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.35),transparent_70%)] blur-3xl" />
              <div className="absolute inset-0 grid-pattern opacity-[0.15] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,black,transparent)]" />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                <Check className="size-3.5 text-emerald-400" />
                100% Gratuit pour les candidats
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                <Check className="size-3.5 text-emerald-400" />
                58 Wilayas couvertes
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                <Check className="size-3.5 text-emerald-400" />
                Normes ATS Algérie & International
              </span>
            </div>

            <h2
              id="cta-heading"
              className="mx-auto mt-6 max-w-2xl text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.15]"
            >
              Prêt à booster votre carrière en Algérie ?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-slate-300 sm:text-lg">
              Rejoignez des milliers de candidats qui ont trouvé leur job et créé leur CV avec EmploiPro DZ.
            </p>

            <div className="mx-auto mt-8 flex w-full max-w-md flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:justify-center">
              <Link href="/create">
                <Button variant="primary" size="lg" className="group w-full sm:w-auto">
                  <FileText className="size-4" />
                  <span>Créer mon CV Gratuitement</span>
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <a href="#featured-jobs-section">
                <Button
                  size="lg"
                  className="w-full border border-white/20 bg-white/10 text-white shadow-none backdrop-blur-sm hover:bg-white/20 sm:w-auto"
                >
                  <Search className="size-4" />
                  <span>Consulter les Offres d’Emploi</span>
                </Button>
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
