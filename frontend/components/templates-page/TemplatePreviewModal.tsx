'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Download, ArrowRight, Shield, Star, Briefcase } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Template, templateColors } from './data'
import Link from 'next/link'
import { RenderLiveTemplate } from './LivePreview'

interface TemplatePreviewModalProps {
  template: Template | null
  isOpen: boolean
  onClose: () => void
  onNext: () => void
  onPrevious: () => void
}

export function TemplatePreviewModal({ template, isOpen, onClose, onNext, onPrevious }: TemplatePreviewModalProps) {
  const [zoom, setZoom] = useState(100)

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!isOpen) return
    if (e.key === 'Escape') onClose()
    if (e.key === 'ArrowRight') onNext()
    if (e.key === 'ArrowLeft') onPrevious()
  }, [isOpen, onClose, onNext, onPrevious])

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  if (!template) return null

  const colors = templateColors[template.id] || template.colors

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="relative z-10 flex h-[90vh] w-full max-w-6xl mx-4 rounded-3xl bg-background shadow-2xl overflow-hidden"
          >
            {/* Sidebar */}
            <div className="w-80 shrink-0 border-r border-border p-6 flex flex-col overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-foreground">{template.name}</h2>
                <button
                  onClick={onClose}
                  className="rounded-xl p-2 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                  aria-label="Close preview"
                >
                  <X className="size-5" />
                </button>
              </div>

              <p className="text-sm text-muted-foreground mb-6">{template.description}</p>

              {/* Stats */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">ATS Score</span>
                  <span className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                    <Shield className="size-4 text-emerald-500" />
                    {template.atsScore}%
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Rating</span>
                  <span className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                    <Star className="size-4 fill-amber-400 text-amber-400" />
                    {template.rating}.0
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Downloads</span>
                  <span className="text-sm font-semibold text-foreground">{template.downloads.toLocaleString()}</span>
                </div>
              </div>

              {/* Colors */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-foreground mb-3">Color Palette</h4>
                <div className="flex gap-2">
                  {colors.map((color, i) => (
                    <div
                      key={i}
                      className="size-8 rounded-lg border-2 border-white shadow-sm cursor-pointer hover:scale-110 transition-transform"
                      style={{ backgroundColor: color }}
                      title={color}
                    />
                  ))}
                </div>
              </div>

              {/* Recommended Jobs */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-foreground mb-3">Recommended For</h4>
                <div className="flex flex-wrap gap-2">
                  {template.industry.map((ind) => (
                    <span
                      key={ind}
                      className="inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground"
                    >
                      <Briefcase className="size-3" />
                      {ind}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="mt-auto space-y-3">
                <Link href={`/create?template=${template.id}`} className="w-full">
                  <button className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-lg hover:bg-primary/90 transition-colors">
                    Use This Template
                    <ArrowRight className="size-4" />
                  </button>
                </Link>
                <button className="w-full flex items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 py-3 text-sm font-medium text-foreground hover:bg-secondary transition-colors">
                  <Download className="size-4" />
                  Download Sample
                </button>
              </div>
            </div>

            {/* Preview */}
            <div className="flex-1 flex flex-col">
              {/* Toolbar */}
              <div className="flex items-center justify-between border-b border-border px-6 py-3">
                <div className="flex items-center gap-2">
                  <button
                    onClick={onPrevious}
                    className="rounded-lg p-2 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                    aria-label="Previous template"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                  <span className="text-sm font-medium text-foreground">
                    Template {template.name}
                  </span>
                  <button
                    onClick={onNext}
                    className="rounded-lg p-2 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                    aria-label="Next template"
                  >
                    <ChevronRight className="size-5" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setZoom(Math.max(50, zoom - 10))}
                    className="rounded-lg p-2 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                    aria-label="Zoom out"
                  >
                    <ZoomOut className="size-4" />
                  </button>
                  <span className="w-12 text-center text-sm font-medium text-foreground">{zoom}%</span>
                  <button
                    onClick={() => setZoom(Math.min(150, zoom + 10))}
                    className="rounded-lg p-2 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                    aria-label="Zoom in"
                  >
                    <ZoomIn className="size-4" />
                  </button>
                </div>
              </div>

              {/* Resume preview */}
              <div className="flex-1 overflow-auto p-8 flex justify-center bg-slate-50/50">
                <div
                  className="bg-white shadow-2xl rounded-lg overflow-hidden transition-transform duration-200"
                  style={{
                    width: '210mm',
                    height: '297mm',
                    transform: `scale(${zoom / 100})`,
                    transformOrigin: 'top center',
                  }}
                >
                  <div className="h-full w-full pointer-events-none select-none">
                    <RenderLiveTemplate templateId={template.id} />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
