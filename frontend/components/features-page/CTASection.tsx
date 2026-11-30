'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/container'
import { Button } from '@/components/button'
import { ArrowRight, FileText } from 'lucide-react'
import Link from 'next/link'

export function CTASection() {
  return (
    <section className="py-20 lg:py-28">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary via-blue-600 to-primary px-8 py-16 text-center sm:px-16"
        >
          {/* Background decorations */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute -top-24 -right-24 size-96 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-24 -left-24 size-96 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[600px] rounded-full bg-white/5 blur-3xl" />
          </div>

          <div className="mx-auto max-w-2xl">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-sm">
              <FileText className="size-4" />
              Free to get started
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Ready to Build Your Resume?
            </h2>

            <p className="mt-6 text-lg text-white/80 max-w-xl mx-auto">
              Start creating a professional resume in minutes. Choose a template,
              fill in your details, and download your PDF.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/create">
                <Button
                  variant="secondary"
                  size="lg"
                  className="bg-white text-primary hover:bg-white/90 border-0 shadow-xl"
                >
                  Create Resume Free
                  <ArrowRight className="size-4" />
                </Button>
              </Link>
              <Link href="/templates">
                <Button
                  variant="ghost"
                  size="lg"
                  className="text-white hover:bg-white/10"
                >
                  View Templates
                </Button>
              </Link>
            </div>

            <p className="mt-8 text-sm text-white/60">
              No credit card required · Free forever
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
