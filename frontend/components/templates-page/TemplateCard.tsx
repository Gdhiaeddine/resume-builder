'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Star, Download, Eye, Heart, Shield, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Template, formatDownloads, templateColors } from './data'
import Link from 'next/link'
import { RenderLiveTemplate } from './LivePreview'

interface TemplateCardProps {
  template: Template
  index: number
  onPreview: (template: Template) => void
}

export function TemplateCard({ template, index, onPreview }: TemplateCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isFavorite, setIsFavorite] = useState(false)
  const colors = templateColors[template.id] || template.colors

  const containerRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.3)

  useEffect(() => {
    if (!containerRef.current) return
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const width = entry.contentRect.width
        setScale(width / 794)
      }
    })
    resizeObserver.observe(containerRef.current)
    return () => resizeObserver.disconnect()
  }, [])

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative rounded-3xl border border-border bg-card transition-all duration-300 hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.12)] hover:-translate-y-1"
    >
      {/* Preview area */}
      <div className="relative aspect-[3/4] overflow-hidden rounded-t-3xl bg-secondary/50 p-6">
        {/* Template preview placeholder */}
        <div
          ref={containerRef}
          className="absolute inset-4 rounded-xl bg-white shadow-lg overflow-hidden transition-transform duration-500 ease-out"
          style={{ transform: isHovered ? 'scale(1.03)' : 'scale(1)' }}
        >
          <div 
            style={{
              width: '794px',
              height: '1123px',
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
            }}
            className="origin-top-left shrink-0 pointer-events-none select-none"
          >
            <RenderLiveTemplate templateId={template.id} />
          </div>
        </div>

        {/* Hover overlay */}
        <motion.div
          initial={false}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end justify-center pb-6 gap-3"
        >
          <button
            onClick={() => onPreview(template)}
            className="flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-foreground shadow-lg hover:bg-slate-50 transition-colors"
          >
            <Eye className="size-4" />
            Preview
          </button>
          <Link
            href={`/create?template=${template.id}`}
            className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg hover:bg-primary/90 transition-colors"
          >
            Use Template
            <ArrowRight className="size-4" />
          </Link>
        </motion.div>

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {template.popular && (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-700">
              <Star className="size-3" />
              Popular
            </span>
          )}
          {template.atsFriendly && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700">
              <Shield className="size-3" />
              ATS {template.atsScore}%
            </span>
          )}
        </div>

        {/* Favorite button */}
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className={cn(
            'absolute top-4 right-4 size-10 rounded-full flex items-center justify-center transition-all duration-200',
            isFavorite
              ? 'bg-red-100 text-red-500'
              : 'bg-white/80 backdrop-blur-sm text-muted-foreground hover:bg-white hover:text-foreground'
          )}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart className={cn('size-4', isFavorite && 'fill-current')} />
        </button>
      </div>

      {/* Info */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-lg font-semibold text-foreground">{template.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{template.description}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Star className="size-3.5 fill-amber-400 text-amber-400" />
            <span className="font-medium">{template.rating}.0</span>
          </div>
          <div className="flex items-center gap-1">
            <Download className="size-3.5" />
            <span>{formatDownloads(template.downloads)} downloads</span>
          </div>
        </div>

        {/* Colors */}
        <div className="mt-4 flex items-center gap-1.5">
          {colors.map((color, i) => (
            <div
              key={i}
              className="size-5 rounded-full border-2 border-white shadow-sm"
              style={{ backgroundColor: color }}
            />
          ))}
          <span className="ml-1 text-xs text-muted-foreground">Customizable</span>
        </div>
      </div>
    </motion.article>
  )
}
