'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  const getVisiblePages = () => {
    if (totalPages <= 5) return pages

    if (currentPage <= 3) {
      return [...pages.slice(0, 5), '...', totalPages]
    }

    if (currentPage >= totalPages - 2) {
      return [1, '...', ...pages.slice(-5)]
    }

    return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages]
  }

  const visiblePages = getVisiblePages()

  return (
    <nav className="flex items-center justify-center gap-2" aria-label="Pagination">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={cn(
          'flex size-10 items-center justify-center rounded-xl border transition-all',
          currentPage === 1
            ? 'border-border text-muted-foreground cursor-not-allowed opacity-50'
            : 'border-border text-foreground hover:bg-secondary hover:border-slate-300'
        )}
        aria-label="Previous page"
      >
        <ChevronLeft className="size-4" />
      </button>

      {visiblePages.map((page, index) => {
        if (page === '...') {
          return (
            <span key={`ellipsis-${index}`} className="px-2 text-muted-foreground">
              ...
            </span>
          )
        }

        const pageNum = page as number
        return (
          <button
            key={pageNum}
            onClick={() => onPageChange(pageNum)}
            className={cn(
              'flex size-10 items-center justify-center rounded-xl border text-sm font-medium transition-all',
              currentPage === pageNum
                ? 'border-primary bg-primary text-primary-foreground shadow-[0_2px_8px_-2px_rgba(37,99,235,0.5)]'
                : 'border-border text-foreground hover:bg-secondary hover:border-slate-300'
            )}
            aria-label={`Page ${pageNum}`}
            aria-current={currentPage === pageNum ? 'page' : undefined}
          >
            {pageNum}
          </button>
        )
      })}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={cn(
          'flex size-10 items-center justify-center rounded-xl border transition-all',
          currentPage === totalPages
            ? 'border-border text-muted-foreground cursor-not-allowed opacity-50'
            : 'border-border text-foreground hover:bg-secondary hover:border-slate-300'
        )}
        aria-label="Next page"
      >
        <ChevronRight className="size-4" />
      </button>
    </nav>
  )
}
