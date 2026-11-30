'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, Check } from 'lucide-react'
import { useResume } from '@/lib/resume-context'
import { cn } from '@/lib/utils'

interface TemplateModalProps {
  isOpen: boolean
  onClose: () => void
}

function ModernPreview() {
  return (
    <div className="h-full w-full bg-white p-3 flex">
      <div className="w-1/3 border-r border-slate-100 pr-2 space-y-2">
        <div className="h-6 w-6 rounded-full bg-blue-100 mx-auto" />
        <div className="h-1 w-full rounded bg-slate-100" />
        <div className="h-1 w-3/4 rounded bg-slate-100" />
        <div className="mt-2 h-1 w-full rounded bg-blue-50" />
        <div className="h-1 w-full rounded bg-blue-50" />
        <div className="h-1 w-2/3 rounded bg-blue-50" />
      </div>
      <div className="flex-1 pl-3 space-y-2">
        <div className="h-2 w-3/4 rounded bg-slate-200" />
        <div className="h-1 w-1/2 rounded bg-blue-200" />
        <div className="mt-2 h-px w-full bg-slate-100" />
        <div className="h-1 w-full rounded bg-slate-100" />
        <div className="h-1 w-5/6 rounded bg-slate-100" />
        <div className="h-1 w-4/5 rounded bg-slate-100" />
        <div className="mt-1 h-px w-full bg-slate-100" />
        <div className="h-1 w-full rounded bg-slate-100" />
        <div className="h-1 w-3/4 rounded bg-slate-100" />
      </div>
    </div>
  )
}

function MinimalPreview() {
  return (
    <div className="h-full w-full bg-white p-4 space-y-2">
      <div className="h-3 w-1/2 rounded bg-black" />
      <div className="h-1 w-1/3 rounded bg-slate-300" />
      <div className="mt-1 flex gap-3">
        <div className="h-1 w-16 rounded bg-slate-200" />
        <div className="h-1 w-12 rounded bg-slate-200" />
        <div className="h-1 w-14 rounded bg-slate-200" />
      </div>
      <div className="mt-2 h-px w-full bg-black" />
      <div className="h-1 w-full rounded bg-slate-100" />
      <div className="h-1 w-5/6 rounded bg-slate-100" />
      <div className="mt-2 h-px w-full bg-black" />
      <div className="flex justify-between">
        <div className="h-1 w-1/3 rounded bg-slate-200" />
        <div className="h-1 w-10 rounded bg-slate-200" />
      </div>
      <div className="h-1 w-1/4 rounded bg-slate-300" />
      <div className="h-1 w-full rounded bg-slate-100" />
      <div className="h-1 w-4/5 rounded bg-slate-100" />
    </div>
  )
}

function PlaceholderPreview({ name }: { name: string }) {
  return (
    <div className="h-full w-full bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
      <span className="text-xs font-medium text-slate-400">{name}</span>
    </div>
  )
}

function ExecutiveModalPreview() {
  return (
    <div className="h-full w-full bg-white flex flex-col">
      <div className="h-8 w-full bg-[#0C1B33] px-3 py-1.5">
        <div className="h-2 w-1/2 rounded bg-white/80" />
        <div className="h-1 w-1/3 rounded mt-0.5" style={{ backgroundColor: '#DAA520' }} />
      </div>
      <div className="flex-1 flex p-2 gap-2">
        <div className="flex-1 space-y-1.5">
          <div className="h-1 w-1/3 rounded bg-[#0C1B33]" />
          <div className="h-px w-full" style={{ backgroundColor: '#DAA52040' }} />
          <div className="h-1 w-full rounded bg-slate-100" />
          <div className="h-1 w-4/5 rounded bg-slate-100" />
          <div className="h-1 w-full rounded bg-slate-100" />
          <div className="h-px w-full bg-slate-200 mt-1" />
          <div className="h-1 w-1/3 rounded bg-[#0C1B33]" />
          <div className="h-px w-full" style={{ backgroundColor: '#DAA52040' }} />
          <div className="h-1 w-full rounded bg-slate-100" />
          <div className="h-1 w-3/4 rounded bg-slate-100" />
        </div>
        <div className="w-[30%] space-y-1.5 pl-2" style={{ borderLeft: '1px solid #e5e5e5' }}>
          <div className="h-1 w-full rounded bg-slate-200" />
          <div className="h-1 w-3/4 rounded bg-slate-200" />
          <div className="h-1 w-full rounded bg-slate-100" />
          <div className="h-1 w-1/2 rounded bg-slate-100" />
        </div>
      </div>
    </div>
  )
}

