'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Share2, Bookmark, Printer, Link2, ExternalLink, Globe, Globe2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ShareSidebarProps {
  title: string
  url: string
}

const shareLinks = [
  {
    name: 'Twitter',
    icon: ExternalLink,
    getUrl: (url: string, title: string) =>
      `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
  },
  {
    name: 'LinkedIn',
    icon: Globe,
    getUrl: (url: string) =>
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
  },
  {
    name: 'Facebook',
    icon: Globe2,
    getUrl: (url: string) =>
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  },
]

export function ShareSidebar({ title, url }: ShareSidebarProps) {
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleCopyLink = async () => {
    await navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="sticky top-24 space-y-6">
      {/* Share buttons */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-4">Share</h3>
        <div className="space-y-2">
          {shareLinks.map((link) => (
            <a
              key={link.name}
              href={link.getUrl(url, title)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
            >
              <link.icon className="size-4" />
              {link.name}
            </a>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-2">
        <button
          onClick={handleCopyLink}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
        >
          <Link2 className="size-4" />
          {copied ? 'Copied!' : 'Copy Link'}
        </button>

        <button
          onClick={() => setIsBookmarked(!isBookmarked)}
          className={cn(
            'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors',
            isBookmarked
              ? 'text-primary bg-primary/10'
              : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
          )}
        >
          <Bookmark className={cn('size-4', isBookmarked && 'fill-current')} />
          {isBookmarked ? 'Bookmarked' : 'Bookmark'}
        </button>

        <button
          onClick={handlePrint}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
        >
          <Printer className="size-4" />
          Print
        </button>
      </div>
    </div>
  )
}
