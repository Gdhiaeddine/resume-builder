'use client'

import { Lightbulb, AlertTriangle, Info, CheckCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface CalloutProps {
  type: 'tip' | 'warning' | 'info' | 'success'
  title?: string
  children: React.ReactNode
}

const calloutStyles = {
  tip: {
    icon: Lightbulb,
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    iconColor: 'text-blue-600',
    titleColor: 'text-blue-800',
  },
  warning: {
    icon: AlertTriangle,
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    iconColor: 'text-amber-600',
    titleColor: 'text-amber-800',
  },
  info: {
    icon: Info,
    bg: 'bg-slate-50',
    border: 'border-slate-200',
    iconColor: 'text-slate-600',
    titleColor: 'text-slate-800',
  },
  success: {
    icon: CheckCircle,
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    iconColor: 'text-emerald-600',
    titleColor: 'text-emerald-800',
  },
}

export function Callout({ type, title, children }: CalloutProps) {
  const styles = calloutStyles[type]
  const Icon = styles.icon

  return (
    <div
      className={cn(
        'rounded-2xl border p-5 my-8',
        styles.bg,
        styles.border
      )}
    >
      <div className="flex items-start gap-3">
        <div className={cn('mt-0.5', styles.iconColor)}>
          <Icon className="size-5" />
        </div>
        <div className="flex-1">
          {title && (
            <h4 className={cn('font-semibold mb-2', styles.titleColor)}>
              {title}
            </h4>
          )}
          <div className="text-sm text-foreground leading-relaxed">{children}</div>
        </div>
      </div>
    </div>
  )
}
