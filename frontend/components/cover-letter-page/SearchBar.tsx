'use client'

import { useState } from 'react'
import { Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  const [isFocused, setIsFocused] = useState(false)

  return (
    <div
      className={cn(
        'relative rounded-2xl border bg-background transition-all duration-200',
        isFocused
          ? 'border-primary shadow-[0_0_0_4px_rgba(37,99,235,0.1)]'
          : 'border-border hover:border-slate-300'
      )}
    >
      <Search className="absolute left-5 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
      <input
        type="text"
        placeholder="Search by profession..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className="w-full bg-transparent py-4 pl-14 pr-12 text-base text-foreground placeholder:text-muted-foreground focus:outline-none"
        aria-label="Search cover letter examples"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-4 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
          aria-label="Clear search"
        >
          <X className="size-4" />
        </button>
      )}
    </div>
  )
}
