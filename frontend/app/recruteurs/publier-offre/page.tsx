'use client'

import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { Container } from '@/components/container'
import { Footer } from '@/components/footer'
import { Navbar } from '@/components/navbar'
import { ALGERIA_SECTORS, ALGERIA_WILAYAS } from '@/lib/algeria-data'
import {
  ArrowRight,
  Briefcase,
  Building,
  CheckCircle2,
  FileCheck,
  MapPin,
  Sparkles,
} from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export default function PostJobPage() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    email: '',
    phone: '',
    wilaya: '16',
    sector: 'tech',
    contract: 'CDI',
    experience: '1 - 3 ans',
    salary: '',
    description: '',
    requirements: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-background selection:bg-emerald-500 selection:text-white">
      <Navbar />

      <main className="pt-24 pb-20">
        <Container className="max-w-3xl">
          <div className="text-center">
            <Badge className="gap-2 px-3 py-1 text-xs">
              <Building className="size-3 text-emerald-500" />
              Espace Entreprises Algérie
            </Badge>
            <h1 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Publier une Offre d’Emploi
            </h1>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              Diffusez votre annonce auprès de milliers de candidats qualifiés dans les 58 Wilayas d’Algérie.
            </p>
          </div>

          {submitted ? (
            <div className="mt-10 rounded-3xl border border-emerald-500/30 bg-emerald-500/5 p-8 text-center sm:p-12">
              <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600">
                <CheckCircle2 className="size-8" />
              </div>
              <h2 className="mt-4 text-2xl font-bold text-foreground">
                Votre offre a été soumise avec succès !
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                Notre équipe valide votre annonce sous 2 heures ouvrées. Vous recevrez les candidatures directement sur votre email.
              </p>
              <div className="mt-6 flex justify-center gap-3">
                <Link href="/jobs">
                  <Button variant="primary" size="md">
                    Voir les offres en ligne
                  </Button>
                </Link>
                <Button variant="secondary" size="md" onClick={() => setSubmitted(false)}>
                  Publier une autre offre
                </Button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-10 rounded-3xl border border-border bg-card p-6 shadow-md sm:p-10"
            >
              <div className="space-y-6">
                {/* Job Title */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-foreground">
                    Intitulé du poste <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Ex: Développeur Full-Stack, Ingénieur HSE, Commercial B2B..."
                    className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                {/* Company & Email */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-foreground">
                      Nom de l’Entreprise <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Ex: Cevital, Yassir, Sonatrach, Startup..."
                      className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-foreground">
                      Email de réception des CVs <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="rh@entreprise.dz"
                      className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>

                {/* Wilaya & Sector */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-foreground">
                      Wilaya / Localisation <span className="text-destructive">*</span>
                    </label>
                    <select
                      value={formData.wilaya}
                      onChange={(e) => setFormData({ ...formData, wilaya: e.target.value })}
                      className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:outline-none"
                    >
                      {ALGERIA_WILAYAS.map((w) => (
                        <option key={w.code} value={w.code}>
                          {w.code} - {w.name} ({w.arabicName})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-foreground">
                      Secteur d’activité <span className="text-destructive">*</span>
                    </label>
                    <select
                      value={formData.sector}
                      onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
                      className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:outline-none"
                    >
                      {ALGERIA_SECTORS.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Contract & Experience & Salary */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-foreground">
                      Type de contrat
                    </label>
                    <select
                      value={formData.contract}
                      onChange={(e) => setFormData({ ...formData, contract: e.target.value })}
                      className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:outline-none"
                    >
                      <option value="CDI">CDI</option>
                      <option value="CDD">CDD</option>
                      <option value="Stage PFE">Stage PFE</option>
                      <option value="Freelance">Freelance</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-foreground">
                      Expérience
                    </label>
                    <select
                      value={formData.experience}
                      onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                      className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:outline-none"
                    >
                      <option value="Débutant / Junior">Débutant / Junior</option>
                      <option value="1 - 3 ans">1 à 3 ans</option>
                      <option value="3 - 5 ans">3 à 5 ans</option>
                      <option value="Senior (+5 ans)">Senior (+5 ans)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-foreground">
                      Salaire mensuel (DZD)
                    </label>
                    <input
                      type="text"
                      value={formData.salary}
                      onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                      placeholder="Ex: 120,000 DZD ou Confidentiel"
                      className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:outline-none"
                    />
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-foreground">
                    Description du poste & Missions <span className="text-destructive">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Présentez les missions principales, l’équipe, et les objectifs..."
                    className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                  />
                </div>

                {/* Requirements */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-foreground">
                    Profil recherché & Compétences requises
                  </label>
                  <textarea
                    rows={3}
                    value={formData.requirements}
                    onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                    placeholder="Diplômes (Ingénieur, Master...), compétences techniques, langues..."
                    className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                  />
                </div>

                <Button type="submit" variant="primary" size="lg" className="w-full">
                  Publier l’offre d’emploi gratuitement
                </Button>
              </div>
            </form>
          )}
        </Container>
      </main>

      <Footer />
    </div>
  )
}
