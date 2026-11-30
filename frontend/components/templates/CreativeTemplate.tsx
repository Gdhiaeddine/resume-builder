'use client'

import { ResumeData } from '@/lib/types'
import { formatDate, formatDateRange } from './utils'
import { cn } from '@/lib/utils'
import {
  Mail,
  Phone,
  MapPin,
  Link2,
  Code2,
  Globe,
  LinkIcon,
  Briefcase,
  GraduationCap,
  FolderOpen,
  Star,
  Users,
  Calendar,
  Palette,
  AtSign,
} from 'lucide-react'

const C = {
  coral: '#E8725C',
  coralLight: '#FEF0ED',
  coralSoft: '#FDDCD4',
  peach: '#FFF5F0',
  violet: '#8B5CF6',
  text: '#1E1E2E',
  textSecondary: '#4A4A5A',
  textMuted: '#7A7A8A',
  textFaint: '#A5A5B5',
  border: '#E8E8F0',
  borderLight: '#F2F2F8',
  white: '#FFFFFF',
  bg: '#FAFAFE',
}

function SectionHeader({ children, icon, color, divider = 'line', showIcons = true }: { children: React.ReactNode; icon?: React.ReactNode; color: string; divider?: 'line' | 'dots' | 'none'; showIcons?: boolean }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      {icon && showIcons && (
        <div
          className="flex h-7 w-7 items-center justify-center rounded-lg shrink-0"
          style={{ backgroundColor: `${color}12`, color }}
        >
          {icon}
        </div>
      )}
      <h2
        className="text-[11px] font-extrabold uppercase tracking-[0.14em]"
        style={{ color: C.text }}
      >
        {children}
      </h2>
      {divider === 'line' && (
        <div
          className="flex-1 h-[2px] rounded-full"
          style={{ background: `linear-gradient(to right, ${color}40, transparent)` }}
        />
      )}
      {divider === 'dots' && (
        <div className="flex-1 border-b border-dashed border-slate-300 h-0.5" />
      )}
    </div>
  )
}

function SocialPill({ icon, text, href, color }: { icon: React.ReactNode; text: string; href?: string; color: string }) {
  if (!text) return null
  const content = (
    <div
      className="flex items-center gap-2 px-3 py-2 rounded-xl transition-all"
      style={{ backgroundColor: `${color}08`, border: `1px solid ${color}15` }}
    >
      <span style={{ color }} className="shrink-0">{icon}</span>
      <span className="text-[9.5px] font-medium truncate" style={{ color: C.textSecondary }}>{text}</span>
    </div>
  )
  return href ? <a href={href} className="block hover:scale-[1.02] transition-transform">{content}</a> : content
}

function SkillChip({ name, level, color }: { name: string; level: string; color: string }) {
  const d = level === 'Expert' ? 4 : level === 'Advanced' ? 3 : level === 'Intermediate' ? 2 : 1
  return (
    <div
      className="flex items-center justify-between px-3 py-2 rounded-xl"
      style={{ backgroundColor: `${color}06`, border: `1px solid ${color}12` }}
    >
      <span className="text-[10px] font-semibold" style={{ color: C.text }}>{name}</span>
      <div className="flex gap-1">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: i < d ? color : C.border }}
          />
        ))}
      </div>
    </div>
  )
}

function TimelineDot({ color }: { color: string }) {
  return (
    <div className="absolute left-0 top-2 flex flex-col items-center">
      <div
        className="h-3 w-3 rounded-full ring-[3px] ring-white z-10"
        style={{ backgroundColor: color, boxShadow: `0 0 0 2px ${color}30` }}
      />
      <div className="w-[2px] flex-1 mt-1 rounded-full" style={{ backgroundColor: C.border }} />
    </div>
  )
}

