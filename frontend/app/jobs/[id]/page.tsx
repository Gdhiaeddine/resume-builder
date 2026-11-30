'use client'

import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { Container } from '@/components/container'
import { Footer } from '@/components/footer'
import { Navbar } from '@/components/navbar'
import { FEATURED_ALGERIAN_JOBS, type AlgerianJob } from '@/lib/algeria-data'
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  FileText,
  Globe,
  GraduationCap,
  Languages,
  MapPin,
  Share2,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { useState } from 'react'

export default function JobDetailPage() {
  const params = useParams()
  const router = useRouter()
  const jobId = (params?.id as string) || 'job-1'
  const [hasApplied, setHasApplied] = useState(false)
  const [copied, setCopied] = useState(false)

  // Find the job from mock data or fallback to first job
  const job: AlgerianJob =
    FEATURED_ALGERIAN_JOBS.find((j) => j.id === jobId) || FEATURED_ALGERIAN_JOBS[0]

  // Related jobs
  const relatedJobs = FEATURED_ALGERIAN_JOBS.filter((j) => j.id !== job.id).slice(0, 3)

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    }
  }

  // Google for Jobs Schema
  const jobSchema = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: job.description,
    datePosted: '2026-08-20',
    validThrough: '2026-10-31',
    employmentType:
      job.contractType === 'CDI'
        ? 'FULL_TIME'
        : job.contractType === 'Stage PFE'
        ? 'INTERN'
        : 'OTHER',
    hiringOrganization: {
      '@type': 'Organization',
      name: job.company,
      sameAs: 'https://resumepro.app',
      logo: 'https://resumepro.app/logo.png',
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: job.wilaya,
        addressCountry: 'DZ',
      },
    },
    baseSalary: {
      '@type': 'MonetaryAmount',
      currency: 'DZD',
      value: {
        '@type': 'QuantitativeValue',
        value: 120000,
        unitText: 'MONTH',
      },
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobSchema) }}
      />

      <div className="min-h-screen bg-background selection:bg-emerald-500 selection:text-white">
        <Navbar />

        <main className="pt-24 pb-20">
          {/* Breadcrumbs */}
          <div className="border-b border-border/80 bg-secondary/20 py-3.5">
            <Container>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Link href="/" className="hover:text-foreground">
                  Accueil
                </Link>
                <span>/</span>
                <Link href="/jobs" className="hover:text-foreground">
                  Offres d’Emploi
                </Link>
                <span>/</span>
                <span className="truncate font-semibold text-foreground">{job.title}</span>
              </div>
            </Container>
          </div>

          <Container className="mt-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
              {/* Left Column: Job Details */}
              <div>
                {/* Job Header Card */}
                <div className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
                  <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
                    <div className="flex items-start gap-5">
                      <span
                        className={`flex size-18 shrink-0 items-center justify-center rounded-2xl ${job.companyLogoBg} text-2xl font-black text-white shadow-md`}
                      >
                        {job.companyLogoText}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h1 className="text-2xl font-extrabold text-foreground sm:text-3xl">
                            {job.title}
                          </h1>
                        </div>
                        <div className="mt-2 flex flex-wrap items-center gap-y-1 gap-x-4 text-sm text-muted-foreground">
                          <span className="font-bold text-foreground">{job.company}</span>
                          <span className="flex items-center gap-1">
                            <MapPin className="size-3.5 text-primary" />
                            {job.wilaya}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="size-3.5" />
                            Publiée {job.postedDate}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleShare}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-secondary/60 px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
                    >
                      <Share2 className="size-3.5" />
                      <span>{copied ? 'Lien copié !' : 'Partager'}</span>
                    </button>
                  </div>

                  {/* Highlights Grid */}
                  <div className="mt-6 grid grid-cols-2 gap-3 border-y border-border/80 py-4 sm:grid-cols-4">
                    <div className="rounded-xl bg-secondary/50 p-3 text-center">
                      <span className="text-[11px] uppercase tracking-wider text-muted-foreground">
                        Contrat
                      </span>
                      <p className="mt-0.5 text-xs font-bold text-foreground sm:text-sm">
                        {job.contractType}
                      </p>
                    </div>
                    <div className="rounded-xl bg-secondary/50 p-3 text-center">
                      <span className="text-[11px] uppercase tracking-wider text-muted-foreground">
                        Expérience
                      </span>
                      <p className="mt-0.5 text-xs font-bold text-foreground sm:text-sm">
                        {job.experienceLevel}
                      </p>
                    </div>
                    <div className="rounded-xl bg-secondary/50 p-3 text-center">
                      <span className="text-[11px] uppercase tracking-wider text-muted-foreground">
                        Salaire / Mois
                      </span>
                      <p className="mt-0.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 sm:text-sm">
                        {job.salaryRange || 'Confidentiel'}
                      </p>
                    </div>
                    <div className="rounded-xl bg-secondary/50 p-3 text-center">
                      <span className="text-[11px] uppercase tracking-wider text-muted-foreground">
                        Secteur
                      </span>
                      <p className="mt-0.5 text-xs font-bold text-foreground sm:text-sm truncate">
                        {job.sectorName}
                      </p>
                    </div>
                  </div>

                  {/* Top Action Bar */}
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <Button
                      variant="primary"
                      size="lg"
                      onClick={() => setHasApplied(true)}
                      disabled={hasApplied}
                      className={`flex-1 ${hasApplied ? 'bg-emerald-600 text-white' : ''}`}
                    >
                      {hasApplied ? (
                        <>
                          <Check className="size-4" />
                          <span>Candidature transmise avec succès !</span>
                        </>
                      ) : (
                        <>
                          <FileText className="size-4" />
                          <span>Postuler avec mon CV EmploiPro</span>
                        </>
                      )}
                    </Button>
                    <Link href="/create">
                      <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                        <Sparkles className="size-4 text-primary" />
                        <span>Créer un CV sur-mesure</span>
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Job Description Body */}
                <div className="mt-8 rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
                  <h2 className="text-lg font-bold text-foreground sm:text-xl">
                    À propos du poste
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
                    {job.description}
                  </p>

                  <h3 className="mt-8 text-base font-bold text-foreground sm:text-lg">
                    Missions & Responsabilités
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-foreground/80 sm:text-base">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-1 size-4 shrink-0 text-emerald-500" />
                      <span>Conception, développement et maintenance des projets selon les standards qualité de l’entreprise.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-1 size-4 shrink-0 text-emerald-500" />
                      <span>Collaboration étroite avec les équipes transverses (Management, Technique, Opérations).</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-1 size-4 shrink-0 text-emerald-500" />
                      <span>Veille technologique et participation à l’amélioration continue des processus.</span>
                    </li>
                  </ul>

                  <h3 className="mt-8 text-base font-bold text-foreground sm:text-lg">
                    Profil recherché
                  </h3>
                  <div className="mt-3 space-y-3">
                    <div className="flex items-start gap-3 rounded-2xl bg-secondary/50 p-3.5">
                      <GraduationCap className="size-5 shrink-0 text-primary" />
                      <div className="text-xs sm:text-sm">
                        <span className="font-bold text-foreground">Formation exigée :</span>{' '}
                        <span className="text-muted-foreground">
                          Ingénieur d’État, Master ou Licence dans la discipline concernée.
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 rounded-2xl bg-secondary/50 p-3.5">
                      <Languages className="size-5 shrink-0 text-primary" />
                      <div className="text-xs sm:text-sm">
                        <span className="font-bold text-foreground">Langues requises :</span>{' '}
                        <span className="text-muted-foreground">
                          Français (Courant / Professionnel), Arabe (Maternelle), Anglais (Un atout majeur).
                        </span>
                      </div>
                    </div>
                  </div>

                  <h3 className="mt-8 text-base font-bold text-foreground sm:text-lg">
                    Compétences & Mots-clés recherchés
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {job.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-xl bg-secondary px-3.5 py-1.5 text-xs font-semibold text-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Company card & Tips */}
              <div className="space-y-6">
                {/* Company Info Box */}
                <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${job.companyLogoBg} text-base font-black text-white`}
                    >
                      {job.companyLogoText}
                    </span>
                    <div>
                      <h4 className="font-bold text-foreground">{job.company}</h4>
                      <p className="text-xs text-muted-foreground">Entreprise vérifiée en Algérie</p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-2 text-xs text-muted-foreground">
                    <div className="flex items-center justify-between py-1 border-b border-border/50">
                      <span>Siège / Localisation</span>
                      <span className="font-semibold text-foreground">{job.wilaya}</span>
                    </div>
                    <div className="flex items-center justify-between py-1 border-b border-border/50">
                      <span>Secteur</span>
                      <span className="font-semibold text-foreground">{job.sectorName}</span>
                    </div>
                    <div className="flex items-center justify-between py-1">
                      <span>Statut</span>
                      <span className="font-semibold text-emerald-600">Recrutement actif</span>
                    </div>
                  </div>
                </div>

                {/* AI Advice Box */}
                <div className="rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/5 via-primary/10 to-transparent p-6 shadow-sm">
                  <div className="flex items-center gap-2">
                    <Sparkles className="size-5 text-primary" />
                    <h4 className="font-bold text-foreground text-sm">
                      Conseil Candidature ATS
                    </h4>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    Les recruteurs de <strong>{job.company}</strong> filtrent les candidatures avec des systèmes ATS. Intégrez les mots-clés <em>{job.tags.slice(0, 2).join(', ')}</em> dans votre CV pour maximiser vos chances.
                  </p>
                  <Link href="/create" className="mt-4 block">
                    <Button variant="primary" size="sm" className="w-full text-xs font-bold">
                      Générer mon CV pour cette offre
                    </Button>
                  </Link>
                </div>

                {/* Related Jobs */}
                <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
                  <h4 className="font-bold text-foreground text-sm">
                    Offres similaires en Algérie
                  </h4>
                  <div className="mt-4 space-y-3">
                    {relatedJobs.map((rJob) => (
                      <Link
                        key={rJob.id}
                        href={`/jobs/${rJob.id}`}
                        className="group block rounded-2xl border border-border/70 p-3 transition-colors hover:border-primary/40 hover:bg-secondary/40"
                      >
                        <div className="font-bold text-xs text-foreground group-hover:text-primary">
                          {rJob.title}
                        </div>
                        <div className="mt-1 flex items-center justify-between text-[11px] text-muted-foreground">
                          <span>{rJob.company}</span>
                          <span>{rJob.wilaya}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </main>

        <Footer />
      </div>
    </>
  )
}
