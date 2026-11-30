'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  User,
  FileText,
  Briefcase,
  GraduationCap,
  Star,
  Globe,
  FolderOpen,
  Award,
  BookOpen,
  Trophy,
  Heart,
  Users,
  Plus,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Check,
  LayoutTemplate,
} from 'lucide-react'
import { useResume } from '@/lib/resume-context'
import { cn } from '@/lib/utils'

const iconMap: Record<string, React.ReactNode> = {
  User: <User className="h-4 w-4" />,
  FileText: <FileText className="h-4 w-4" />,
  Briefcase: <Briefcase className="h-4 w-4" />,
  GraduationCap: <GraduationCap className="h-4 w-4" />,
  Star: <Star className="h-4 w-4" />,
  Globe: <Globe className="h-4 w-4" />,
  FolderOpen: <FolderOpen className="h-4 w-4" />,
  Award: <Award className="h-4 w-4" />,
  BookOpen: <BookOpen className="h-4 w-4" />,
  Trophy: <Trophy className="h-4 w-4" />,
  Heart: <Heart className="h-4 w-4" />,
  Users: <Users className="h-4 w-4" />,
}

const templates = [
  { id: 'modern', name: 'Modern', description: 'Blue accent, sidebar layout' },
  { id: 'minimal', name: 'Minimal', description: 'Swiss design, black & white' },
  { id: 'executive', name: 'Executive', description: 'Navy & gold, luxury corporate' },
  { id: 'creative', name: 'Creative', description: 'Coral accent, asymmetric layout' },
  { id: 'classic', name: 'Classic', description: 'Serif typography, timeless formal' },
  { id: 'technical', name: 'Technical', description: 'Dark theme, monospaced, skill matrix' },
]

function MiniModern() {
  return (
    <div className="h-full w-full bg-white flex">
      <div className="w-[30%] border-r border-slate-100 p-1.5 space-y-1">
        <div className="h-3 w-3 rounded-full bg-blue-400 mx-auto" />
        <div className="h-[2px] w-full rounded bg-slate-200" />
        <div className="h-[2px] w-3/4 rounded bg-slate-200" />
        <div className="h-[2px] w-full rounded bg-blue-100" />
        <div className="h-[2px] w-5/6 rounded bg-blue-100" />
      </div>
      <div className="flex-1 p-1.5 space-y-1">
        <div className="h-2 w-2/3 rounded bg-slate-300" />
        <div className="h-[2px] w-1/2 rounded bg-blue-300" />
        <div className="h-px w-full bg-slate-100 mt-1" />
        <div className="h-[2px] w-full rounded bg-slate-100" />
        <div className="h-[2px] w-4/5 rounded bg-slate-100" />
        <div className="h-px w-full bg-slate-100 mt-1" />
        <div className="h-[2px] w-full rounded bg-slate-100" />
        <div className="h-[2px] w-3/4 rounded bg-slate-100" />
      </div>
    </div>
  )
}

function MiniMinimal() {
  return (
    <div className="h-full w-full bg-white p-2 space-y-1">
      <div className="h-2.5 w-1/2 rounded-sm bg-black" />
      <div className="h-[2px] w-1/3 rounded bg-slate-300" />
      <div className="h-px w-full bg-black mt-1" />
      <div className="h-[2px] w-full rounded bg-slate-100" />
      <div className="h-[2px] w-5/6 rounded bg-slate-100" />
      <div className="h-px w-full bg-black mt-1" />
      <div className="flex justify-between">
        <div className="h-[2px] w-1/3 rounded bg-slate-200" />
        <div className="h-[2px] w-6 rounded bg-slate-200" />
      </div>
      <div className="h-[2px] w-1/4 rounded bg-slate-300" />
      <div className="h-[2px] w-full rounded bg-slate-100" />
    </div>
  )
}

