'use client'

import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { Container } from '@/components/container'
import { Footer } from '@/components/footer'
import { Navbar } from '@/components/navbar'
import {
  ArrowRight,
  BarChart3,
  Building,
  CheckCircle2,
  FileSearch,
  Globe2,
  GraduationCap,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react'
import Link from 'next/link'

export default function RecruiterLandingPage() {
  return (
    <div className="min-h-screen bg-background selection:bg-emerald-500 selection:text-white">
      <Navbar />

      <main className="pt-24 pb-20">
        {/* Recruiter Hero */}
        <section className="relative overflow-hidden bg-gradient-to-b from-secondary/40 to-background py-16 lg:py-24">
          <Container>
            <div className="mx-auto max-w-3xl text-center">
              <Badge className="gap-2 px-3.5 py-1.5 text-xs">
                <Building className="size-3.5 text-emerald-600" />
                <span>Plateforme Recrutement & Talents en Algérie</span>
              </Badge>

              <h1 className="mt-6 text-balance text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Recrutez les meilleurs talents dans les{' '}
                <span className="text-primary">58 Wilayas</span>
              </h1>

              <p className="mx-auto mt-5 max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg">
                Publiez vos offres d’emploi, accédez à une CVthèque de profils qualifiés (Ingénieurs, Masters, Commerciaux, Techniciens) et réduisez votre temps de recrutement de 50%.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link href="/recruteurs/publier-offre">
                  <Button variant="primary" size="lg" className="w-full sm:w-auto">
                    <span>Publier une offre gratuitement</span>
                    <ArrowRight className="size-4" />
                  </Button>
                </Link>
                <Link href="/jobs">
                  <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                    <span>Explorer les offres actuelles</span>
                  </Button>
                </Link>
              </div>

              {/* Stat Counters */}
              <div className="mt-14 grid grid-cols-2 gap-4 border-t border-border/80 pt-8 sm:grid-cols-4">
                <div>
                  <p className="text-3xl font-extrabold text-foreground sm:text-4xl">25,000+</p>
                  <p className="mt-1 text-xs text-muted-foreground">Candidats actifs en Algérie</p>
                </div>
                <div>
                  <p className="text-3xl font-extrabold text-primary sm:text-4xl">58</p>
                  <p className="mt-1 text-xs text-muted-foreground">Wilayas couvertes</p>
                </div>
                <div>
                  <p className="text-3xl font-extrabold text-emerald-600 sm:text-4xl">48h</p>
                  <p className="mt-1 text-xs text-muted-foreground">Délai moyen de 1er contact</p>
                </div>
                <div>
                  <p className="text-3xl font-extrabold text-foreground sm:text-4xl">98%</p>
                  <p className="mt-1 text-xs text-muted-foreground">Taux de satisfaction RH</p>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Value Pillars */}
        <section className="py-20">
          <Container>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold text-foreground">
                Pourquoi choisir EmploiPro DZ pour vos recrutements ?
              </h2>
              <p className="mt-2 text-muted-foreground">
                Des solutions technologiques modernes adaptées au marché du travail algérien.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600">
                  <MapPin className="size-6" />
                </div>
                <h3 className="mt-4 font-bold text-foreground text-lg">Ciblage Précis par Wilaya</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  Diffusez vos offres localement auprès des candidats résidant dans votre Wilaya ou mobiles à l’échelle nationale.
                </p>
              </div>

              <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Sparkles className="size-6" />
                </div>
                <h3 className="mt-4 font-bold text-foreground text-lg">CVs Standardisés & ATS</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  Recevez des candidatures claires, structurées avec diplômes algériens (Ingénieur, Master, BTS) et niveaux de langues vérifiés.
                </p>
              </div>

              <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600">
                  <Zap className="size-6" />
                </div>
                <h3 className="mt-4 font-bold text-foreground text-lg">Diffusion Express</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  Publication en 2 minutes avec indexation automatique sur Google for Jobs pour maximiser la visibilité de votre marque employeur.
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* CTA Card */}
        <section className="py-10">
          <Container>
            <div className="rounded-3xl bg-slate-900 p-8 text-center text-white sm:p-14">
              <h3 className="text-2xl font-bold sm:text-3xl">
                Prêt à publier votre première annonce ?
              </h3>
              <p className="mx-auto mt-2 max-w-lg text-sm text-slate-300">
                La publication d’offre est gratuite pour découvrir l’efficacité de la plateforme.
              </p>
              <Link href="/recruteurs/publier-offre" className="mt-6 inline-block">
                <Button variant="primary" size="lg" className="bg-emerald-500 text-slate-950 hover:bg-emerald-400">
                  Publier une offre maintenant
                </Button>
              </Link>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  )
}
