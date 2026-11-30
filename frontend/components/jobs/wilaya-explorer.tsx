'use client'

import { Container } from '@/components/container'
import { MapPin } from 'lucide-react'

const topWilayas = [
  { code: '16', name: 'Alger (Algérois)', offers: '1,420+' },
  { code: '31', name: 'Oran (Oranais)', offers: '850+' },
  { code: '25', name: 'Constantine', offers: '540+' },
  { code: '30', name: 'Ouargla / Hassi Messaoud', offers: '410+' },
  { code: '19', name: 'Sétif', offers: '380+' },
  { code: '09', name: 'Blida', offers: '360+' },
  { code: '06', name: 'Béjaïa', offers: '290+' },
  { code: '23', name: 'Annaba', offers: '270+' },
  { code: '35', name: 'Boumerdès', offers: '210+' },
  { code: '15', name: 'Tizi Ouzou', offers: '190+' },
  { code: '13', name: 'Tlemcen', offers: '180+' },
  { code: '34', name: 'Bordj Bou Arreridj', offers: '140+' },
]

interface WilayaExplorerProps {
  onSelectWilaya?: (wilayaCode: string) => void
}

export function WilayaExplorer({ onSelectWilaya }: WilayaExplorerProps) {
  const handleClick = (code: string) => {
    if (onSelectWilaya) {
      onSelectWilaya(code)
    }
    const el = document.getElementById('featured-jobs-section')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="border-t border-border/70 bg-card py-12" aria-label="Recherche par Wilaya">
      <Container>
        <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-base font-bold text-foreground sm:text-lg">
              Offres d’emploi par Wilaya en Algérie
            </h3>
            <p className="text-xs text-muted-foreground sm:text-sm">
              Accédez directement aux postes disponibles dans votre région
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          {topWilayas.map((w) => (
            <button
              key={w.code}
              type="button"
              onClick={() => handleClick(w.code)}
              className="flex items-center gap-2 rounded-xl border border-border bg-secondary/60 px-3.5 py-2 text-xs font-medium text-foreground transition-all hover:border-primary/50 hover:bg-primary/5 hover:text-primary"
            >
              <MapPin className="size-3.5 text-primary" />
              <span>{w.name}</span>
              <span className="rounded-full bg-background px-1.5 py-0.5 text-[10px] font-bold text-muted-foreground">
                {w.offers}
              </span>
            </button>
          ))}
        </div>
      </Container>
    </section>
  )
}
