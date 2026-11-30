import { Container } from '@/components/container'
import { Globe, AtSign, MessageSquareShare, MapPin } from 'lucide-react'
import Link from 'next/link'

const columns = [
  {
    title: "Offres d'Emploi par Wilaya",
    links: [
      { label: "Emploi Alger (16)", href: "#featured-jobs-section" },
      { label: "Emploi Oran (31)", href: "#featured-jobs-section" },
      { label: "Emploi Constantine (25)", href: "#featured-jobs-section" },
      { label: "Emploi Hassi Messaoud (30)", href: "#featured-jobs-section" },
      { label: "Emploi Sétif (19)", href: "#featured-jobs-section" },
      { label: "Emploi Blida (09)", href: "#featured-jobs-section" },
    ],
  },
  {
    title: 'Secteurs en Algérie',
    links: [
      { label: 'Informatique & Télécoms', href: '#sectors-heading' },
      { label: 'Commercial & Vente', href: '#sectors-heading' },
      { label: 'Énergie, Pétrole & Gaz', href: '#sectors-heading' },
      { label: 'Banque & Finance', href: '#sectors-heading' },
      { label: 'Ingénierie & BTP', href: '#sectors-heading' },
      { label: 'Santé & Pharmacie', href: '#sectors-heading' },
    ],
  },
  {
    title: 'Outils & Carrière',
    links: [
      { label: 'Créateur de CV ATS', href: '/create' },
      { label: 'Modèles de CV Gratuits', href: '/templates' },
      { label: 'Exemples de CV par Métier', href: '/examples' },
      { label: 'Lettres de Motivation', href: '/cover-letter-examples' },
      { label: 'Blog & Conseils Recrutement', href: '/blog' },
      { label: 'Espace Recruteurs', href: '/admin' },
    ],
  },
]

const social = [
  { label: 'LinkedIn', icon: MessageSquareShare, href: '#' },
  { label: 'X / Twitter', icon: AtSign, href: '#' },
  { label: 'Site Web', icon: Globe, href: '#' },
]

export function Footer() {
  return (
    <footer
      className="border-t border-border bg-secondary/80"
      aria-labelledby="footer-heading"
    >
      <h2 id="footer-heading" className="sr-only">
        Pied de page
      </h2>
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Link
              href="/"
              className="flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              aria-label="EmploiPro Algérie"
            >
              <img src="/logo.png" alt="EmploiPro" className="h-8 w-auto object-contain rounded-lg" />
              <div className="flex items-center gap-1.5">
                <span className="text-lg font-bold tracking-tight text-foreground">
                  EmploiPro
                </span>
                <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-extrabold text-emerald-600">
                  DZ
                </span>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              La plateforme de référence en Algérie pour trouver un emploi dans les 58 Wilayas et concevoir un CV professionnel conforme aux normes des recruteurs.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {social.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  className="flex size-10 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:text-primary"
                >
                  <item.icon className="size-4.5" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h3 className="text-sm font-bold text-foreground">{column.title}</h3>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs text-muted-foreground outline-none transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            &copy; 2026 EmploiPro Algérie. Tous droits réservés.
          </p>
          <div className="flex items-center gap-6 text-xs">
            {['Confidentialité', 'Conditions Générales', 'Contact', 'Mentions Légales'].map((link) => (
              <a
                key={link}
                href="#"
                className="rounded text-muted-foreground outline-none transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  )
}
