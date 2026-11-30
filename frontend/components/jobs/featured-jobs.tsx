'use client'

import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { Container } from '@/components/container'
import { Reveal } from '@/components/reveal'
import { ALGERIA_SECTORS, FEATURED_ALGERIAN_JOBS, type AlgerianJob } from '@/lib/algeria-data'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Briefcase,
  Building2,
  Calendar,
  Check,
  ChevronRight,
  ExternalLink,
  FileText,
  Filter,
  MapPin,
  Sparkles,
  X,
} from 'lucide-react'
import Link from 'next/link'
import { useMemo, useState } from 'react'

interface FeaturedJobsProps {
  filterKeyword?: string
  filterWilaya?: string
  filterSector?: string
}

export function FeaturedJobs({
  filterKeyword = '',
  filterWilaya = '',
  filterSector = '',
}: FeaturedJobsProps) {
  const [selectedContract, setSelectedContract] = useState<string>('all')
  const [selectedSector, setSelectedSector] = useState<string>(filterSector || 'all')
  const [activeJobModal, setActiveJobModal] = useState<AlgerianJob | null>(null)
  const [appliedJobs, setAppliedJobs] = useState<Record<string, boolean>>({})

  // Filter jobs dynamically
  const filteredJobs = useMemo(() => {
    return FEATURED_ALGERIAN_JOBS.filter((job) => {
      // Contract filter
      if (selectedContract !== 'all' && job.contractType !== selectedContract) {
        return false
      }
      // Sector filter
      if (selectedSector !== 'all' && job.sectorId !== selectedSector) {
        return false
      }
      // Wilaya filter
      if (filterWilaya && job.wilayaCode !== filterWilaya) {
        return false
      }
      // Keyword filter
      if (filterKeyword) {
        const query = filterKeyword.toLowerCase()
        const matchTitle = job.title.toLowerCase().includes(query)
        const matchCompany = job.company.toLowerCase().includes(query)
        const matchTags = job.tags.some((t) => t.toLowerCase().includes(query))
        const matchDesc = job.description.toLowerCase().includes(query)
        if (!matchTitle && !matchCompany && !matchTags && !matchDesc) {
          return false
        }
      }
      return true
    })
  }, [selectedContract, selectedSector, filterWilaya, filterKeyword])

  const handleApply = (jobId: string) => {
    setAppliedJobs((prev) => ({ ...prev, [jobId]: true }))
  }

  return (
    <section
      id="featured-jobs-section"
      className="relative bg-secondary/30 py-20 lg:py-28"
      aria-labelledby="jobs-heading"
    >
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal>
              <Badge>
                <span className="size-1.5 rounded-full bg-emerald-500" />
                Offres d’emploi vérifiées
              </Badge>
            </Reveal>
            <Reveal delay={0.05}>
              <h2
                id="jobs-heading"
                className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
              >
                Dernières Opportunités en Algérie
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-2 text-pretty text-base text-muted-foreground sm:text-lg">
                Postulez directement aux offres publiées par les entreprises nationales et internationales.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <Link href="/create">
              <Button variant="primary" size="md" className="group shadow-sm">
                <FileText className="size-4" />
                <span>Créer mon CV pour postuler</span>
                <ChevronRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </Reveal>
        </div>

        {/* Filters Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-5">
          {/* Contract Types Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'all', label: 'Tous les contrats' },
              { id: 'CDI', label: 'CDI' },
              { id: 'CDD', label: 'CDD' },
              { id: 'Stage PFE', label: 'Stage PFE' },
              { id: 'Freelance', label: 'Freelance' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedContract(tab.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
                  selectedContract === tab.id
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'bg-card text-muted-foreground hover:bg-secondary hover:text-foreground'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Sector Selector */}
          <div className="flex items-center gap-2">
            <Filter className="size-4 text-muted-foreground" />
            <select
              value={selectedSector}
              onChange={(e) => setSelectedSector(e.target.value)}
              className="rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
              aria-label="Filtrer par secteur"
            >
              <option value="all">Tous les secteurs</option>
              {ALGERIA_SECTORS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Job Listings Grid */}
        <div className="mt-8 grid gap-4">
          {filteredJobs.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-border bg-card p-12 text-center">
              <Briefcase className="mx-auto size-12 text-muted-foreground/50" />
              <h3 className="mt-4 text-lg font-bold text-foreground">
                Aucune offre ne correspond à vos critères
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Essayez d’élargir vos filtres ou de sélectionner une autre Wilaya.
              </p>
              <Button
                variant="secondary"
                size="sm"
                className="mt-5"
                onClick={() => {
                  setSelectedContract('all')
                  setSelectedSector('all')
                }}
              >
                Réinitialiser les filtres
              </Button>
            </div>
          ) : (
            filteredJobs.map((job, idx) => (
              <motion.article
                key={job.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="group relative overflow-hidden rounded-3xl border border-border bg-card p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md sm:p-6"
              >
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                  {/* Left info */}
                  <div className="flex items-start gap-4">
                    <span
                      className={`flex size-13 shrink-0 items-center justify-center rounded-2xl ${job.companyLogoBg} text-base font-black text-white shadow-sm`}
                    >
                      {job.companyLogoText}
                    </span>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-bold text-foreground transition-colors group-hover:text-primary sm:text-lg">
                          {job.title}
                        </h3>
                        {job.isFeatured && (
                          <span className="rounded-full bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-bold text-amber-600">
                            ★ En Vedette
                          </span>
                        )}
                      </div>

                      <div className="mt-1 flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-muted-foreground">
                        <span className="font-semibold text-foreground">{job.company}</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="size-3 text-primary" />
                          {job.wilaya}
                        </span>
                        <span className="flex items-center gap-1">
                          <Briefcase className="size-3" />
                          {job.experienceLevel}
                        </span>
                        {job.salaryRange && (
                          <span className="font-medium text-emerald-600 dark:text-emerald-400">
                            {job.salaryRange}
                          </span>
                        )}
                      </div>

                      {/* Tags */}
                      <div className="mt-3 flex flex-wrap items-center gap-1.5">
                        <span className="rounded-md bg-secondary px-2 py-0.5 text-[11px] font-bold text-foreground">
                          {job.contractType}
                        </span>
                        {job.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-secondary/70 px-2 py-0.5 text-[11px] text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Actions */}
                  <div className="flex items-center justify-between gap-3 border-t border-border/50 pt-3 md:border-t-0 md:pt-0">
                    <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                      <Calendar className="size-3" />
                      {job.postedDate}
                    </span>

                    <div className="flex items-center gap-2">
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => setActiveJobModal(job)}
                        className="rounded-xl text-xs font-bold"
                      >
                        Détails
                      </Button>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => handleApply(job.id)}
                        disabled={appliedJobs[job.id]}
                        className={`rounded-xl text-xs font-bold ${
                          appliedJobs[job.id] ? 'bg-emerald-600 text-white' : ''
                        }`}
                      >
                        {appliedJobs[job.id] ? (
                          <>
                            <Check className="size-3.5" />
                            <span>Candidature envoyée</span>
                          </>
                        ) : (
                          <span>Postuler</span>
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))
          )}
        </div>
      </Container>

      {/* Quick Job Details & Application Modal */}
      <AnimatePresence>
        {activeJobModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setActiveJobModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border bg-card p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActiveJobModal(null)}
                className="absolute right-5 top-5 flex size-9 items-center justify-center rounded-full bg-secondary text-muted-foreground transition-colors hover:bg-border hover:text-foreground"
                aria-label="Fermer la modal"
              >
                <X className="size-5" />
              </button>

              <div className="flex items-start gap-4">
                <span
                  className={`flex size-14 shrink-0 items-center justify-center rounded-2xl ${activeJobModal.companyLogoBg} text-xl font-black text-white`}
                >
                  {activeJobModal.companyLogoText}
                </span>
                <div>
                  <h3 className="text-xl font-extrabold text-foreground sm:text-2xl">
                    {activeJobModal.title}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                    <span className="font-semibold text-foreground">{activeJobModal.company}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="size-3.5 text-primary" />
                      {activeJobModal.wilaya}
                    </span>
                    <span>•</span>
                    <span className="rounded-md bg-secondary px-2 py-0.5 text-xs font-bold text-foreground">
                      {activeJobModal.contractType}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-border pt-5">
                <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                  Description du poste
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-foreground/90 sm:text-base">
                  {activeJobModal.description}
                </p>

                <h4 className="mt-6 text-sm font-bold uppercase tracking-wider text-muted-foreground">
                  Compétences & Mots-clés recherchés
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {activeJobModal.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg bg-secondary px-3 py-1 text-xs font-semibold text-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl border border-primary/20 bg-primary/5 p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-foreground">
                    <Sparkles className="size-4 text-primary" />
                    <span>Conseil pour maximiser vos chances :</span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Les recruteurs de {activeJobModal.company} utilisent des logiciels ATS. Utilisez notre créateur de CV pour générer un CV parfaitement aligné avec cette offre.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-end">
                <Link href="/create" className="w-full sm:w-auto">
                  <Button variant="secondary" size="md" className="w-full">
                    <FileText className="size-4" />
                    Adapter mon CV avec l’IA
                  </Button>
                </Link>
                <Button
                  variant="primary"
                  size="md"
                  className="w-full sm:w-auto"
                  onClick={() => {
                    handleApply(activeJobModal.id)
                    setActiveJobModal(null)
                  }}
                >
                  <Check className="size-4" />
                  Postuler avec mon CV
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
