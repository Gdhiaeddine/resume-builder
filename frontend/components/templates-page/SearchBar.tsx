'use client'

import { useState } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { FilterState } from './data'

interface SearchBarProps {
  filters: FilterState
  onFilterChange: (filters: FilterState) => void
  onOpenFilters: () => void
}

export function SearchBar({ filters, onFilterChange, onOpenFilters }: SearchBarProps) {
  const [isFocused, setIsFocused] = useState(false)

  return (
    <div className="flex items-center gap-3">
      <div
        className={cn(
          'relative flex-1 rounded-2xl border bg-background transition-all duration-200',
          isFocused
            ? 'border-primary shadow-[0_0_0_4px_rgba(37,99,235,0.1)]'
            : 'border-border hover:border-slate-300'
        )}
      >
        <Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search templates..."
          value={filters.search}
          onChange={(e) => onFilterChange({ ...filters, search: e.target.value })}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="w-full bg-transparent py-3.5 pl-12 pr-12 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          aria-label="Search templates"
        />
        {filters.search && (
          <button
            onClick={() => onFilterChange({ ...filters, search: '' })}
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-lg p-1 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
            aria-label="Clear search"
          >
            <X className="size-4" />
          </button>
        )}
      </div>

      <button
        onClick={onOpenFilters}
        className="flex items-center gap-2 rounded-2xl border border-border bg-background px-4 py-3.5 text-sm font-medium text-foreground transition-all duration-200 hover:border-slate-300 hover:bg-secondary lg:hidden"
        aria-label="Open filters"
      >
        <SlidersHorizontal className="size-4" />
        Filters
      </button>
    </div>
  )
}
