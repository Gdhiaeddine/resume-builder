'use client'

import { Button } from '@/components/button'
import { Container } from '@/components/container'
import { cn } from '@/lib/utils'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, FileText, Menu, X } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

const navLinks = [
  { label: "Offres d'emploi", href: '#featured-jobs-section' },
  { label: 'Créateur de CV', href: '/create' },
  { label: 'Modèles de CV', href: '/templates' },
  { label: 'Recruteurs', href: '/admin' },
]

const resourceLinks = [
  { label: 'Blog & Conseils', href: '/blog', description: 'Guides & conseils carrière en Algérie' },
  { label: 'Exemples de CV', href: '/examples', description: '60+ exemples professionnels' },
  { label: 'Lettres de Motivation', href: '/cover-letter-examples', description: '50+ modèles conformes' },
]

function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      aria-label="EmploiPro Algérie"
    >
      <img src="/logo.png" alt="EmploiPro DZ" className="h-8 w-auto object-contain rounded-lg" />
      <div className="flex items-center gap-1.5">
        <span className="text-lg font-bold tracking-tight text-foreground">
          EmploiPro
        </span>
        <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-extrabold text-emerald-600">
          DZ
        </span>
      </div>
    </Link>
  )
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [resourcesOpen, setResourcesOpen] = useState(false)
  const closeTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const openResources = () => {
    window.clearTimeout(closeTimer.current)
    setResourcesOpen(true)
  }
  const scheduleCloseResources = () => {
    closeTimer.current = window.setTimeout(() => setResourcesOpen(false), 140)
  }

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-border/80 bg-background/70 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <Container>
        <nav className="flex h-20 items-center justify-between" aria-label="Primary">
          <Logo />

          {/* Desktop nav */}
          <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <li key={link.label}>
                {link.href.startsWith('/') ? (
                  <Link
                    href={link.href}
                    className="rounded-lg px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a
                    href={link.href}
                    className="rounded-lg px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {link.label}
                  </a>
                )}
              </li>
            ))}
            <li
              className="relative"
              onMouseEnter={openResources}
              onMouseLeave={scheduleCloseResources}
            >
              <button
                type="button"
                className="flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-expanded={resourcesOpen}
                aria-haspopup="true"
                onClick={() => setResourcesOpen((v) => !v)}
              >
                Resources
                <ChevronDown
                  className={cn(
                    'size-4 transition-transform duration-200',
                    resourcesOpen && 'rotate-180',
                  )}
                />
              </button>
              <AnimatePresence>
                {resourcesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.16, ease: 'easeOut' }}
                    className="absolute left-1/2 top-full w-64 -translate-x-1/2 pt-3"
                  >
                    <div className="overflow-hidden rounded-2xl border border-border bg-background p-1.5 shadow-[0_20px_50px_-12px_rgba(15,23,42,0.2)]">
                      {resourceLinks.map((r) => (
                        r.href.startsWith('/') ? (
                          <Link
                            key={r.label}
                            href={r.href}
                            className="flex flex-col rounded-xl px-3 py-2.5 transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:bg-secondary"
                          >
                            <span className="text-sm font-semibold text-foreground">
                              {r.label}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {r.description}
                            </span>
                          </Link>
                        ) : (
                          <a
                            key={r.label}
                            href={r.href}
                            className="flex flex-col rounded-xl px-3 py-2.5 transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:bg-secondary"
                          >
                            <span className="text-sm font-semibold text-foreground">
                              {r.label}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {r.description}
                            </span>
                          </a>
                        )
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          </ul>

          {/* Desktop actions */}
          <div className="hidden items-center gap-2 lg:flex">
            <Link href="/login">
              <Button variant="ghost" size="md" aria-label="Se connecter à votre compte">
                Connexion
              </Button>
            </Link>
            <Link href="/create">
              <Button variant="primary" size="md">
                Créer mon CV
              </Button>
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-xl border border-border bg-background text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </nav>
      </Container>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="overflow-hidden border-b border-border bg-background/95 backdrop-blur-xl lg:hidden"
          >
            <Container className="py-4">
              <ul className="flex flex-col gap-1">
                {[...navLinks, ...resourceLinks].map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith('/') ? (
                      <Link
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className="block rounded-xl px-3 py-3 text-base font-medium text-foreground transition-colors hover:bg-secondary"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className="block rounded-xl px-3 py-3 text-base font-medium text-foreground transition-colors hover:bg-secondary"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-col gap-2.5">
                <Link href="/login" className="w-full">
                  <Button variant="secondary" size="lg" className="w-full">
                    Connexion
                  </Button>
                </Link>
                <Link href="/create" className="w-full">
                  <Button variant="primary" size="lg" className="w-full">
                    Créer mon CV Gratuit
                  </Button>
                </Link>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
