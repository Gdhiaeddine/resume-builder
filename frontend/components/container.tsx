import { cn } from '@/lib/utils'
import type { ElementType, ReactNode } from 'react'

interface ContainerProps {
  as?: ElementType
  className?: string
  children: ReactNode
}

export function Container({ as: Tag = 'div', className, children }: ContainerProps) {
  return (
    <Tag className={cn('mx-auto w-full max-w-[1280px] px-6 md:px-8', className)}>
      {children}
    </Tag>
  )
}