function CreativeModalPreview() {
  return (
    <div className="h-full w-full bg-white flex flex-col">
      <div className="px-3 pt-3 pb-2">
        <div className="flex items-center gap-2">
          <div className="h-5 w-5 rounded-lg bg-[#E8725C]" />
          <div>
            <div className="h-2 w-16 rounded bg-slate-800" />
            <div className="h-1 w-10 rounded bg-[#E8725C] mt-0.5" />
          </div>
        </div>
        <div className="flex gap-1.5 mt-2">
          <div className="h-2 w-10 rounded-full bg-[#E8725C]/15" />
          <div className="h-2 w-12 rounded-full bg-[#E8725C]/15" />
          <div className="h-2 w-8 rounded-full bg-[#E8725C]/15" />
        </div>
      </div>
      <div className="flex-1 flex px-3 pb-3 gap-3">
        <div className="flex-1 space-y-1.5">
          <div className="h-1 w-1/3 rounded bg-slate-800" />
          <div className="h-px w-full" style={{ background: 'linear-gradient(to right, #E8725C40, transparent)' }} />
          <div className="h-1 w-full rounded bg-slate-100" />
          <div className="h-1 w-3/4 rounded bg-slate-100" />
          <div className="h-6 w-full rounded-xl bg-[#E8725C]/5 border border-[#E8725C]/10 mt-1" />
        </div>
        <div className="w-[28%] space-y-1.5">
          <div className="h-1 w-full rounded bg-slate-200" />
          <div className="h-1 w-3/4 rounded bg-slate-200" />
          <div className="h-2 w-full rounded-lg bg-[#E8725C]/10" />
          <div className="h-2 w-full rounded-lg bg-[#E8725C]/10" />
        </div>
      </div>
    </div>
  )
}

function ClassicModalPreview() {
  return (
    <div className="h-full w-full bg-white p-3 space-y-1.5 flex flex-col items-center">
      <div className="h-3 w-1/2 rounded bg-slate-800" />
      <div className="h-1 w-1/3 rounded bg-slate-400" />
      <div className="flex gap-3 mt-1">
        <div className="h-1 w-12 rounded bg-slate-200" />
        <div className="h-1 w-10 rounded bg-slate-200" />
        <div className="h-1 w-12 rounded bg-slate-200" />
      </div>
      <div className="h-px w-full bg-black mt-1" />
      <div className="w-full space-y-1.5 mt-1">
        <div className="h-1 w-1/4 rounded bg-slate-800" />
        <div className="h-px w-full bg-slate-300" />
        <div className="h-1 w-full rounded bg-slate-100" />
        <div className="h-1 w-4/5 rounded bg-slate-100" />
        <div className="h-1 w-full rounded bg-slate-100" />
        <div className="h-px w-full bg-slate-300 mt-1.5" />
        <div className="h-1 w-1/5 rounded bg-slate-800" />
        <div className="h-px w-full bg-slate-300" />
        <div className="h-1 w-full rounded bg-slate-100" />
        <div className="h-1 w-3/4 rounded bg-slate-100" />
      </div>
    </div>
  )
}