function MiniExecutive() {
  return (
    <div className="h-full w-full bg-white flex flex-col">
      <div className="h-5 w-full bg-[#0C1B33] px-2 py-1">
        <div className="h-1.5 w-1/2 rounded bg-white/80" />
        <div className="h-[2px] w-1/3 rounded mt-0.5" style={{ backgroundColor: '#DAA520' }} />
      </div>
      <div className="flex-1 flex p-1.5 gap-1.5">
        <div className="flex-1 space-y-1.5">
          <div className="h-[2px] w-1/3 rounded bg-[#0C1B33]" />
          <div className="h-px w-full rounded" style={{ backgroundColor: '#DAA52040' }} />
          <div className="h-[2px] w-full rounded bg-slate-100" />
          <div className="h-[2px] w-4/5 rounded bg-slate-100" />
        </div>
        <div className="w-[30%] space-y-1.5 pl-1.5" style={{ borderLeft: '1px solid #e5e5e5' }}>
          <div className="h-[2px] w-full rounded bg-slate-200" />
          <div className="h-[2px] w-3/4 rounded bg-slate-200" />
          <div className="h-[2px] w-full rounded bg-slate-100" />
          <div className="h-[2px] w-1/2 rounded bg-slate-100" />
        </div>
      </div>
    </div>
  )
}

function MiniCreative() {
  return (
    <div className="h-full w-full bg-white flex flex-col">
      <div className="px-2 pt-2 pb-1.5">
        <div className="flex items-center gap-1.5">
          <div className="h-4 w-4 rounded-lg bg-[#E8725C]" />
          <div>
            <div className="h-2 w-16 rounded bg-slate-800" />
            <div className="h-[2px] w-10 rounded bg-[#E8725C] mt-0.5" />
          </div>
        </div>
        <div className="flex gap-1 mt-1.5">
          <div className="h-1.5 w-8 rounded-full bg-[#E8725C]/15" />
          <div className="h-1.5 w-10 rounded-full bg-[#E8725C]/15" />
          <div className="h-1.5 w-6 rounded-full bg-[#E8725C]/15" />
        </div>
      </div>
      <div className="flex-1 flex px-2 pb-1.5 gap-1.5">
        <div className="flex-1 space-y-1">
          <div className="h-[2px] w-1/4 rounded bg-slate-800" />
          <div className="h-px w-full rounded" style={{ background: 'linear-gradient(to right, #E8725C40, transparent)' }} />
          <div className="h-[2px] w-full rounded bg-slate-100" />
          <div className="h-[2px] w-3/4 rounded bg-slate-100" />
          <div className="h-[2px] w-full rounded bg-[#E8725C]/5 border border-[#E8725C]/10 mt-1" />
        </div>
        <div className="w-[30%] space-y-1.5">
          <div className="h-[2px] w-full rounded bg-slate-200" />
          <div className="h-[2px] w-3/4 rounded bg-slate-200" />
          <div className="h-[2px] w-full rounded bg-[#E8725C]/10" />
          <div className="h-[2px] w-full rounded bg-[#E8725C]/10" />
        </div>
      </div>
    </div>
  )
}

function MiniClassic() {
  return (
    <div className="h-full w-full bg-white p-2 space-y-1 flex flex-col items-center">
      <div className="h-2.5 w-2/3 rounded bg-slate-800 text-center" />
      <div className="h-[2px] w-1/3 rounded bg-slate-400 italic" />
      <div className="flex gap-3 mt-0.5">
        <div className="h-[2px] w-10 rounded bg-slate-200" />
        <div className="h-[2px] w-8 rounded bg-slate-200" />
        <div className="h-[2px] w-10 rounded bg-slate-200" />
      </div>
      <div className="h-px w-full bg-black my-1" />
      <div className="w-full space-y-1">
        <div className="h-[2px] w-1/3 rounded bg-slate-800" />
        <div className="h-px w-full bg-slate-300" />
        <div className="h-[2px] w-full rounded bg-slate-100" />
        <div className="h-[2px] w-4/5 rounded bg-slate-100" />
        <div className="h-px w-full bg-slate-300 mt-1" />
        <div className="h-[2px] w-1/4 rounded bg-slate-800" />
        <div className="h-px w-full bg-slate-300" />
        <div className="h-[2px] w-full rounded bg-slate-100" />
      </div>
    </div>
  )
}

