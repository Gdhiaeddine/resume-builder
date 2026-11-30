'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/container'
import { Monitor, Tablet, Smartphone } from 'lucide-react'

export function ProductShowcase() {
  return (
    <section className="py-20 lg:py-28 bg-secondary/50">
      <Container>
        <div className="mx-auto max-w-2xl text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Beautiful on Every Device
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-lg text-muted-foreground"
          >
            Create and edit your resume from anywhere
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mx-auto max-w-5xl"
        >
          {/* Desktop preview */}
          <div className="relative rounded-3xl border border-border bg-card p-2 shadow-2xl">
            <div className="rounded-2xl bg-secondary/50 p-6">
              {/* Browser chrome */}
              <div className="flex items-center gap-2 mb-4">
                <div className="size-3 rounded-full bg-red-400" />
                <div className="size-3 rounded-full bg-amber-400" />
                <div className="size-3 rounded-full bg-green-400" />
                <div className="ml-4 h-2 flex-1 rounded-full bg-border" />
              </div>

              {/* Builder interface */}
              <div className="grid grid-cols-12 gap-4">
                {/* Sidebar */}
                <div className="col-span-3 space-y-3">
                  <div className="h-8 rounded-lg bg-primary/10" />
                  <div className="h-8 rounded-lg bg-border/50" />
                  <div className="h-8 rounded-lg bg-border/50" />
                  <div className="h-8 rounded-lg bg-border/50" />
                  <div className="h-8 rounded-lg bg-border/50" />
                </div>

                {/* Editor */}
                <div className="col-span-5 rounded-xl bg-white p-4 shadow-sm">
                  <div className="space-y-3">
                    <div className="h-4 w-1/3 rounded bg-slate-800" />
                    <div className="h-3 w-1/4 rounded bg-slate-300" />
                    <div className="h-px w-full bg-slate-200" />
                    <div className="space-y-2">
                      <div className="h-2.5 w-full rounded bg-slate-100" />
                      <div className="h-2.5 w-5/6 rounded bg-slate-100" />
                      <div className="h-2.5 w-4/5 rounded bg-slate-100" />
                    </div>
                    <div className="h-px w-full bg-slate-200" />
                    <div className="space-y-2">
                      <div className="h-2.5 w-1/3 rounded bg-slate-100" />
                      <div className="h-2.5 w-full rounded bg-slate-100" />
                      <div className="h-2.5 w-3/4 rounded bg-slate-100" />
                    </div>
                  </div>
                </div>

                {/* Preview */}
                <div className="col-span-4 rounded-xl bg-white p-4 shadow-sm border border-slate-100">
                  <div className="space-y-3">
                    <div className="h-5 w-2/3 rounded bg-slate-800" />
                    <div className="h-2.5 w-1/3 rounded bg-slate-300" />
                    <div className="h-px w-full bg-slate-200" />
                    <div className="space-y-1.5">
                      <div className="h-2 w-full rounded bg-slate-100" />
                      <div className="h-2 w-5/6 rounded bg-slate-100" />
                    </div>
                    <div className="h-px w-full bg-slate-200" />
                    <div className="space-y-1.5">
                      <div className="h-2 w-1/4 rounded bg-slate-100" />
                      <div className="h-2 w-full rounded bg-slate-100" />
                      <div className="h-2 w-3/4 rounded bg-slate-100" />
                    </div>
                    <div className="h-px w-full bg-slate-200" />
                    <div className="flex gap-1.5">
                      {['React', 'TS', 'Node'].map((s) => (
                        <div key={s} className="h-5 px-2 rounded-full bg-primary/10 flex items-center">
                          <span className="text-[8px] text-primary">{s}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating device previews */}
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex items-end gap-4">
            {/* Tablet */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="hidden md:block rounded-2xl border border-border bg-card p-2 shadow-xl"
            >
              <div className="w-48 h-32 rounded-xl bg-secondary/50 p-3">
                <div className="space-y-2">
                  <div className="h-3 w-1/2 rounded bg-slate-800" />
                  <div className="h-2 w-1/3 rounded bg-slate-300" />
                  <div className="h-px w-full bg-slate-200" />
                  <div className="space-y-1">
                    <div className="h-1.5 w-full rounded bg-slate-100" />
                    <div className="h-1.5 w-4/5 rounded bg-slate-100" />
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center gap-2 py-2">
                <Tablet className="size-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Tablet</span>
              </div>
            </motion.div>

            {/* Mobile */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="rounded-2xl border border-border bg-card p-2 shadow-xl"
            >
              <div className="w-24 h-40 rounded-xl bg-secondary/50 p-2">
                <div className="space-y-1.5">
                  <div className="h-2 w-1/2 rounded bg-slate-800" />
                  <div className="h-1.5 w-1/3 rounded bg-slate-300" />
                  <div className="h-px w-full bg-slate-200" />
                  <div className="space-y-1">
                    <div className="h-1 w-full rounded bg-slate-100" />
                    <div className="h-1 w-4/5 rounded bg-slate-100" />
                    <div className="h-1 w-3/4 rounded bg-slate-100" />
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center gap-2 py-2">
                <Smartphone className="size-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Mobile</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
