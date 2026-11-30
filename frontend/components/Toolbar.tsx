'use client'

import { motion } from 'framer-motion'
import { ZoomIn, ZoomOut, Maximize2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useResume } from '@/lib/resume-context'

interface ToolbarProps {
  zoom: number
  onZoomChange: (zoom: number) => void
}

export function Toolbar({ zoom, onZoomChange }: ToolbarProps) {
  const { resumeData } = useResume()

  const zoomLevels = [60, 80, 100]

  return (
    <div className="flex items-center justify-between px-4 py-2 border-b border-slate-200 bg-white/60 backdrop-blur-sm">
      <div className="flex items-center gap-2">
        <span className="text-xs font-semibold text-slate-500">Template:</span>
        <span className="text-xs font-bold text-blue-600 capitalize">{resumeData.template}</span>
      </div>

      <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1">
        {zoomLevels.map((level) => (
          <button
            key={level}
            onClick={() => onZoomChange(level)}
            className={cn(
              'rounded-lg px-3 py-1.5 text-xs font-semibold transition-all',
              zoom === level
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            )}
          >
            {level}%
          </button>
        ))}
      </div>
    </div>
  )
}

