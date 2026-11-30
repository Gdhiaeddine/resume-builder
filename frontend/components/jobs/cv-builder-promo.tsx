'use client'

import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { Container } from '@/components/container'
import { Reveal } from '@/components/reveal'
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Download,
  FileCheck2,
  GraduationCap,
  Languages,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import Link from 'next/link'

export function CvBuilderPromo() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-28" aria-labelledby="cv-promo-heading">
      {/* Background radial glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-[-10%] top-1/2 h-[450px] w-[700px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.08),transparent_70%)] blur-3xl" />
      </div>

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Column: Value Proposition */}
          <div>
            <Reveal>
              <Badge>
                <Sparkles className="size-3 text-primary" />
                Générateur de CV n°1 en Algérie
              </Badge>
            </Reveal>

            <Reveal delay={0.05}>
              <h2
                id="cv-promo-heading"
                className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.15]"
              >
                Créez un CV qui attire les recruteurs en Algérie & à l’International
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                85% des grandes entreprises en Algérie et à l’étranger utilisent des filtres ATS. Notre outil génère un CV sur-mesure conforme au système éducatif et professionnel algérien.
              </p>
            </Reveal>

            {/* Feature checklist */}
            <div className="mt-8 space-y-4">
              <Reveal delay={0.15}>
                <div className="flex items-start gap-3">
                  <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600">
                    <CheckCircle2 className="size-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-foreground">
                      Diplômes & Écoles Algériennes Préréglés
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Ingénieur d’État, Master LMD, Licence, Doctorat, TS/BTS, Universités (USTHB, ESI, EPAU, etc.).
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="flex items-start gap-3">
                  <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600">
                    <CheckCircle2 className="size-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-foreground">
                      Bilingue Français & Anglais
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Rédigez en Français pour le marché local ou en Anglais pour les multinationales et l’émigration (Canada, Golfe, Europe).
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.25}>
                <div className="flex items-start gap-3">
                  <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600">
                    <CheckCircle2 className="size-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-foreground">
                      Assistant IA de Rédaction d’Expériences
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Transformez vos descriptions de tâches en réalisations professionnelles percutantes avec chiffres clés.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.3}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link href="/create">
                  <Button variant="primary" size="lg" className="group w-full sm:w-auto">
                    Créer mon CV Gratuitement
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
                <Link href="/templates">
                  <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                    Voir les Modèles de CV
                  </Button>
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Visual Mockup */}
          <Reveal delay={0.2}>
            <div className="relative">
              {/* Main Card */}
              <div className="overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-2xl ring-1 ring-black/[0.04]">
                {/* Resume Header Simulation */}
                <div className="flex items-center gap-4 border-b border-border pb-5">
                  <div className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-700 text-lg font-bold text-white shadow-md">
                    NB
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-foreground">Nassim Bouzid</h4>
                      <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-600">
                        Score ATS 98%
                      </span>
                    </div>
                    <p className="text-xs font-medium text-primary">Ingénieur d’État en Informatique (ESI Alger)</p>
                    <p className="text-[11px] text-muted-foreground">Alger, Algérie • Disponible immédiatement</p>
                  </div>
                </div>

                {/* Section: Formation */}
                <div className="mt-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    <GraduationCap className="size-3.5 text-primary" />
                    <span>Formation & Diplômes</span>
                  </div>
                  <div className="mt-2 rounded-xl bg-secondary/60 p-3 text-xs">
                    <div className="font-bold text-foreground">Diplôme d’Ingénieur d’État en Systèmes d’Information</div>
                    <div className="text-[11px] text-muted-foreground">École Nationale Supérieure d’Informatique (ESI Alger) • 2021 - 2026</div>
                  </div>
                </div>

                {/* Section: Compétences */}
                <div className="mt-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    <ShieldCheck className="size-3.5 text-primary" />
                    <span>Compétences Clés</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {['React.js', 'Node.js', 'Docker', 'PostgreSQL', 'Gestion de Projet Agile', 'CI/CD'].map((s) => (
                      <span key={s} className="rounded-md bg-secondary px-2.5 py-1 text-[10px] font-semibold text-foreground">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Section: Langues */}
                <div className="mt-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    <Languages className="size-3.5 text-primary" />
                    <span>Langues</span>
                  </div>
                  <div className="mt-2 grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="rounded-lg bg-secondary/50 p-2">
                      <div className="font-bold text-foreground">Arabe</div>
                      <div className="text-[10px] text-muted-foreground">Maternelle</div>
                    </div>
                    <div className="rounded-lg bg-secondary/50 p-2">
                      <div className="font-bold text-foreground">Français</div>
                      <div className="text-[10px] text-muted-foreground">Bilingue / C2</div>
                    </div>
                    <div className="rounded-lg bg-secondary/50 p-2">
                      <div className="font-bold text-foreground">Anglais</div>
                      <div className="text-[10px] text-muted-foreground">Professionnel / C1</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Chip 1: AI */}
              <div className="absolute -left-4 bottom-12 hidden items-center gap-2.5 rounded-2xl border border-border bg-card p-3 shadow-xl sm:flex">
                <div className="flex size-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Bot className="size-4" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold text-foreground">Assistant IA Actif</div>
                  <div className="text-[10px] text-muted-foreground">Optimisation du vocabulaire technique</div>
                </div>
              </div>

              {/* Floating Chip 2: Download */}
              <div className="absolute -right-4 -bottom-4 hidden items-center gap-2.5 rounded-2xl border border-border bg-card p-3 shadow-xl sm:flex">
                <div className="flex size-8 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600">
                  <Download className="size-4" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold text-foreground">Téléchargement PDF Prêt</div>
                  <div className="text-[10px] text-muted-foreground">Format A4 Haute Définition</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
