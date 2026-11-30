'use client'

import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { Container } from '@/components/container'
import { Footer } from '@/components/footer'
import { Navbar } from '@/components/navbar'
import {
  ALGERIA_SECTORS,
  ALGERIA_WILAYAS,
  FEATURED_ALGERIAN_JOBS,
  type AlgerianJob,
} from '@/lib/algeria-data'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Briefcase,
  Building2,
  Calendar,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  ExternalLink,
  FileText,
  Filter,
  Globe,
  MapPin,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react'
import Link from 'next/link'
import { useMemo, useState } from 'react'

export default function JobsPage() {
  const [keyword, setKeyword] = useState('')
  const [selectedWilaya, setSelectedWilaya] = useState('')
  const [selectedSector, setSelectedSector] = useState('all')
  const [selectedContract, setSelectedContract] = useState('all')
  const [selectedExperience, setSelectedExperience] = useState('all')
  const [remoteOnly, setRemoteOnly] = useState(false)
  const [sortBy, setSortBy] = useState<'recent' | 'popular'>('recent')
  const [activeJobModal, setActiveJobModal] = useState<AlgerianJob | null>(null)
  const [appliedJobs, setAppliedJobs] = useState<Record<string, boolean>>({})
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false)

  // Filter jobs based on all criteria
  const filteredJobs = useMemo(() => {
    return FEATURED_ALGERIAN_JOBS.filter((job) => {
      // Keyword search
      if (keyword.trim()) {
        const q = keyword.toLowerCase()
        const matchTitle = job.title.toLowerCase().includes(q)
        const matchCompany = job.company.toLowerCase().includes(q)
        const matchTags = job.tags.some((t) => t.toLowerCase().includes(q))
        const matchDesc = job.description.toLowerCase().includes(q)
        if (!matchTitle && !matchCompany && !matchTags && !matchDesc) return false
      }
      // Wilaya filter
      if (selectedWilaya && job.wilayaCode !== selectedWilaya) {
        return false
      }
      // Sector filter
      if (selectedSector !== 'all' && job.sectorId !== selectedSector) {
        return false
      }
      // Contract filter
      if (selectedContract !== 'all' && job.contractType !== selectedContract) {
        return false
      }
      // Experience filter
      if (selectedExperience !== 'all' && job.experienceLevel !== selectedExperience) {
        return false
      }
      // Remote only
      if (remoteOnly && !job.isRemote) {
        return false
      }
      return true
    })
  }, [
    keyword,
    selectedWilaya,
    selectedSector,
    selectedContract,
    selectedExperience,
    remoteOnly,
  ])

  const handleResetFilters = () => {
    setKeyword('')
    setSelectedWilaya('')
    setSelectedSector('all')
    setSelectedContract('all')
    setSelectedExperience('all')
    setRemoteOnly(false)
  }

  const handleApply = (jobId: string) => {
    setAppliedJobs((prev) => ({ ...prev, [jobId]: true }))
  }

  const activeFiltersCount =
    (selectedWilaya ? 1 : 0) +
    (selectedSector !== 'all' ? 1 : 0) +
    (selectedContract !== 'all' ? 1 : 0) +
    (selectedExperience !== 'all' ? 1 : 0) +
    (remoteOnly ? 1 : 0)

  return (
    <div className="min-h-screen bg-background selection:bg-emerald-500 selection:text-white">
      <Navbar />

      <main className="pt-24 pb-20">
        {/* Header section */}
        <section className="border-b border-border/80 bg-secondary/30 py-10 lg:py-14">
          <Container>
            <div className="mx-auto max-w-4xl text-center">
              <Badge className="gap-2 px-3 py-1 text-xs">
                <span className="flex size-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-foreground">Offres d’Emploi dans les 58 Wilayas</span>
              </Badge>
              <h1 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                Trouvez votre prochain emploi en Algérie
              </h1>
              <p className="mx-auto mt-3 max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg">
                Explorez des centaines d’offres d’emploi vérifiées à Alger, Oran, Constantine, Hassi Messaoud et postulez avec votre CV en 1 clic.
              </p>

              {/* Top Search Bar */}
              <div className="mt-8 rounded-3xl border border-border bg-card p-3 shadow-md">
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-[1.4fr_1.1fr_auto]">
                  <div className="relative flex items-center rounded-2xl border border-border bg-background px-3.5 py-2.5 focus-within:border-primary">
                    <Search className="mr-2.5 size-4.5 text-muted-foreground" />
                    <input
                      type="text"
                      value={keyword}
                      onChange={(e) => setKeyword(e.target.value)}
                      placeholder="Poste, compétence, entreprise..."
                      className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
                    />
                    {keyword && (
                      <button
                        type="button"
                        onClick={() => setKeyword('')}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        <X className="size-4" />
                      </button>
                    )}
                  </div>

                  <div className="relative flex items-center rounded-2xl border border-border bg-background px-3.5 py-2.5 focus-within:border-primary">
                    <MapPin className="mr-2.5 size-4.5 text-muted-foreground" />
                    <select
                      value={selectedWilaya}
                      onChange={(e) => setSelectedWilaya(e.target.value)}
                      className="w-full cursor-pointer bg-transparent text-sm text-foreground focus:outline-none"
                    >
                      <option value="">Toutes les Wilayas (58)</option>
                      {ALGERIA_WILAYAS.map((w) => (
                        <option key={w.code} value={w.code}>
                          {w.code} - {w.name} ({w.arabicName})
                        </option>
                      ))}
                    </select>
                  </div>

                  <Button
                    variant="primary"
                    size="md"
                    className="flex w-full items-center justify-center gap-2 rounded-2xl sm:w-auto"
                  >
                    <Search className="size-4" />
                    <span>Filtrer</span>
                  </Button>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Content Section: Sidebar Filters + Job Cards Feed */}
        <Container className="mt-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[280px_1fr]">
            {/* Desktop Filters Sidebar */}
            <aside className="hidden lg:block">
              <div className="sticky top-28 rounded-3xl border border-border bg-card p-6 shadow-sm">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div className="flex items-center gap-2 font-bold text-foreground">
                    <Filter className="size-4 text-primary" />
                    <span>Filtres de recherche</span>
                  </div>
                  {activeFiltersCount > 0 && (
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      className="flex items-center gap-1 text-xs text-primary hover:underline"
                    >
                      <RotateCcw className="size-3" />
                      <span>Réinitialiser</span>
                    </button>
                  )}
                </div>

                {/* Filter: Sector */}
                <div className="mt-5">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Secteur d’activité
                  </label>
                  <select
                    value={selectedSector}
                    onChange={(e) => setSelectedSector(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-border bg-background px-3 py-2 text-xs font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    <option value="all">Tous les secteurs</option>
                    {ALGERIA_SECTORS.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Filter: Contract Type */}
                <div className="mt-5">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Type de contrat
                  </label>
                  <div className="mt-2 space-y-1.5">
                    {[
                      { id: 'all', label: 'Tous les contrats' },
                      { id: 'CDI', label: 'CDI (Durée indéterminée)' },
                      { id: 'CDD', label: 'CDD (Durée déterminée)' },
                      { id: 'Stage PFE', label: 'Stage PFE / Pré-emploi' },
                      { id: 'Freelance', label: 'Freelance / Mission' },
                    ].map((item) => (
                      <label
                        key={item.id}
                        className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1 text-xs text-foreground transition-colors hover:bg-secondary"
                      >
                        <input
                          type="radio"
                          name="contract"
                          checked={selectedContract === item.id}
                          onChange={() => setSelectedContract(item.id)}
                          className="text-primary focus:ring-primary"
                        />
                        <span>{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Filter: Experience Level */}
                <div className="mt-5">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Expérience requise
                  </label>
                  <div className="mt-2 space-y-1.5">
                    {[
                      { id: 'all', label: 'Toutes expériences' },
                      { id: 'Débutant / Junior', label: 'Débutant / Junior (< 1 an)' },
                      { id: '1 - 3 ans', label: '1 à 3 ans' },
                      { id: '3 - 5 ans', label: '3 à 5 ans' },
                      { id: 'Senior (+5 ans)', label: 'Senior (+5 ans)' },
                    ].map((item) => (
                      <label
                        key={item.id}
                        className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1 text-xs text-foreground transition-colors hover:bg-secondary"
                      >
                        <input
                          type="radio"
                          name="experience"
                          checked={selectedExperience === item.id}
                          onChange={() => setSelectedExperience(item.id)}
                          className="text-primary focus:ring-primary"
                        />
                        <span>{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Filter: Remote / Télétravail */}
                <div className="mt-5 border-t border-border pt-4">
                  <label className="flex cursor-pointer items-center justify-between text-xs font-semibold text-foreground">
                    <span>Télétravail possible</span>
                    <input
                      type="checkbox"
                      checked={remoteOnly}
                      onChange={(e) => setRemoteOnly(e.target.checked)}
                      className="size-4 rounded text-primary focus:ring-primary"
                    />
                  </label>
                </div>

                {/* Promo Card: Create CV */}
                <div className="mt-6 rounded-2xl border border-primary/20 bg-primary/5 p-4 text-center">
                  <Sparkles className="mx-auto size-6 text-primary" />
                  <h4 className="mt-2 text-xs font-bold text-foreground">
                    Boostez vos chances d’embauche
                  </h4>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    Créez un CV ATS gratuit adapté aux recruteurs en Algérie.
                  </p>
                  <Link href="/create" className="mt-3 block">
                    <Button variant="primary" size="sm" className="w-full text-xs">
                      Créer mon CV
                    </Button>
                  </Link>
                </div>
              </div>
            </aside>

            {/* Mobile Filter Button */}
            <div className="flex items-center justify-between lg:hidden">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setMobileFilterOpen(true)}
                className="flex items-center gap-2 text-xs font-bold"
              >
                <SlidersHorizontal className="size-4" />
                <span>Filtres {activeFiltersCount > 0 && `(${activeFiltersCount})`}</span>
              </Button>
              <span className="text-xs text-muted-foreground">
                {filteredJobs.length} offre{filteredJobs.length > 1 ? 's' : ''} trouvée
                {filteredJobs.length > 1 ? 's' : ''}
              </span>
            </div>

            {/* Main Job Results Column */}
            <div>
              {/* Top Controls Bar */}
              <div className="hidden items-center justify-between border-b border-border pb-4 lg:flex">
                <span className="text-sm font-semibold text-foreground">
                  <span className="text-primary font-bold">{filteredJobs.length}</span> offre
                  {filteredJobs.length > 1 ? 's' : ''} d’emploi disponible
                  {filteredJobs.length > 1 ? 's' : ''}
                </span>

                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>Trier par :</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as 'recent' | 'popular')}
                    className="rounded-lg border border-border bg-card px-2.5 py-1 text-xs font-semibold text-foreground focus:outline-none"
                  >
                    <option value="recent">Plus récentes</option>
                    <option value="popular">Recommandées</option>
                  </select>
                </div>
              </div>

              {/* Job Listings List */}
              <div className="mt-6 space-y-4">
                {filteredJobs.length === 0 ? (
                  <div className="rounded-3xl border border-dashed border-border bg-card p-12 text-center">
                    <Briefcase className="mx-auto size-12 text-muted-foreground/40" />
                    <h3 className="mt-4 text-lg font-bold text-foreground">
                      Aucune offre ne correspond à vos filtres
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Modifiez votre mot-clé, choisissez une autre Wilaya ou réinitialisez les filtres.
                    </p>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={handleResetFilters}
                      className="mt-5"
                    >
                      Réinitialiser tous les filtres
                    </Button>
                  </div>
                ) : (
                  filteredJobs.map((job) => (
                    <article
                      key={job.id}
                      className="group relative overflow-hidden rounded-3xl border border-border bg-card p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md sm:p-6"
                    >
                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                        <div className="flex items-start gap-4">
                          <span
                            className={`flex size-14 shrink-0 items-center justify-center rounded-2xl ${job.companyLogoBg} text-lg font-black text-white shadow-sm`}
                          >
                            {job.companyLogoText}
                          </span>

                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <Link
                                href={`/jobs/${job.id}`}
                                className="text-base font-bold text-foreground transition-colors hover:text-primary sm:text-lg"
                              >
                                {job.title}
                              </Link>
                              {job.isFeatured && (
                                <span className="rounded-full bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-bold text-amber-600">
                                  ★ Vedette
                                </span>
                              )}
                            </div>

                            <div className="mt-1 flex flex-wrap items-center gap-y-1 gap-x-3 text-xs text-muted-foreground">
                              <span className="font-semibold text-foreground">{job.company}</span>
                              <span>•</span>
                              <span className="flex items-center gap-1">
                                <MapPin className="size-3 text-primary" />
                                {job.wilaya}
                              </span>
                              <span>•</span>
                              <span className="flex items-center gap-1">
                                <Briefcase className="size-3" />
                                {job.experienceLevel}
                              </span>
                            </div>

                            <p className="mt-3 text-xs leading-relaxed text-muted-foreground line-clamp-2 sm:text-sm">
                              {job.description}
                            </p>

                            <div className="mt-4 flex flex-wrap items-center gap-1.5">
                              <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 text-[11px] font-bold text-emerald-600">
                                {job.contractType}
                              </span>
                              {job.salaryRange && (
                                <span className="rounded-md bg-secondary px-2 py-0.5 text-[11px] font-medium text-foreground">
                                  {job.salaryRange}
                                </span>
                              )}
                              {job.tags.slice(0, 3).map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-md bg-secondary/60 px-2 py-0.5 text-[11px] text-muted-foreground"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Action buttons */}
                        <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-end">
                          <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                            <Clock className="size-3" />
                            {job.postedDate}
                          </span>
                          <div className="mt-2 flex items-center gap-2">
                            <Link href={`/jobs/${job.id}`}>
                              <Button variant="secondary" size="sm" className="text-xs font-bold">
                                Détails
                              </Button>
                            </Link>
                            <Button
                              variant="primary"
                              size="sm"
                              onClick={() => handleApply(job.id)}
                              disabled={appliedJobs[job.id]}
                              className={`text-xs font-bold ${
                                appliedJobs[job.id] ? 'bg-emerald-600 text-white' : ''
                              }`}
                            >
                              {appliedJobs[job.id] ? (
                                <>
                                  <Check className="size-3.5" />
                                  <span>Postulé</span>
                                </>
                              ) : (
                                <span>Postuler</span>
                              )}
                            </Button>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))
                )}
              </div>
            </div>
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  )
}
