import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  className?: string
}

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-border bg-secondary/80 py-1.5 pl-2 pr-3.5 text-sm font-medium text-secondary-foreground shadow-sm backdrop-blur-sm',
        className,
      )}
    >
      {children}
    </span>
  )
}
