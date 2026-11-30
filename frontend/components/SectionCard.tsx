'use client'

import { ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, GripVertical } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SectionCardProps {
  title: string
  icon: ReactNode
  children: ReactNode
  isExpanded?: boolean
  onToggle?: () => void
  actions?: ReactNode
  dragHandleProps?: Record<string, unknown>
  className?: string
}

export function SectionCard({
  title,
  icon,
  children,
  isExpanded = true,
  onToggle,
  actions,
  dragHandleProps,
  className,
}: SectionCardProps) {
  return (
    <div className={cn('group', className)}>
      <div
        className={cn(
          'flex items-center gap-3 rounded-2xl border border-slate-200 bg-white',
          'transition-all duration-200',
          isExpanded && 'shadow-sm',
          !isExpanded && 'hover:border-slate-300'
        )}
      >
        {dragHandleProps && (
          <div
            {...dragHandleProps}
            className="ml-2 cursor-grab text-slate-300 hover:text-slate-500 active:cursor-grabbing"
          >
            <GripVertical className="h-4 w-4" />
          </div>
        )}
        <button
          onClick={onToggle}
          className="flex flex-1 items-center gap-3 px-4 py-3 text-left"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
            {icon}
          </div>
          <span className="text-sm font-semibold text-slate-900">{title}</span>
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="ml-auto text-slate-400"
          >
            <ChevronDown className="h-4 w-4" />
          </motion.div>
        </button>
        {actions && <div className="pr-3">{actions}</div>}
      </div>
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="border-x border-b border-slate-200 rounded-b-2xl bg-white p-4">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
