'use client'

import { Button } from '@/components/button'
import { Container } from '@/components/container'
import { Reveal } from '@/components/reveal'
import { ArrowRight, Building, Check, Search, Users } from 'lucide-react'
import Link from 'next/link'

export function RecruiterBanner() {
  return (
    <section className="relative py-16 lg:py-20" aria-labelledby="recruiter-title">
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 px-6 py-12 shadow-2xl sm:px-12 lg:py-16">
            {/* Background elements */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
              <div className="absolute left-1/3 top-[-30%] h-[380px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.25),transparent_70%)] blur-3xl" />
              <div className="absolute right-0 bottom-[-20%] size-72 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.3),transparent_70%)] blur-3xl" />
            </div>

            <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                  <Building className="size-3.5" />
                  Espace Entreprises & Recruteurs en Algérie
                </span>

                <h2
                  id="recruiter-title"
                  className="mt-4 text-balance text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl"
                >
                  Vous recrutez en Algérie ? Trouvez les meilleurs profils en un temps record
                </h2>

                <p className="mt-3 text-pretty text-sm leading-relaxed text-slate-300 sm:text-base">
                  Publiez vos annonces d’emploi auprès de milliers de candidats qualifiés à Alger, Oran, Constantine et dans les 58 Wilayas.
                </p>

                <div className="mt-6 flex flex-wrap gap-4 text-xs font-medium text-slate-200">
                  <div className="flex items-center gap-1.5">
                    <Check className="size-4 text-emerald-400" />
                    <span>Diffusion ciblée par Wilaya</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check className="size-4 text-emerald-400" />
                    <span>Accès direct à la CVthèque</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check className="size-4 text-emerald-400" />
                    <span>Gestion des candidatures simplifiée</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-start gap-3 sm:flex-row lg:flex-col lg:items-end">
                <Link href="/admin" className="w-full sm:w-auto">
                  <Button
                    variant="primary"
                    size="lg"
                    className="group w-full bg-emerald-500 text-slate-950 hover:bg-emerald-400 sm:w-auto"
                  >
                    <span>Déposer une offre d’emploi</span>
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>

                <Link href="/admin" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    className="w-full border border-white/20 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 sm:w-auto"
                  >
                    <Search className="size-4" />
                    <span>Rechercher des CVs</span>
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
