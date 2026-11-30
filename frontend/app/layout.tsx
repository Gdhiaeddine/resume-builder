import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { AuthProvider } from '@/lib/auth-context'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: "EmploiPro Algérie — Offres d'Emploi & Créateur de CV n°1 en Algérie",
  description:
    "Trouvez les meilleures offres d'emploi en Algérie dans les 58 Wilayas (Alger, Oran, Constantine, Hassi Messaoud...) et créez un CV professionnel conforme aux normes des recruteurs et filtres ATS en 5 minutes.",
  keywords: [
    "Emploi Algérie",
    "Offres d'emploi Algérie",
    "Recrutement Algérie",
    "Emploitic",
    "Indeed Algérie",
    "Emploi Alger",
    "Emploi Oran",
    "Emploi Constantine",
    "Emploi Hassi Messaoud",
    "Créateur de CV Algérie",
    "Modèle de CV gratuit Algérie",
    "Exemple de CV professionnel",
    "Stage PFE Algérie",
    "Recrutement Sonatrach Yassir Cevital",
    "CV ATS Algérie",
  ],
  authors: [{ name: 'EmploiPro Algérie', url: 'https://resumepro.app' }],
  creator: 'EmploiPro DZ',
  publisher: 'EmploiPro DZ',
  metadataBase: new URL('https://resumepro.app'),
  alternates: {
    canonical: 'https://resumepro.app',
    languages: {
      'fr-DZ': 'https://resumepro.app',
      'en-US': 'https://resumepro.app',
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'fr_DZ',
    url: 'https://resumepro.app',
    title: "EmploiPro Algérie — Offres d'Emploi & Créateur de CV n°1 en Algérie",
    description:
      "Trouvez les meilleures offres d'emploi en Algérie dans les 58 Wilayas et créez un CV professionnel conforme aux normes des recruteurs et filtres ATS.",
    siteName: 'EmploiPro Algérie',
    images: [
      {
        url: '/logo.png',
        width: 800,
        height: 600,
        alt: 'EmploiPro Algérie — Portail Emploi & CV',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "EmploiPro Algérie — Offres d'Emploi & Créateur de CV en Algérie",
    description:
      "Trouvez un emploi dans les 58 Wilayas en Algérie et concevez un CV percutant en quelques clics.",
    creator: '@emploipro_dz',
    images: ['/logo.png'],
  },
  icons: {
    icon: [
      {
        url: '/logo.png',
      },
    ],
    apple: '/logo.png',
  },
  other: {
    'geo.region': 'DZ',
    'geo.placename': 'Alger, Algérie',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#10b981',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`light ${inter.variable}`}>
      <body className="bg-background font-sans antialiased text-foreground selection:bg-emerald-500 selection:text-white">
        <AuthProvider>
          {children}
        </AuthProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