function MiniTechnical() {
  return (
    <div className="h-full w-full bg-[#0D1117] p-1.5 flex flex-col">
      <div className="flex items-center gap-1 mb-1.5">
        <div className="h-1.5 w-1.5 rounded-sm bg-[#58A6FF]" />
        <div className="h-[2px] w-8 rounded bg-[#30363D]" />
      </div>
      <div className="h-2 w-1/2 rounded bg-[#58A6FF]/30 mb-0.5" />
      <div className="h-[2px] w-1/3 rounded bg-[#58A6FF]/20 mb-1" />
      <div className="flex gap-1 flex-wrap mb-1.5">
        {['React', 'TS', 'Go', 'Docker'].map(t => (
          <span key={t} className="h-[3px] px-1 rounded bg-[#58A6FF]/15 text-[3px] text-[#58A6FF]">{t}</span>
        ))}
      </div>
      <div className="h-px w-full bg-[#30363D] mb-1.5" />
      <div className="flex-1 flex gap-1.5">
        <div className="flex-1 space-y-1">
          <div className="h-[2px] w-1/3 rounded bg-[#8B949E]" />
          <div className="h-[2px] w-full rounded bg-[#21262D]" />
          <div className="h-[2px] w-4/5 rounded bg-[#21262D]" />
          <div className="h-[2px] w-full rounded bg-[#21262D]" />
        </div>
        <div className="w-8 space-y-1">
          <div className="h-[2px] w-full rounded bg-[#21262D]" />
          <div className="h-[2px] w-full rounded bg-[#21262D]" />
          <div className="h-[2px] w-full rounded bg-[#21262D]" />
          <div className="h-[2px] w-full rounded bg-[#21262D]" />
        </div>
      </div>
    </div>
  )
}

function MiniPlaceholder({ name }: { name: string }) {
  return (
    <div className="h-full w-full bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
      <span className="text-[7px] font-medium text-slate-400">{name}</span>
    </div>
  )
}

const miniPreviews: Record<string, React.ReactNode> = {
  modern: <MiniModern />,
  minimal: <MiniMinimal />,
  executive: <MiniExecutive />,
  creative: <MiniCreative />,
  classic: <MiniClassic />,
  technical: <MiniTechnical />,
}

