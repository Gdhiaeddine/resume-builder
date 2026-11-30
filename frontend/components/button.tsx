'use client'

import { cn } from '@/lib/utils'
import { cva, type VariantProps } from 'class-variance-authority'
import {
  forwardRef,
  useState,
  type ButtonHTMLAttributes,
  type MouseEvent,
} from 'react'

const buttonVariants = cva(
  'relative inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-xl font-semibold transition-all duration-200 ease-out outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-200',
  {
    variants: {
      variant: {
        primary:
          'bg-primary text-primary-foreground shadow-[0_8px_24px_-6px_rgba(37,99,235,0.5)] hover:shadow-[0_12px_32px_-4px_rgba(37,99,235,0.6)] hover:-translate-y-0.5 active:translate-y-0',
        secondary:
          'border border-border bg-background text-foreground shadow-sm hover:bg-secondary hover:border-slate-300 hover:-translate-y-0.5 active:translate-y-0',
        ghost: 'text-foreground hover:bg-secondary',
      },
      size: {
        sm: 'h-9 px-4 text-sm',
        md: 'h-11 px-5 text-sm',
        lg: 'h-14 px-7 text-base',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
)

interface Ripple {
  key: number
  x: number
  y: number
  size: number
}

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, children, onClick, ...props }, ref) => {
    const [ripples, setRipples] = useState<Ripple[]>([])

    const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
      const target = event.currentTarget
      const rect = target.getBoundingClientRect()
      const size = Math.max(rect.width, rect.height)
      const key = Date.now()
      setRipples((prev) => [
        ...prev,
        {
          key,
          x: event.clientX - rect.left - size / 2,
          y: event.clientY - rect.top - size / 2,
          size,
        },
      ])
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.key !== key))
      }, 600)
      onClick?.(event)
    }

    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        onClick={handleClick}
        {...props}
      >
        {ripples.map((ripple) => (
          <span
            key={ripple.key}
            aria-hidden="true"
            className="pointer-events-none absolute animate-[ripple_0.6s_ease-out] rounded-full bg-current opacity-25"
            style={{
              left: ripple.x,
              top: ripple.y,
              width: ripple.size,
              height: ripple.size,
            }}
          />
        ))}
        <span className="relative z-10 inline-flex items-center gap-2">
          {children}
        </span>
      </button>
    )
  },
)

Button.displayName = 'Button'

export { buttonVariants }
