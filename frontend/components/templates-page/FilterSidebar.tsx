'use client'

import { X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'
import { FilterState, industries, styles, experienceLevels } from './data'

interface FilterSidebarProps {
  filters: FilterState
  onFilterChange: (filters: FilterState) => void
  isOpen: boolean
  onClose: () => void
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  options: readonly string[]
}) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-foreground">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
      >
        <option value="">All</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  )
}

function FilterRadio({
  label,
  value,
  onChange,
  options,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  options: { value: string; label: string }[]
}) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-foreground">{label}</label>
      <div className="space-y-2">
        {options.map((option) => (
          <label
            key={option.value}
            className={cn(
              'flex items-center gap-3 rounded-xl border px-3 py-2.5 text-sm transition-all duration-200 cursor-pointer',
              value === option.value
                ? 'border-primary bg-primary/5 text-foreground'
                : 'border-border text-muted-foreground hover:border-slate-300 hover:bg-secondary'
            )}
          >
            <input
              type="radio"
              name={label}
              value={option.value}
              checked={value === option.value}
              onChange={(e) => onChange(e.target.value)}
              className="sr-only"
            />
            <div
              className={cn(
                'size-4 rounded-full border-2 transition-all duration-200',
                value === option.value ? 'border-primary bg-primary' : 'border-slate-300'
              )}
            >
              {value === option.value && (
                <div className="size-full flex items-center justify-center">
                  <div className="size-1.5 rounded-full bg-white" />
                </div>
              )}
            </div>
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </div>
  )
}

export function FilterSidebar({ filters, onFilterChange, isOpen, onClose }: FilterSidebarProps) {
  const content = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Filters</h3>
        <button
          onClick={() => {
            onFilterChange({
              search: filters.search,
              category: '',
              industry: '',
              style: '',
              experienceLevel: '',
              atsRating: '',
              hasPhoto: '',
            })
          }}
          className="text-sm text-primary hover:underline"
        >
          Clear all
        </button>
      </div>

      <FilterSelect
        label="Industry"
        value={filters.industry}
        onChange={(value) => onFilterChange({ ...filters, industry: value })}
        options={industries}
      />

      <FilterSelect
        label="Style"
        value={filters.style}
        onChange={(value) => onFilterChange({ ...filters, style: value })}
        options={styles}
      />

      <FilterSelect
        label="Experience Level"
        value={filters.experienceLevel}
        onChange={(value) => onFilterChange({ ...filters, experienceLevel: value })}
        options={experienceLevels}
      />

      <FilterRadio
        label="ATS Rating"
        value={filters.atsRating}
        onChange={(value) => onFilterChange({ ...filters, atsRating: value })}
        options={[
          { value: '95', label: '95% or higher' },
          { value: '90', label: '90% or higher' },
          { value: '80', label: '80% or higher' },
        ]}
      />

      <FilterRadio
        label="Photo"
        value={filters.hasPhoto}
        onChange={(value) => onFilterChange({ ...filters, hasPhoto: value })}
        options={[
          { value: 'yes', label: 'With photo' },
          { value: 'no', label: 'Without photo' },
        ]}
      />
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-64 shrink-0" aria-label="Template filters">
        {content}
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm lg:hidden"
              onClick={onClose}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed inset-y-0 left-0 z-50 w-full max-w-sm bg-background p-6 shadow-2xl lg:hidden overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-foreground">Filters</h3>
                <button
                  onClick={onClose}
                  className="rounded-xl p-2 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                  aria-label="Close filters"
                >
                  <X className="size-5" />
                </button>
              </div>
              {content}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