export function Sidebar() {
  const {
    resumeData,
    activeSection,
    setActiveSection,
    completionPercentage,
    updateTemplate,
    toggleSection,
    addCustomSection,
    updateSections,
  } = useResume()
  const [templatesOpen, setTemplatesOpen] = useState(true)
  const [addSectionOpen, setAddSectionOpen] = useState(false)

  const handleMoveSection = (id: string, direction: 'up' | 'down') => {
    const index = resumeData.sections.findIndex(s => s.id === id)
    if (index === -1) return
    const newSections = [...resumeData.sections]
    if (direction === 'up' && index > 0) {
      const temp = newSections[index]
      newSections[index] = newSections[index - 1]
      newSections[index - 1] = temp
      updateSections(newSections)
    } else if (direction === 'down' && index < newSections.length - 1) {
      const temp = newSections[index]
      newSections[index] = newSections[index + 1]
      newSections[index + 1] = temp
      updateSections(newSections)
    }
  }

  const getSectionCompletion = (sectionId: string): number => {
    switch (sectionId) {
      case 'personal':
        const p = resumeData.personalInfo
        const fields = [p.firstName, p.lastName, p.email, p.phone, p.title]
        return Math.round((fields.filter(Boolean).length / fields.length) * 100)
      case 'summary':
        return resumeData.summary ? 100 : 0
      case 'experience':
        return resumeData.workExperience.length > 0 ? 100 : 0
      case 'education':
        return resumeData.education.length > 0 ? 100 : 0
      case 'skills':
        return resumeData.skills.length > 0 ? 100 : 0
      case 'languages':
        return resumeData.languages.length > 0 ? 100 : 0
      case 'projects':
        return resumeData.projects.length > 0 ? 100 : 0
      case 'certificates':
        return resumeData.certificates.length > 0 ? 100 : 0
      default:
        return 0
    }
  }

  const sectionMap: Record<string, string> = {
    personal: 'personal',
    summary: 'summary',
    experience: 'experience',
    education: 'education',
    skills: 'skills',
    languages: 'languages',
    projects: 'projects',
    certificates: 'certificates',
  }

  return (
    <aside className="w-[280px] h-full border-r border-border bg-card flex flex-col overflow-y-auto overflow-x-hidden no-print">
      {/* Template Switcher */}
      <div className="border-b border-border">
        <button
          onClick={() => setTemplatesOpen(!templatesOpen)}
          className="w-full flex items-center gap-3 px-5 py-4 text-left hover:bg-secondary/50 transition-colors"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <LayoutTemplate className="h-4 w-4" />
          </div>
          <div className="flex-1 min-w-0">
            <span className="text-sm font-semibold text-foreground block">Templates</span>
            <span className="text-[11px] text-muted-foreground capitalize">{resumeData.template}</span>
          </div>
          <motion.div
            animate={{ rotate: templatesOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="text-muted-foreground"
          >
            <ChevronDown className="h-4 w-4" />
          </motion.div>
        </button>

        <AnimatePresence initial={false}>
          {templatesOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div className="px-4 pb-4 grid grid-cols-2 gap-2">
                {templates.map((tpl) => {
                  const isActive = resumeData.template === tpl.id
                  return (
                    <button
                      key={tpl.id}
                      onClick={() => updateTemplate(tpl.id)}
                      className={cn(
                        'group relative rounded-xl border-2 p-1.5 text-left transition-all duration-200',
                        isActive
                          ? 'border-primary bg-primary/5 shadow-sm'
                          : 'border-transparent bg-secondary/50 hover:bg-secondary hover:border-border'
                      )}
                    >
                      {isActive && (
                        <div className="absolute top-1.5 right-1.5 h-4 w-4 rounded-full bg-primary flex items-center justify-center z-10">
                          <Check className="h-2.5 w-2.5 text-primary-foreground" />
                        </div>
                      )}
                      <div className="h-16 rounded-lg overflow-hidden border border-border/50 mb-1.5">
                        {miniPreviews[tpl.id] || <MiniPlaceholder name={tpl.name} />}
                      </div>
                      <p className={cn(
                        'text-[11px] font-medium px-0.5 truncate',
                        isActive ? 'text-primary' : 'text-foreground'
                      )}>
                        {tpl.name}
                      </p>
                    </button>
                  )
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Progress */}
      <div className="p-5 border-b border-border">
        <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
          Resume Sections
        </h2>
        <div className="relative h-2 rounded-full bg-secondary overflow-hidden">
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full bg-primary"
            initial={{ width: 0 }}
            animate={{ width: `${completionPercentage}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
        <p className="mt-1.5 text-xs font-medium text-muted-foreground">
          {completionPercentage}% Complete
        </p>
      </div>

      {/* Section Nav */}
      <nav className="p-3 space-y-1">
        {resumeData.sections.filter(s => s.enabled).map((section, index) => {
          const completion = getSectionCompletion(section.id)
          const isActive = activeSection === sectionMap[section.id] || activeSection === section.id
          const disabledMoveUp = index === 0
          const disabledMoveDown = index === resumeData.sections.filter(s => s.enabled).length - 1

          return (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.03 }}
              className="group relative flex items-center w-full"
            >
              <button
                onClick={() => setActiveSection((sectionMap[section.id] || section.id) as any)}
                className={cn(
                  'flex-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-all duration-200 pr-12',
                  isActive
                    ? 'bg-accent text-accent-foreground shadow-sm'
                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                )}
              >
                <div
                  className={cn(
                    'flex h-8 w-8 items-center justify-center rounded-lg transition-all shrink-0',
                    isActive
                      ? 'bg-primary text-primary-foreground shadow-[0_4px_12px_-2px_rgba(37,99,235,0.5)]'
                      : 'bg-secondary text-muted-foreground'
                  )}
                >
                  {iconMap[section.icon] || <FileText className="h-4 w-4" />}
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-sm font-medium block truncate">{section.title}</span>
                  {completion > 0 && completion < 100 && (
                    <div className="mt-1 h-1 rounded-full bg-secondary overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary/60"
                        style={{ width: `${completion}%` }}
                      />
                    </div>
                  )}
                </div>
                {completion === 100 && (
                  <div className="h-2 w-2 rounded-full bg-success shrink-0" />
                )}
              </button>

              {/* Move up / down buttons - shown on hover */}
              <div className="absolute right-2 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5 bg-card/90 py-1 pl-1.5 rounded-lg z-10">
                <button
                  onClick={() => handleMoveSection(section.id, 'up')}
                  disabled={disabledMoveUp}
                  className="p-1 rounded text-muted-foreground hover:text-foreground hover:bg-secondary disabled:opacity-30 transition-all"
                  title="Move section up"
                >
                  <ChevronUp className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => handleMoveSection(section.id, 'down')}
                  disabled={disabledMoveDown}
                  className="p-1 rounded text-muted-foreground hover:text-foreground hover:bg-secondary disabled:opacity-30 transition-all"
                  title="Move section down"
                >
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          )
        })}

        <div className="relative mt-2">
          <button 
            onClick={() => setAddSectionOpen(!addSectionOpen)}
            className="w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-muted-foreground hover:text-primary hover:bg-accent/50 transition-all border-2 border-dashed border-transparent hover:border-primary/30"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border-2 border-dashed border-current">
              <Plus className="h-4 w-4" />
            </div>
            <span className="text-sm font-medium">Add Section</span>
          </button>

          {addSectionOpen && (
            <>
              {/* Click outside backdrop */}
              <div className="fixed inset-0 z-20" onClick={() => setAddSectionOpen(false)} />
              
              {/* Dropdown Menu */}
              <div className="absolute bottom-full left-0 right-0 mb-2 bg-white border border-slate-200 rounded-2xl shadow-xl p-2 z-30 space-y-1">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 py-1">Available Sections</h4>
                <div className="max-h-48 overflow-y-auto">
                  {resumeData.sections.filter(s => !s.enabled).map(s => (
                    <button
                      key={s.id}
                      onClick={() => {
                        toggleSection(s.id)
                        setActiveSection((sectionMap[s.id] || s.id) as any)
                        setAddSectionOpen(false)
                      }}
                      className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition-colors"
                    >
                      <div className="flex h-5 w-5 items-center justify-center rounded bg-slate-100 text-slate-500">
                        {iconMap[s.icon] || <FileText className="h-3.5 w-3.5" />}
                      </div>
                      {s.title}
                    </button>
                  ))}
                  {resumeData.sections.filter(s => !s.enabled).length === 0 && (
                    <div className="px-3 py-2 text-xs text-slate-400 italic">All standard sections enabled</div>
                  )}
                </div>
                
                <div className="border-t border-slate-100 pt-1.5 mt-1.5">
                  <button
                    onClick={() => {
                      addCustomSection()
                      setAddSectionOpen(false)
                    }}
                    className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-bold text-blue-600 hover:bg-blue-50 transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                    Create Custom Section
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </nav>
    </aside>
  )
}
