'use client'

import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import {
  Award,
  Briefcase,
  Check,
  FileText,
  FolderKanban,
  GraduationCap,
  Languages,
  Sparkles,
  User,
  Users,
  Wrench,
} from 'lucide-react'

const sidebarItems = [
  { icon: User, label: 'Personal Info', active: true },
  { icon: FileText, label: 'Summary' },
  { icon: Briefcase, label: 'Experience' },
  { icon: GraduationCap, label: 'Education' },
  { icon: Wrench, label: 'Skills' },
  { icon: FolderKanban, label: 'Projects' },
  { icon: Languages, label: 'Languages' },
  { icon: Award, label: 'Certificates' },
  { icon: Users, label: 'References' },
]

const skills = ['Product Strategy', 'Figma', 'User Research', 'Prototyping', 'A/B Testing']
const languages = [
  { name: 'English', level: 'Native', value: 100 },
  { name: 'Spanish', level: 'Fluent', value: 82 },
  { name: 'French', level: 'Intermediate', value: 55 },
]

export function ResumePreview() {
  return (
    <div
      className="rounded-3xl border border-border bg-white/80 p-3 shadow-[0_40px_80px_-24px_rgba(15,23,42,0.28)] ring-1 ring-black/[0.02] backdrop-blur-xl"
      role="img"
      aria-label="Preview of the ResumePro resume builder interface"
    >
      <div className="grid grid-cols-[130px_1fr] gap-3 overflow-hidden rounded-2xl bg-secondary/60 md:grid-cols-[140px_1fr_150px]">
        {/* Left sidebar */}
        <aside className="flex flex-col gap-1 bg-white/70 p-3">
          <div className="mb-2 flex items-center gap-2 px-1">
            <div className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <FileText className="size-3.5" />
            </div>
            <span className="text-[11px] font-bold tracking-tight text-foreground">
              ResumePro
            </span>
          </div>
          {sidebarItems.map((item) => (
            <div
              key={item.label}
              className={cn(
                'flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11px] font-medium transition-colors',
                item.active
                  ? 'bg-accent text-accent-foreground'
                  : 'text-muted-foreground',
              )}
            >
              <item.icon className="size-3.5" />
              <span className="truncate">{item.label}</span>
            </div>
          ))}
        </aside>

        {/* Main canvas */}
        <main className="p-3">
          <div className="rounded-xl bg-white p-4 shadow-sm">
            {/* Resume header */}
            <div className="flex items-center gap-3 border-b border-border pb-3">
              <div className="flex size-11 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                JM
              </div>
              <div className="min-w-0">
                <div className="text-sm font-bold text-foreground">Jordan Miles</div>
                <div className="text-[11px] font-medium text-primary">
                  Senior Product Designer
                </div>
              </div>
              <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-success/10 px-2 py-1 text-[9px] font-semibold text-success">
                <Check className="size-2.5" /> ATS Ready
              </span>
            </div>

            {/* Summary */}
            <div className="mt-3">
              <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                Summary
              </div>
              <div className="mt-1.5 space-y-1">
                <div className="h-1.5 w-full rounded-full bg-slate-100" />
                <div className="h-1.5 w-11/12 rounded-full bg-slate-100" />
                <div className="h-1.5 w-3/4 rounded-full bg-slate-100" />
              </div>
            </div>

            {/* Experience */}
            <div className="mt-3">
              <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                Experience
              </div>
              <div className="mt-2 space-y-2.5">
                {[0, 1].map((i) => (
                  <div key={i} className="flex gap-2">
                    <div className="mt-0.5 size-1.5 shrink-0 rounded-full bg-primary" />
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <div className="h-1.5 w-24 rounded-full bg-slate-200" />
                        <div className="h-1.5 w-10 rounded-full bg-slate-100" />
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-slate-100" />
                      <div className="h-1.5 w-4/5 rounded-full bg-slate-100" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>

        {/* Right panel */}
        <aside className="hidden flex-col gap-3 bg-white/70 p-3 md:flex">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Skills
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md bg-accent px-1.5 py-1 text-[9px] font-medium text-accent-foreground"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Languages
            </div>
            <div className="mt-2 space-y-2">
              {languages.map((lang) => (
                <div key={lang.name}>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold text-foreground">
                      {lang.name}
                    </span>
                    <span className="text-[8px] text-muted-foreground">{lang.level}</span>
                  </div>
                  <div className="mt-1 h-1 w-full rounded-full bg-slate-100">
                    <motion.div
                      className="h-full rounded-full bg-primary"
                      initial={{ width: 0 }}
                      animate={{ width: `${lang.value}%` }}
                      transition={{ duration: 1, delay: 0.6, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Education
            </div>
            <div className="mt-2 rounded-lg bg-secondary/70 p-2">
              <div className="text-[10px] font-semibold text-foreground">B.A. Design</div>
              <div className="text-[8px] text-muted-foreground">RISD · 2016–2020</div>
            </div>
          </div>
        </aside>
      </div>

      {/* Floating AI chip */}
      <motion.div
        className="absolute -left-6 bottom-24 z-20 hidden items-center gap-2 rounded-2xl border border-border bg-white px-3 py-2.5 shadow-xl lg:flex"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.9, duration: 0.6 }}
      >
        <div className="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Sparkles className="size-4" />
        </div>
        <div>
          <div className="text-[11px] font-semibold text-foreground">AI is writing…</div>
          <div className="text-[9px] text-muted-foreground">Optimizing for ATS</div>
        </div>
      </motion.div>

      {/* Floating export chip */}
      <motion.div
        className="absolute -bottom-5 right-6 hidden items-center gap-2 rounded-2xl border border-border bg-white px-3 py-2.5 shadow-xl lg:flex"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.6 }}
      >
        <div className="flex size-7 items-center justify-center rounded-lg bg-success/10 text-success">
          <Check className="size-4" />
        </div>
        <div>
          <div className="text-[11px] font-semibold text-foreground">PDF Exported</div>
          <div className="text-[9px] text-muted-foreground">resume-jordan.pdf</div>
        </div>
      </motion.div>
    </div>
  )
}
