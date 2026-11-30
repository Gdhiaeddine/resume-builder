'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Save,
  Undo2,
  Redo2,
  Share2,
  Download,
  User,
  Palette,
  Loader2,
  Check,
  ChevronDown,
  FileText,
} from 'lucide-react'
import { useResume } from '@/lib/resume-context'
import { cn } from '@/lib/utils'

interface TopNavbarProps {
  onOpenCustomization: () => void
}

export function TopNavbar({ onOpenCustomization }: TopNavbarProps) {
  const { 
    resumeData, 
    updateTitle, 
    saveStatus, 
    undo,
    redo,
    canUndo,
    canRedo 
  } = useResume()
  const [isEditingTitle, setIsEditingTitle] = useState(false)
  const [showShareToast, setShowShareToast] = useState(false)

  const [isDownloading, setIsDownloading] = useState(false)

  const handleDownloadPDF = async () => {
    if (typeof window === 'undefined') return
    
    const element = document.querySelector('.preview-sheet-print')
    if (!element) return

    setIsDownloading(true)

    const opt = {
      margin:       0,
      filename:     `${resumeData.title || 'resume'}.pdf`,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true, logging: false },
      jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    }

    const loadScript = (src: string) => {
      return new Promise<void>((resolve, reject) => {
        if ((window as any).html2pdf) {
          resolve()
          return
        }
        const script = document.createElement('script')
        script.src = src
        script.onload = () => resolve()
        script.onerror = () => reject()
        document.body.appendChild(script)
      })
    }

    try {
      await loadScript('https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js')
      const html2pdfLib = (window as any).html2pdf
      
      const originalStyle = element.getAttribute('style') || ''
      element.setAttribute('style', 'width: 210mm; height: 297mm; transform: none; box-shadow: none;')
      
      await html2pdfLib().set(opt).from(element).save()
      
      element.setAttribute('style', originalStyle)
    } catch (err) {
      console.error('Failed to load html2pdf or generate PDF:', err)
      window.print()
    } finally {
      setIsDownloading(false)
    }
  }

  const handleShare = () => {
    const url = typeof window !== 'undefined' ? window.location.href : 'https://resumepro.app'
    navigator.clipboard.writeText(url)
    setShowShareToast(true)
    setTimeout(() => setShowShareToast(false), 2500)
  }

  return (
    <header className="h-16 border-b border-border bg-background/80 backdrop-blur-xl flex items-center justify-between px-6 no-print">
      <div className="flex items-center gap-6">
        <a
          href="/"
          className="flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          aria-label="ResumePro home"
        >
          <img src="/logo.png" alt="ResumePro" className="h-8 w-auto object-contain rounded-lg" />
          <span className="text-lg font-bold tracking-tight text-foreground">
            ResumePro
          </span>
        </a>

        <div className="h-6 w-px bg-border" />

        {isEditingTitle ? (
          <input
            type="text"
            value={resumeData.title}
            onChange={(e) => updateTitle(e.target.value)}
            onBlur={() => setIsEditingTitle(false)}
            onKeyDown={(e) => e.key === 'Enter' && setIsEditingTitle(false)}
            autoFocus
            className="text-sm font-semibold text-foreground border-b-2 border-primary outline-none bg-transparent pb-0.5"
          />
        ) : (
          <button
            onClick={() => setIsEditingTitle(true)}
            className="flex items-center gap-1.5 text-sm font-semibold text-foreground hover:text-primary transition-colors"
          >
            {resumeData.title}
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
          </button>
        )}

        <div className="flex items-center gap-1.5 text-xs">
          {saveStatus === 'saving' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-1 text-amber-600"
            >
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              <span>Saving...</span>
            </motion.div>
          )}
          {saveStatus === 'saved' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-1 text-success"
            >
              <Check className="h-3.5 w-3.5" />
              <span>Auto-saved</span>
            </motion.div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1 rounded-xl bg-secondary p-1">
          <button 
            onClick={undo}
            disabled={!canUndo}
            className="rounded-lg p-2 text-muted-foreground hover:text-foreground hover:bg-background transition-all disabled:opacity-30 disabled:pointer-events-none"
            title="Undo"
          >
            <Undo2 className="h-4 w-4" />
          </button>
          <button 
            onClick={redo}
            disabled={!canRedo}
            className="rounded-lg p-2 text-muted-foreground hover:text-foreground hover:bg-background transition-all disabled:opacity-30 disabled:pointer-events-none"
            title="Redo"
          >
            <Redo2 className="h-4 w-4" />
          </button>
        </div>

        <button
          onClick={onOpenCustomization}
          className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground transition-all"
        >
          <Palette className="h-4 w-4" />
          Customize
        </button>

        <button 
          onClick={handleShare}
          className="relative flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground transition-all"
        >
          <Share2 className="h-4 w-4" />
          Share
          <AnimatePresence>
            {showShareToast && (
              <motion.span 
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] px-2.5 py-1 rounded-lg shadow-lg whitespace-nowrap z-50 font-medium"
              >
                Copied link to clipboard!
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        <button 
          onClick={handleDownloadPDF}
          disabled={isDownloading}
          className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:shadow-[0_8px_24px_-6px_rgba(37,99,235,0.5)] hover:-translate-y-0.5 active:translate-y-0 transition-all disabled:opacity-75 disabled:pointer-events-none"
        >
          {isDownloading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Downloading...
            </>
          ) : (
            <>
              <Download className="h-4 w-4" />
              Download PDF
            </>
          )}
        </button>

        <div className="ml-2 flex items-center gap-2">
          <div className="relative">
            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center cursor-pointer hover:shadow-md transition-shadow">
              <User className="h-4 w-4 text-white" />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
