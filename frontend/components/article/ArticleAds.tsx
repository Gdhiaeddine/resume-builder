'use client'

interface ArticleAdsProps {
  position: 'top' | 'middle' | 'bottom' | 'below-related'
}

export function ArticleAds({ position }: ArticleAdsProps) {
  const heights: Record<string, string> = {
    top: 'h-32',
    middle: 'h-28',
    bottom: 'h-24',
    'below-related': 'h-20',
  }

  return (
    <div className="my-8">
      <div
        className={`rounded-2xl border border-dashed border-border bg-secondary/30 ${heights[position]} flex items-center justify-center`}
      >
        <p className="text-sm text-muted-foreground/60">Advertisement</p>
      </div>
    </div>
  )
}
