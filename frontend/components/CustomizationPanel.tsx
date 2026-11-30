'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { useResume } from '@/lib/resume-context'
import { cn } from '@/lib/utils'

interface CustomizationPanelProps {
  isOpen: boolean
  onClose: () => void
}

const colors = [
  '#2563EB', '#7C3AED', '#DB2777', '#EF4444', '#F59E0B',
  '#10B981', '#06B6D4', '#8B5CF6', '#EC4899', '#F97316',
  '#0F172A', '#475569',
]

const fonts = ['Inter', 'Roboto', 'Merriweather', 'Playfair Display', 'Source Sans Pro', 'Lato']
const headerStyles = ['standard', 'compact', 'wide'] as const
const dividers = ['line', 'dots', 'none'] as const
const photoShapes = ['circle', 'square', 'rounded'] as const

export function CustomizationPanel({ isOpen, onClose }: CustomizationPanelProps) {
  const { resumeData, updateCustomization } = useResume()
  const { customization } = resumeData

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-[360px] bg-white border-l border-slate-200 shadow-2xl z-50 overflow-y-auto"
          >
            <div className="sticky top-0 bg-white/80 backdrop-blur-xl border-b border-slate-100 px-6 py-4 flex items-center justify-between z-10">
              <h2 className="text-lg font-bold text-slate-900">Customize</h2>
              <button
                onClick={onClose}
                className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-all"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Primary Color
                </h3>
                <div className="flex flex-wrap gap-2">
                  {colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => updateCustomization({ primaryColor: color })}
                      className={cn(
                        'h-9 w-9 rounded-xl transition-all duration-200',
                        customization.primaryColor === color
                          ? 'ring-2 ring-offset-2 ring-blue-500 scale-110'
                          : 'hover:scale-110'
                      )}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Typography
                </h3>
                <div className="space-y-2">
                  {fonts.map((font) => (
                    <button
                      key={font}
                      onClick={() => updateCustomization({ fontFamily: font })}
                      className={cn(
                        'w-full text-left rounded-xl px-4 py-2.5 text-sm transition-all',
                        customization.fontFamily === font
                          ? 'bg-blue-50 text-blue-700 font-semibold border border-blue-200'
                          : 'text-slate-600 hover:bg-slate-50 border border-transparent'
                      )}
                    >
                      {font}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Font Size
                </h3>
                <input
                  type="range"
                  min="12"
                  max="18"
                  value={customization.fontSize}
                  onChange={(e) => updateCustomization({ fontSize: Number(e.target.value) })}
                  className="w-full accent-blue-600"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>Small</span>
                  <span>{customization.fontSize}px</span>
                  <span>Large</span>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Spacing
                </h3>
                <input
                  type="range"
                  min="0.5"
                  max="2"
                  step="0.1"
                  value={customization.spacing}
                  onChange={(e) => updateCustomization({ spacing: Number(e.target.value) })}
                  className="w-full accent-blue-600"
                />
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Header Style
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {headerStyles.map((style) => (
                    <button
                      key={style}
                      onClick={() => updateCustomization({ headerStyle: style })}
                      className={cn(
                        'rounded-xl px-3 py-2 text-xs font-medium capitalize transition-all',
                        customization.headerStyle === style
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : 'bg-slate-50 text-slate-600 border border-transparent hover:bg-slate-100'
                      )}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Section Divider
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {dividers.map((divider) => (
                    <button
                      key={divider}
                      onClick={() => updateCustomization({ sectionDivider: divider })}
                      className={cn(
                        'rounded-xl px-3 py-2 text-xs font-medium capitalize transition-all',
                        customization.sectionDivider === divider
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : 'bg-slate-50 text-slate-600 border border-transparent hover:bg-slate-100'
                      )}
                    >
                      {divider}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Photo Shape
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {photoShapes.map((shape) => (
                    <button
                      key={shape}
                      onClick={() => updateCustomization({ photoShape: shape })}
                      className={cn(
                        'rounded-xl px-3 py-2 text-xs font-medium capitalize transition-all',
                        customization.photoShape === shape
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : 'bg-slate-50 text-slate-600 border border-transparent hover:bg-slate-100'
                      )}
                    >
                      {shape}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Show Section Icons
                  </h3>
                  <button
                    onClick={() => updateCustomization({ showIcons: !customization.showIcons })}
                    className={cn(
                      "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none",
                      customization.showIcons ? "bg-blue-600" : "bg-slate-200"
                    )}
                  >
                    <span
                      className={cn(
                        "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
                        customization.showIcons ? "translate-x-5" : "translate-x-0"
                      )}
                    />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
