'use client'

import { useRef, useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { categories } from './data'

interface CategoryTabsProps {
  selected: string
  onSelect: (category: string) => void
}

export function CategoryTabs({ selected, onSelect }: CategoryTabsProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const checkScroll = () => {
    const el = scrollRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 10)
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10)
  }

  useEffect(() => {
    checkScroll()
    const el = scrollRef.current
    if (!el) return
    el.addEventListener('scroll', checkScroll, { passive: true })
    return () => el.removeEventListener('scroll', checkScroll)
  }, [])

  const scroll = (direction: 'left' | 'right') => {
    const el = scrollRef.current
    if (!el) return
    const amount = direction === 'left' ? -200 : 200
    el.scrollBy({ left: amount, behavior: 'smooth' })
  }

  const allCategories = ['All', ...categories]

  return (
    <div className="relative">
      {canScrollLeft && (
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 size-10 flex items-center justify-center rounded-full bg-background/80 backdrop-blur-sm border border-border shadow-lg hover:bg-secondary transition-all"
          aria-label="Scroll left"
        >
          <ChevronLeft className="size-5 text-foreground" />
        </button>
      )}

      <div
        ref={scrollRef}
        className="flex gap-2 overflow-x-auto scrollbar-none py-1"
        role="tablist"
        aria-label="Article categories"
      >
        {allCategories.map((category) => (
          <button
            key={category}
            onClick={() => onSelect(category)}
            role="tab"
            aria-selected={selected === category}
            className={cn(
              'shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 whitespace-nowrap',
              selected === category
                ? 'bg-primary text-primary-foreground shadow-[0_2px_8px_-2px_rgba(37,99,235,0.5)]'
                : 'bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground'
            )}
          >
            {category}
          </button>
        ))}
      </div>

      {canScrollRight && (
        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 size-10 flex items-center justify-center rounded-full bg-background/80 backdrop-blur-sm border border-border shadow-lg hover:bg-secondary transition-all"
          aria-label="Scroll right"
        >
          <ChevronRight className="size-5 text-foreground" />
        </button>
      )}
    </div>
  )
}