export function CreativeTemplate({ data }: { data: ResumeData }) {
  const p = data.personalInfo
  const color = data.customization.primaryColor || C.coral
  const divider = data.customization.sectionDivider || 'line'
  const showIcons = data.customization.showIcons !== false

  const fontMap: Record<string, string> = {
    'Inter': 'Inter, system-ui, sans-serif',
    'Roboto': 'Roboto, system-ui, sans-serif',
    'Merriweather': 'Merriweather, Georgia, serif',
    'Playfair Display': '"Playfair Display", Georgia, serif',
    'Source Sans Pro': '"Source Sans Pro", sans-serif',
    'Lato': 'Lato, sans-serif',
  }
  const fontFamily = fontMap[data.customization.fontFamily] || 'sans-serif'

  const marginPx = (data.customization.margins ?? 1) * 36
  const sidebarSectionOrder = data.sections
    .filter(s => s.enabled)
    .filter(s => ['skills', 'languages', 'certificates'].includes(s.id))

  const mainSectionOrder = data.sections
    .filter(s => s.enabled)
    .filter(s => ['summary', 'experience', 'education', 'projects'].includes(s.id) || s.type === 'custom')

  return (
    <div 
      className="min-h-[297mm] bg-white text-slate-800"
      style={{ 
        fontFamily, 
        fontSize: `${data.customization.fontSize}px`, 
        lineHeight: data.customization.spacing 
      }}
    >
      {/* ── Asymmetric Header ── */}
      <div className="relative overflow-hidden">
        {/* Decorative blob */}
        <div
          className="absolute -top-20 -right-20 h-60 w-60 rounded-full opacity-[0.07]"
          style={{ backgroundColor: color }}
        />
        <div
          className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full opacity-[0.05]"
          style={{ backgroundColor: color }}
        />

        <div className="relative px-10 pt-10 pb-8">
          <div className="flex items-start gap-8">
            {/* Photo + Name */}
            <div className="flex items-start gap-5 flex-1">
              {p.photo ? (
                <div
                  className={cn(
                    "h-20 w-20 shrink-0 overflow-hidden",
                    data.customization.photoShape === 'circle' && 'rounded-full',
                    data.customization.photoShape === 'square' && 'rounded-none',
                    data.customization.photoShape === 'rounded' && 'rounded-[1.25rem]'
                  )}
                  style={{ boxShadow: `0 8px 24px -4px ${color}35` }}
                >
                  <img src={p.photo} alt="" className="h-full w-full object-cover" />
                </div>
              ) : (
                <div
                  className={cn(
                    "h-20 w-20 shrink-0 flex items-center justify-center text-2xl font-extrabold",
                    data.customization.photoShape === 'circle' && 'rounded-full',
                    data.customization.photoShape === 'square' && 'rounded-none',
                    data.customization.photoShape === 'rounded' && 'rounded-[1.25rem]'
                  )}
                  style={{ backgroundColor: `${color}12`, color }}
                >
                  {p.firstName?.[0]}{p.lastName?.[0]}
                </div>
              )}
              <div>
                <h1
                  className="text-[32px] font-extrabold leading-[1.05] tracking-tight"
                  style={{ color: C.text }}
                >
                  {p.firstName || p.lastName
                    ? `${p.firstName} ${p.lastName}`
                    : 'Your Name'
                  }
                </h1>
                {p.title && (
                  <p
                    className="text-[13px] font-semibold mt-2 tracking-wide"
                    style={{ color }}
                  >
                    {p.title}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Contact bar */}
          <div
            className="mt-6 flex flex-wrap gap-3"
          >
            {p.email && (
              <a href={`mailto:${p.email}`} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[9.5px] font-medium hover:scale-105 transition-transform"
                style={{ backgroundColor: `${color}10`, color }}>
                <Mail className="size-3" /> {p.email}
              </a>
            )}
            {p.phone && (
              <a href={`tel:${p.phone}`} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[9.5px] font-medium hover:scale-105 transition-transform"
                style={{ backgroundColor: `${color}10`, color }}>
                <Phone className="size-3" /> {p.phone}
              </a>
            )}
            {(p.city || p.country) && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[9.5px] font-medium"
                style={{ backgroundColor: `${color}10`, color }}>
                <MapPin className="size-3" /> {[p.city, p.country].filter(Boolean).join(', ')}
              </span>
            )}
            {p.linkedin && (
              <a href={`https://${p.linkedin}`} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[9.5px] font-medium hover:scale-105 transition-transform"
                style={{ backgroundColor: `${color}10`, color }}>
                <LinkIcon className="size-3" /> LinkedIn
              </a>
            )}
            {p.github && (
              <a href={`https://${p.github}`} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[9.5px] font-medium hover:scale-105 transition-transform"
                style={{ backgroundColor: `${color}10`, color }}>
                <Code2 className="size-3" /> GitHub
              </a>
            )}
            {p.website && (
              <a href={`https://${p.website}`} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[9.5px] font-medium hover:scale-105 transition-transform"
                style={{ backgroundColor: `${color}10`, color }}>
                <Globe className="size-3" /> Website
              </a>
            )}
            {p.portfolio && (
              <a href={`https://${p.portfolio}`} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[9.5px] font-medium hover:scale-105 transition-transform"
                style={{ backgroundColor: `${color}10`, color }}>
                <Link2 className="size-3" /> Portfolio
              </a>
            )}
          </div>
        </div>
      </div>

      {/* ── Body ── */}
      <div 
          className="flex gap-8"
          style={{
            paddingLeft: `${marginPx}px`,
            paddingRight: `${marginPx}px`,
            paddingBottom: `${marginPx}px`,
          }}
        >
          {/* Main Content */}
          <main className="flex-1">
            {mainSectionOrder.map(s => {
              switch (s.id) {
                case 'summary':
                  return data.summary ? (
                    <section key="summary" className="mb-7 page-break-avoid">
                      <SectionHeader icon={<Star className="size-3.5" />} color={color} divider={divider} showIcons={showIcons}>{s.title}</SectionHeader>
                      <p
                        className="text-[11px] leading-[1.85] pl-10"
                        style={{ color: C.textSecondary }}
                      >
                        {data.summary}
                      </p>
                    </section>
                  ) : null
                case 'experience':
                  return data.workExperience.length > 0 ? (
                    <section key="experience" className="mb-7">
                      <SectionHeader icon={<Briefcase className="size-3.5" />} color={color} divider={divider} showIcons={showIcons}>{s.title}</SectionHeader>
                      <div className="space-y-5 pl-10">
                        {data.workExperience.map(exp => (
                          <div key={exp.id} className="relative page-break-avoid">
                            <TimelineDot color={color} />
    
                            <div className="pl-5">
                              <div className="flex items-start justify-between">
                                <div>
                                  <h3
                                    className="text-[13px] font-bold leading-tight"
                                    style={{ color: C.text }}
                                  >
                                    {exp.position || 'Position'}
                                  </h3>
                                  <p className="text-[11px] font-semibold mt-0.5" style={{ color }}>
                                    {exp.company || 'Company'}
                                  </p>
                                </div>
                                <span
                                  className="text-[9px] font-semibold shrink-0 ml-3 px-3 py-1 rounded-full"
                                  style={{ backgroundColor: `${color}10`, color }}
                                >
                                  {formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}
                                </span>
                              </div>
    
                              {exp.location && (
                                <p className="text-[9.5px] mt-1 flex items-center gap-1" style={{ color: C.textFaint }}>
                                  <MapPin className="size-2.5" /> {exp.location}
                                  {exp.employmentType && <span className="ml-2 px-2 py-0.5 rounded-full bg-gray-100">{exp.employmentType}</span>}
                                </p>
                              )}
    
                              {exp.description && (
                                <p
                                  className="text-[10.5px] leading-[1.8] mt-2 whitespace-pre-line"
                                  style={{ color: C.textSecondary }}
                                >
                                  {exp.description}
                                </p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>
                  ) : null
                case 'education':
                  return data.education.length > 0 ? (
                    <section key="education" className="mb-7">
                      <SectionHeader icon={<GraduationCap className="size-3.5" />} color={color} divider={divider} showIcons={showIcons}>{s.title}</SectionHeader>
                      <div className="space-y-4 pl-10">
                        {data.education.map(edu => (
                          <div key={edu.id} className="relative page-break-avoid">
                            <TimelineDot color={color} />
    
                            <div className="pl-5">
                              <div className="flex items-start justify-between">
                                <div>
                                  <h3 className="text-[12px] font-bold leading-tight" style={{ color: C.text }}>
                                    {edu.degree || 'Degree'}{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ''}
                                  </h3>
                                  <p className="text-[11px] font-semibold mt-0.5" style={{ color }}>
                                    {edu.university || 'University'}
                                  </p>
                                </div>
                                <span
                                  className="text-[9px] font-semibold shrink-0 ml-3 px-3 py-1 rounded-full"
                                  style={{ backgroundColor: `${color}10`, color }}
                                >
                                  {formatDateRange(edu.startDate, edu.endDate)}
                                </span>
                              </div>
                              {edu.grade && <p className="text-[9.5px] mt-1" style={{ color: C.textFaint }}>Grade: {edu.grade}</p>}
                              {edu.description && <p className="text-[10.5px] leading-[1.8] mt-2" style={{ color: C.textSecondary }}>{edu.description}</p>}
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>
                  ) : null
                case 'projects':
                  return data.projects.length > 0 ? (
                    <section key="projects" className="mb-7">
                      <SectionHeader icon={<FolderOpen className="size-3.5" />} color={color} divider={divider} showIcons={showIcons}>{s.title}</SectionHeader>
                      <div className="space-y-4 pl-10">
                        {data.projects.map(proj => (
                          <div
                            key={proj.id}
                            className="p-4 rounded-2xl page-break-avoid"
                            style={{ backgroundColor: `${color}04`, border: `1px solid ${color}10` }}
                          >
                            <div className="flex items-start justify-between">
                              <h3 className="text-[12px] font-bold" style={{ color: C.text }}>{proj.title || 'Project'}</h3>
                              <div className="flex gap-2 shrink-0 ml-3">
                                {proj.projectUrl && (
                                  <a href={`https://${proj.projectUrl}`} className="text-[8px] font-bold uppercase tracking-wider px-3 py-1 rounded-full hover:scale-105 transition-transform"
                                    style={{ backgroundColor: color, color: C.white }}>
                                    Live
                                  </a>
                                )}
                                {proj.githubUrl && (
                                  <a href={`https://${proj.githubUrl}`} className="text-[8px] font-bold uppercase tracking-wider px-3 py-1 rounded-full hover:scale-105 transition-transform"
                                    style={{ backgroundColor: `${color}15`, color }}>
                                    Code
                                  </a>
                                )}
                              </div>
                            </div>
                            {proj.technologies && (
                              <div className="flex flex-wrap gap-1.5 mt-2">
                                {proj.technologies.split(',').map((t, i) => (
                                  <span key={i} className="text-[8px] font-semibold px-2 py-0.5 rounded-full"
                                    style={{ backgroundColor: `${color}10`, color }}>
                                    {t.trim()}
                                  </span>
                                ))}
                              </div>
                            )}
                            {proj.description && (
                              <p className="text-[10.5px] leading-[1.8] mt-2" style={{ color: C.textSecondary }}>{proj.description}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    </section>
                  ) : null
                default:
                  const customSec = data.customSections.find(sec => sec.id === s.id)
                  return customSec ? (
                    <section key={customSec.id} className="mb-7 page-break-avoid">
                      <SectionHeader icon={<Palette className="size-3.5" />} color={color} divider={divider} showIcons={showIcons}>{customSec.title}</SectionHeader>
                      <p
                        className="text-[10.5px] leading-[1.8] pl-10 whitespace-pre-line text-justify"
                        style={{ color: C.textSecondary }}
                      >
                        {customSec.content}
                      </p>
                    </section>
                  ) : null
              }
            })}
          </main>
    
          {/* ── Creative Sidebar ── */}
          <aside className="w-[200px] shrink-0">
            {sidebarSectionOrder.map(s => {
              switch (s.id) {
                case 'skills':
                  return data.skills.length > 0 ? (
                    <section key="skills" className="mb-6 page-break-avoid">
                      <h3
                        className="text-[10px] font-extrabold uppercase tracking-[0.14em] mb-3"
                        style={{ color: C.text }}
                      >
                        {s.title}
                      </h3>
                      <div className="space-y-2">
                        {data.skills.map(skill => (
                          <SkillChip key={skill.id} name={skill.name} level={skill.level} color={color} />
                        ))}
                      </div>
                    </section>
                  ) : null
                case 'languages':
                  return data.languages.length > 0 ? (
                    <section key="languages" className="mb-6 page-break-avoid">
                      <h3
                        className="text-[10px] font-extrabold uppercase tracking-[0.14em] mb-3"
                        style={{ color: C.text }}
                      >
                        {s.title}
                      </h3>
                      <div className="space-y-2">
                        {data.languages.map(l => (
                          <div
                            key={l.id}
                            className="flex items-center justify-between px-3 py-2 rounded-xl"
                            style={{ backgroundColor: `${color}06`, border: `1px solid ${color}12` }}
                          >
                            <span className="text-[10px] font-semibold" style={{ color: C.text }}>{l.name}</span>
                            <span className="text-[8.5px] font-medium" style={{ color: C.textMuted }}>{l.level}</span>
                          </div>
                        ))}
                      </div>
                    </section>
                  ) : null
                case 'certificates':
                  return data.certificates.length > 0 ? (
                    <section key="certificates" className="mb-6 page-break-avoid">
                      <h3
                        className="text-[10px] font-extrabold uppercase tracking-[0.14em] mb-3"
                        style={{ color: C.text }}
                      >
                        {s.title}
                      </h3>
                      <div className="space-y-3">
                        {data.certificates.map(cert => (
                          <div
                            key={cert.id}
                            className="p-3 rounded-xl"
                            style={{ backgroundColor: `${color}06`, border: `1px solid ${color}12` }}
                          >
                            <p className="text-[10px] font-bold leading-tight" style={{ color: C.text }}>{cert.name}</p>
                            <p className="text-[9px] mt-0.5" style={{ color: C.textMuted }}>{cert.organization}</p>
                            {cert.issueDate && (
                              <p className="text-[8px] mt-1 flex items-center gap-1" style={{ color: C.textFaint }}>
                                <Calendar className="size-2" /> {formatDate(cert.issueDate)}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </section>
                  ) : null
                default:
                  return null
              }
            })}
          </aside>
        </div>
      </div>
    )
  }
