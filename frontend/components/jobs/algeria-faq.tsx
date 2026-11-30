'use client'

import { Badge } from '@/components/badge'
import { Container } from '@/components/container'
import { Reveal } from '@/components/reveal'
import { ALGERIA_FAQS } from '@/lib/algeria-data'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, HelpCircle } from 'lucide-react'
import { useState } from 'react'

export function AlgeriaFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleIndex = (i: number) => {
    setOpenIndex(openIndex === i ? null : i)
  }

  return (
    <section className="relative py-20 lg:py-28" aria-labelledby="faq-title">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <Badge>
              <HelpCircle className="size-3 text-primary" />
              Foire Aux Questions
            </Badge>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              id="faq-title"
              className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
            >
              Questions fréquentes sur l’emploi et le CV en Algérie
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-2 text-pretty text-base text-muted-foreground sm:text-lg">
              Tout ce que vous devez savoir pour réussir votre recherche d’emploi et votre candidature.
            </p>
          </Reveal>
        </div>

        <div className="mx-auto mt-12 max-w-3xl space-y-4">
          {ALGERIA_FAQS.map((faq, i) => {
            const isOpen = openIndex === i
            return (
              <Reveal key={faq.question} delay={i * 0.05}>
                <div className="overflow-hidden rounded-2xl border border-border bg-card transition-all hover:border-primary/30">
                  <button
                    type="button"
                    onClick={() => toggleIndex(i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between p-5 text-left text-base font-bold text-foreground sm:p-6"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`size-5 shrink-0 text-muted-foreground transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-primary' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                      >
                        <div className="border-t border-border/50 px-5 pb-5 pt-3 text-sm leading-relaxed text-muted-foreground sm:px-6 sm:pb-6">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