function TechnicalModalPreview() {
  return (
    <div className="h-full w-full bg-[#0D1117] p-3 flex flex-col">
      <div className="flex items-center gap-1.5 mb-2">
        <div className="h-2 w-2 rounded bg-[#58A6FF]" />
        <div className="h-[2px] w-12 rounded bg-[#30363D]" />
      </div>
      <div className="h-3 w-2/3 rounded bg-[#58A6FF]/30 mb-1" />
      <div className="h-1 w-1/3 rounded bg-[#58A6FF]/20" />
      <div className="flex gap-1 mt-1.5">
        {['React', 'TS', 'Go', 'Docker'].map(t => (
          <span key={t} className="h-3 px-1 rounded bg-[#58A6FF]/15 text-[5px] text-[#58A6FF]">{t}</span>
        ))}
      </div>
      <div className="h-px w-full bg-[#30363D] my-2" />
      <div className="flex-1 flex gap-3">
        <div className="flex-1 space-y-1.5">
          <div className="h-1 w-1/4 rounded bg-[#8B949E]" />
          <div className="h-px w-full bg-[#30363D]" />
          <div className="h-[6px] w-full rounded bg-[#21262D]" />
          <div className="h-[6px] w-5/6 rounded bg-[#21262D]" />
          <div className="h-[6px] w-full rounded bg-[#21262D]" />
          <div className="h-px w-full bg-[#30363D] mt-1" />
          <div className="h-1 w-1/5 rounded bg-[#8B949E]" />
          <div className="h-px w-full bg-[#30363D]" />
          <div className="h-[6px] w-full rounded bg-[#21262D]" />
          <div className="h-[6px] w-4/5 rounded bg-[#21262D]" />
        </div>
        <div className="w-[28%] space-y-1.5">
          <div className="h-1 w-full rounded bg-[#21262D]" />
          <div className="h-[3px] w-full rounded bg-[#21262D]" />
          <div className="h-[3px] w-full rounded bg-[#21262D]" />
          <div className="h-[3px] w-full rounded bg-[#21262D]" />
          <div className="h-[3px] w-full rounded bg-[#21262D]" />
          <div className="h-1 w-full rounded bg-[#21262D] mt-1" />
          <div className="h-[3px] w-full rounded bg-[#21262D]" />
          <div className="h-[3px] w-full rounded bg-[#21262D]" />
          <div className="h-[3px] w-full rounded bg-[#21262D]" />
        </div>
      </div>
    </div>
  )
}

const previewMap: Record<string, React.ReactNode> = {
  modern: <ModernPreview />,
  minimal: <MinimalPreview />,
  executive: <ExecutiveModalPreview />,
  creative: <CreativeModalPreview />,
  classic: <ClassicModalPreview />,
  technical: <TechnicalModalPreview />,
}

const templates = [
  { id: 'modern', name: 'Modern', description: 'Blue accent, sidebar layout, timeline style', badge: 'Popular' },
  { id: 'minimal', name: 'Minimal', description: 'Swiss design, black & white, maximum ATS compatibility', badge: 'ATS Friendly' },
  { id: 'executive', name: 'Executive', description: 'Professional and polished for senior roles' },
  { id: 'creative', name: 'Creative', description: 'Bold and distinctive for creative roles' },
  { id: 'technical', name: 'Technical', description: 'Dark theme, monospaced, skill matrix, inspired by GitHub & Vercel', badge: 'Dev' },
  { id: 'ats', name: 'ATS', description: 'Optimized for applicant tracking systems' },
  { id: 'corporate', name: 'Corporate', description: 'Business-ready format for corporate roles' },
  { id: 'academic', name: 'Academic', description: 'Scholarly and detailed for academic CVs' },
]

export function TemplateModal({ isOpen, onClose }: TemplateModalProps) {
  const { resumeData, updateTemplate } = useResume()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-3xl"
          >
            <div className="rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
                <h2 className="text-lg font-bold text-slate-900">Choose Template</h2>
                <button
                  onClick={onClose}
                  className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-all"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-6 grid grid-cols-3 gap-4 max-h-[60vh] overflow-y-auto">
                {templates.map((template) => (
                  <button
                    key={template.id}
                    onClick={() => {
                      updateTemplate(template.id)
                      onClose()
                    }}
                    className={cn(
                      'group relative rounded-2xl border-2 p-4 text-left transition-all duration-200',
                      resumeData.template === template.id
                        ? 'border-blue-500 bg-blue-50/50 shadow-md shadow-blue-500/10'
                        : 'border-slate-200 hover:border-slate-300 hover:shadow-md'
                    )}
                  >
                    {resumeData.template === template.id && (
                      <div className="absolute top-3 right-3 h-6 w-6 rounded-full bg-blue-600 flex items-center justify-center z-10">
                        <Check className="h-3.5 w-3.5 text-white" />
                      </div>
                    )}
                    {template.badge && (
                      <span className="absolute top-3 left-3 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 z-10">
                        {template.badge}
                      </span>
                    )}
                    <div className="h-36 rounded-xl border border-slate-200 overflow-hidden mb-3">
                      {previewMap[template.id] || <PlaceholderPreview name={template.name} />}
                    </div>
                    <h3 className="text-sm font-semibold text-slate-900">{template.name}</h3>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{template.description}</p>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
