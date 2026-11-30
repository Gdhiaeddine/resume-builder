'use client'

import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { Container } from '@/components/container'
import { ALGERIA_WILAYAS } from '@/lib/algeria-data'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  FileText,
  MapPin,
  Search,
  Sparkles,
  TrendingUp,
} from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

interface AlgeriaHeroProps {
  onSearch?: (keywords: string, wilaya: string) => void
}

export function AlgeriaHero({ onSearch }: AlgeriaHeroProps) {
  const [keyword, setKeyword] = useState('')
  const [selectedWilaya, setSelectedWilaya] = useState('')

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (onSearch) {
      onSearch(keyword, selectedWilaya)
    } else {
      const el = document.getElementById('featured-jobs-section')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <section className="relative overflow-hidden pt-24 pb-16 lg:pt-28 lg:pb-20" aria-labelledby="hero-title">
      {/* Background gradients */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-pattern [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,black,transparent)]" />
        <div className="absolute left-1/2 top-[-10%] h-[550px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.12),transparent_70%)] blur-3xl" />
        <div className="absolute right-[-5%] top-[20%] size-80 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.14),transparent_70%)] blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-5%] size-80 rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.1),transparent_70%)] blur-3xl" />
      </div>

      <Container>
        <div className="mx-auto max-w-4xl text-center">
          {/* Top Pill / Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center"
          >
            <Badge className="gap-2 px-3.5 py-1.5 text-xs font-semibold">
              <span className="flex size-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-foreground">Portail Emploi & Recrutement n°1 en Algérie</span>
              <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-bold text-emerald-600">
                58 Wilayas
              </span>
            </Badge>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 text-balance text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.12]"
          >
            Trouvez votre emploi en Algérie &{' '}
            <span className="bg-gradient-to-r from-emerald-600 via-primary to-blue-600 bg-clip-text text-transparent">
              Créez un CV percutant
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl"
          >
            Explorez des milliers d’offres d’emploi auprès des meilleures entreprises en Algérie et générez un CV ATS conforme aux exigences des recruteurs en 5 minutes.
          </motion.p>

          {/* Search Box Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10"
          >
            <form
              onSubmit={handleSearchSubmit}
              className="rounded-3xl border border-border/80 bg-card p-3 shadow-[0_20px_60px_-15px_rgba(15,23,42,0.12)] ring-1 ring-black/[0.03] backdrop-blur-sm sm:p-4"
            >
              <div className="grid grid-cols-1 gap-3 md:grid-cols-[1.4fr_1.1fr_auto]">
                {/* Keyword input */}
                <div className="relative flex items-center rounded-2xl border border-border bg-background px-4 py-3 transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
                  <Search className="mr-3 size-5 shrink-0 text-muted-foreground" />
                  <input
                    type="text"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    placeholder="Intitulé du poste, métier ou compétence (ex: Développeur, HSE, Commercial...)"
                    className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none"
                  />
                </div>

                {/* Wilaya select */}
                <div className="relative flex items-center rounded-2xl border border-border bg-background px-4 py-3 transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
                  <MapPin className="mr-3 size-5 shrink-0 text-muted-foreground" />
                  <select
                    value={selectedWilaya}
                    onChange={(e) => setSelectedWilaya(e.target.value)}
                    className="w-full cursor-pointer bg-transparent text-sm text-foreground focus:outline-none"
                    aria-label="Sélectionner une Wilaya"
                  >
                    <option value="">Toutes les Wilayas (58)</option>
                    <option value="16">16 - Alger (Algérois)</option>
                    <option value="31">31 - Oran (Oranais)</option>
                    <option value="25">25 - Constantine</option>
                    <option value="30">30 - Ouargla / Hassi Messaoud</option>
                    <option value="19">19 - Sétif</option>
                    <option value="09">09 - Blida</option>
                    <option value="06">06 - Béjaïa</option>
                    <option value="23">23 - Annaba</option>
                    <option value="35">35 - Boumerdès</option>
                    <option value="15">15 - Tizi Ouzou</option>
                    <option value="13">13 - Tlemcen</option>
                    <optgroup label="Toutes les 58 Wilayas">
                      {ALGERIA_WILAYAS.map((w) => (
                        <option key={w.code} value={w.code}>
                          {w.code} - {w.name} ({w.arabicName})
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>

                {/* Submit button */}
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="group flex w-full items-center justify-center gap-2 rounded-2xl shadow-lg md:w-auto"
                >
                  <Search className="size-4" />
                  <span>Rechercher</span>
                </Button>
              </div>

              {/* Quick tags */}
              <div className="mt-3 flex flex-wrap items-center justify-start gap-2 px-1 text-xs text-muted-foreground">
                <span className="font-medium text-foreground">Recherches fréquentes:</span>
                {[
                  'Développeur Informatique',
                  'Ingénieur HSE',
                  'Commercial B2B',
                  'Comptable Alger',
                  'Stage PFE 2026',
                  'Télétravail',
                ].map((tag) => (
                  <button
                    type="button"
                    key={tag}
                    onClick={() => {
                      setKeyword(tag)
                      if (onSearch) onSearch(tag, selectedWilaya)
                    }}
                    className="rounded-lg bg-secondary px-2.5 py-1 font-medium text-foreground/80 transition-colors hover:bg-primary/10 hover:text-primary"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </form>
          </motion.div>

          {/* Quick Dual CTA Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link href="/create">
              <div className="group flex items-center gap-3 rounded-2xl border border-primary/20 bg-primary/5 px-5 py-3 transition-all hover:border-primary/40 hover:bg-primary/10">
                <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                  <FileText className="size-4" />
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-1.5 text-sm font-bold text-foreground">
                    Créer mon CV Gratuitement
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Modèles ATS adaptés aux entreprises en Algérie
                  </div>
                </div>
              </div>
            </Link>

            <Link href="/admin">
              <div className="group flex items-center gap-3 rounded-2xl border border-border bg-card px-5 py-3 transition-all hover:border-border hover:bg-secondary">
                <div className="flex size-9 items-center justify-center rounded-xl bg-secondary text-foreground">
                  <Building2 className="size-4" />
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-1.5 text-sm font-bold text-foreground">
                    Vous êtes Recruteur ?
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Publiez vos offres & accédez à la CVthèque
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Trust points */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="size-4 text-emerald-500" />
              <span>5,000+ Offres d’emploi actives</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="size-4 text-emerald-500" />
              <span>CV Conformes ATS & Recruteurs DZ</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="size-4 text-emerald-500" />
              <span>100% Gratuit pour les candidats</span>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
