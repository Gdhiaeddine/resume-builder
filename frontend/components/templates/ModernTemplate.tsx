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
  Building2,
  BookOpen,
} from 'lucide-react'

const C = {
  text: '#0F172A',
  textSecondary: '#334155',
  textMuted: '#64748B',
  textFaint: '#94A3B8',
  border: '#E2E8F0',
  borderLight: '#F1F5F9',
  bg: '#F8FAFC',
}

function SectionTitle({ children, icon, color, divider = 'line', showIcons = true }: { children: React.ReactNode; icon?: React.ReactNode; color: string; divider?: 'line' | 'dots' | 'none'; showIcons?: boolean }) {
  return (
    <div className="flex items-center gap-2.5 mb-4">
      {icon && showIcons && (
        <div
          className="flex h-6 w-6 items-center justify-center rounded-md"
          style={{ backgroundColor: `${color}10`, color }}
        >
          {icon}
        </div>
      )}
      <h2 className="text-[11px] font-bold uppercase tracking-[0.14em]" style={{ color }}>
        {children}
      </h2>
      {divider === 'line' && (
        <div className="flex-1 h-px" style={{ backgroundColor: C.border }} />
      )}
      {divider === 'dots' && (
        <div className="flex-1 border-b border-dashed border-slate-300 h-0.5" />
      )}
    </div>
  )
}

function ContactRow({ icon, text, href, color }: { icon: React.ReactNode; text: string; href?: string; color: string }) {
  if (!text) return null
  const row = (
    <div className="flex items-center gap-2.5 py-1.5">
      <span style={{ color }} className="shrink-0">{icon}</span>
      <span className="text-[10.5px] leading-tight" style={{ color: C.textSecondary }}>{text}</span>
    </div>
  )
  return href ? <a href={href} className="block hover:opacity-70 transition-opacity">{row}</a> : row
}

function SkillBar({ name, level, color }: { name: string; level: string; color: string }) {
  const w: Record<string, string> = { Beginner: '25%', Intermediate: '50%', Advanced: '75%', Expert: '100%' }
  return (
    <div className="py-1.5">
      <span className="text-[10.5px] font-medium block mb-1.5" style={{ color: C.text }}>{name}</span>
      <div className="h-1 rounded-full overflow-hidden" style={{ backgroundColor: C.borderLight }}>
        <div className="h-full rounded-full" style={{ width: w[level] || '50%', backgroundColor: color }} />
      </div>
    </div>
  )
}

function LangDots({ name, level, color }: { name: string; level: string; color: string }) {
  const d = level === 'Native' || level === 'Fluent' ? 5 : level === 'Advanced' ? 4 : level === 'Intermediate' ? 3 : 2
  return (
    <div className="flex items-center justify-between py-1.5">
      <span className="text-[10.5px] font-medium" style={{ color: C.text }}>{name}</span>
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: i < d ? color : C.borderLight }} />
        ))}
      </div>
    </div>
  )
}

function SidebarSection({ title, color, children }: { title: string; color: string; children: React.ReactNode }) {
  return (
    <section className="mb-6">
      <h3
        className="text-[10px] font-bold uppercase tracking-[0.16em] mb-3 pb-2"
        style={{ color, borderBottom: `2px solid ${color}` }}
      >
        {title}
      </h3>
      {children}
    </section>
  )
}

export function ModernTemplate({ data }: { data: ResumeData }) {
  const p = data.personalInfo
  const color = data.customization.primaryColor || '#2563EB'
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

  const marginPx = (data.customization.margins ?? 1) * 32
  const sidebarSectionOrder = data.sections
    .filter(s => s.enabled)
    .filter(s => ['skills', 'languages', 'certificates'].includes(s.id))

  const mainSectionOrder = data.sections
    .filter(s => s.enabled)
    .filter(s => ['summary', 'experience', 'education', 'projects'].includes(s.id) || s.type === 'custom')

  return (
    <div 
      className="relative min-h-[297mm] bg-white text-slate-800"
      style={{ 
        fontFamily, 
        fontSize: `${data.customization.fontSize}px`, 
        lineHeight: data.customization.spacing 
      }}
    >
      {/* Left accent line */}
      <div className="absolute left-0 top-0 bottom-0 w-[3px] rounded-r" style={{ backgroundColor: color }} />

      <div className="flex min-h-[297mm]">
        {/* Sidebar */}
        <aside 
          className="w-[200px] shrink-0" 
          style={{ 
            borderRight: `1px solid ${C.borderLight}`,
            paddingTop: `${marginPx}px`,
            paddingBottom: `${marginPx}px`,
            paddingLeft: `${marginPx}px`,
            paddingRight: `${marginPx * 0.6}px`,
          }}
        >
          {p.photo && (
            <div className="mb-5 flex justify-center">
              <div 
                className={cn(
                  "h-24 w-24 overflow-hidden",
                  data.customization.photoShape === 'circle' && 'rounded-full',
                  data.customization.photoShape === 'square' && 'rounded-none',
                  data.customization.photoShape === 'rounded' && 'rounded-2xl'
                )}
                style={{ boxShadow: `0 0 0 3px ${color}20` }}
              >
                <img src={p.photo} alt="" className="h-full w-full object-cover" />
              </div>
            </div>
          )}

          <SidebarSection title="Contact" color={color}>
            <div className="space-y-0.5">
              <ContactRow icon={<Mail className="size-3.5" />} text={p.email} href={p.email ? `mailto:${p.email}` : undefined} color={color} />
              <ContactRow icon={<Phone className="size-3.5" />} text={p.phone} href={p.phone ? `tel:${p.phone}` : undefined} color={color} />
              {(p.city || p.country) && <ContactRow icon={<MapPin className="size-3.5" />} text={[p.city, p.country].filter(Boolean).join(', ')} color={color} />}
              <ContactRow icon={<LinkIcon className="size-3.5" />} text={p.linkedin} href={p.linkedin ? `https://${p.linkedin}` : undefined} color={color} />
              <ContactRow icon={<Code2 className="size-3.5" />} text={p.github} href={p.github ? `https://${p.github}` : undefined} color={color} />
              <ContactRow icon={<Globe className="size-3.5" />} text={p.website} href={p.website ? `https://${p.website}` : undefined} color={color} />
              <ContactRow icon={<Link2 className="size-3.5" />} text={p.portfolio} href={p.portfolio ? `https://${p.portfolio}` : undefined} color={color} />
            </div>
          </SidebarSection>

          {sidebarSectionOrder.map(s => {
            switch (s.id) {
              case 'skills':
                return data.skills.length > 0 ? (
                  <SidebarSection key="skills" title={s.title} color={color}>
                    <div className="space-y-0.5">
                      {data.skills.map(skill => <SkillBar key={skill.id} name={skill.name} level={skill.level} color={color} />)}
                    </div>
                  </SidebarSection>
                ) : null
              case 'languages':
                return data.languages.length > 0 ? (
                  <SidebarSection key="languages" title={s.title} color={color}>
                    <div className="space-y-0.5">
                      {data.languages.map(l => <LangDots key={l.id} name={l.name} level={l.level} color={color} />)}
                    </div>
                  </SidebarSection>
                ) : null
              case 'certificates':
                return data.certificates.length > 0 ? (
                  <SidebarSection key="certificates" title={s.title} color={color}>
                    <div className="space-y-3">
                      {data.certificates.map(cert => (
                        <div key={cert.id} className="page-break-avoid">
                          <p className="text-[10.5px] font-semibold leading-tight" style={{ color: C.text }}>{cert.name}</p>
                          <p className="text-[9.5px] mt-0.5" style={{ color: C.textMuted }}>{cert.organization}</p>
                          {cert.issueDate && (
                            <p className="text-[9px] mt-0.5 flex items-center gap-1" style={{ color: C.textFaint }}>
                              <Calendar className="size-2.5" />{formatDate(cert.issueDate)}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </SidebarSection>
                ) : null
              default:
                return null
            }
          })}
        </aside>

        {/* Main */}
        <main 
          className="flex-1"
          style={{
            paddingTop: `${marginPx}px`,
            paddingBottom: `${marginPx}px`,
            paddingLeft: `${marginPx * 0.8}px`,
            paddingRight: `${marginPx}px`,
          }}
        >
          <header className="mb-6">
            <h1 className="text-[28px] font-extrabold leading-tight tracking-tight" style={{ color: C.text }}>
              {p.firstName || p.lastName ? `${p.firstName} ${p.lastName}` : 'Your Name'}
            </h1>
            {p.title && <p className="text-[13px] font-medium mt-1 tracking-wide" style={{ color }}>{p.title}</p>}
          </header>

          {mainSectionOrder.map(s => {
            switch (s.id) {
              case 'summary':
                return data.summary ? (
                  <section key="summary" className="mb-6 page-break-avoid">
                    <SectionTitle icon={<Star className="size-3" />} color={color} divider={divider} showIcons={showIcons}>{s.title}</SectionTitle>
                    <p className="text-[11px] leading-relaxed" style={{ color: C.textSecondary }}>{data.summary}</p>
                  </section>
                ) : null
              case 'experience':
                return data.workExperience.length > 0 ? (
                  <section key="experience" className="mb-6">
                    <SectionTitle icon={<Briefcase className="size-3" />} color={color} divider={divider} showIcons={showIcons}>{s.title}</SectionTitle>
                    <div className="space-y-5">
                      {data.workExperience.map(exp => (
                        <div key={exp.id} className="relative pl-5 page-break-avoid">
                          <div className="absolute left-0 top-1.5 h-2 w-2 rounded-full ring-2 ring-white" style={{ backgroundColor: color }} />
                          <div className="absolute left-[3px] top-4 bottom-0 w-px" style={{ backgroundColor: C.border }} />
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="text-[12px] font-bold leading-tight" style={{ color: C.text }}>{exp.position || 'Position'}</h4>
                              <div className="flex items-center gap-1.5 mt-0.5">
                                <Building2 className="size-3" style={{ color: C.textMuted }} />
                                <p className="text-[11px] font-semibold" style={{ color }}>{exp.company || 'Company'}</p>
                                {exp.employmentType && (
                                  <span className="text-[9px] font-medium px-1.5 py-0.5 rounded-full" style={{ backgroundColor: `${color}10`, color }}>
                                    {exp.employmentType}
                                  </span>
                                )}
                              </div>
                            </div>
                            <span className="text-[9.5px] font-medium shrink-0 mt-0.5 px-2 py-1 rounded-md" style={{ backgroundColor: C.bg, color: C.textMuted }}>
                              {formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}
                            </span>
                          </div>
                          {exp.location && <p className="text-[9.5px] mt-1 flex items-center gap-1" style={{ color: C.textFaint }}><MapPin className="size-2.5" />{exp.location}</p>}
                          {exp.description && <p className="text-[10.5px] leading-relaxed mt-2 whitespace-pre-line" style={{ color: C.textSecondary }}>{exp.description}</p>}
                        </div>
                      ))}
                    </div>
                  </section>
                ) : null
              case 'education':
                return data.education.length > 0 ? (
                  <section key="education" className="mb-6">
                    <SectionTitle icon={<GraduationCap className="size-3" />} color={color} divider={divider} showIcons={showIcons}>{s.title}</SectionTitle>
                    <div className="space-y-4">
                      {data.education.map(edu => (
                        <div key={edu.id} className="relative pl-5 page-break-avoid">
                          <div className="absolute left-0 top-1.5 h-2 w-2 rounded-full ring-2 ring-white" style={{ backgroundColor: color }} />
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="text-[12px] font-bold leading-tight" style={{ color: C.text }}>
                                {edu.degree || 'Degree'}{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ''}
                              </h4>
                              <p className="text-[11px] font-semibold mt-0.5" style={{ color }}>{edu.university || 'University'}</p>
                            </div>
                            <span className="text-[9.5px] font-medium shrink-0 mt-0.5 px-2 py-1 rounded-md" style={{ backgroundColor: C.bg, color: C.textMuted }}>
                              {formatDateRange(edu.startDate, edu.endDate)}
                            </span>
                          </div>
                          {edu.grade && <p className="text-[9.5px] mt-1" style={{ color: C.textFaint }}>Grade: {edu.grade}</p>}
                          {edu.description && <p className="text-[10.5px] leading-relaxed mt-2" style={{ color: C.textSecondary }}>{edu.description}</p>}
                        </div>
                      ))}
                    </div>
                  </section>
                ) : null
              case 'projects':
                return data.projects.length > 0 ? (
                  <section key="projects" className="mb-6">
                    <SectionTitle icon={<FolderOpen className="size-3" />} color={color} divider={divider} showIcons={showIcons}>{s.title}</SectionTitle>
                    <div className="space-y-4">
                      {data.projects.map(proj => (
                        <div key={proj.id} className="page-break-avoid">
                          <div className="flex items-start justify-between">
                            <h4 className="text-[12px] font-bold leading-tight" style={{ color: C.text }}>{proj.title || 'Project'}</h4>
                            <div className="flex gap-2 shrink-0">
                              {proj.projectUrl && (
                                <a href={`https://${proj.projectUrl}`} className="text-[9px] font-medium px-2 py-0.5 rounded-full hover:opacity-70" style={{ backgroundColor: `${color}10`, color }}>
                                  Live
                                </a>
                              )}
                              {proj.githubUrl && (
                                <a href={`https://${proj.githubUrl}`} className="text-[9px] font-medium px-2 py-0.5 rounded-full hover:opacity-70" style={{ backgroundColor: `${color}10`, color }}>
                                  Code
                                </a>
                              )}
                            </div>
                          </div>
                          {proj.technologies && <p className="text-[9.5px] font-medium mt-0.5" style={{ color: C.textMuted }}>{proj.technologies}</p>}
                          {proj.description && <p className="text-[10.5px] leading-relaxed mt-1.5" style={{ color: C.textSecondary }}>{proj.description}</p>}
                        </div>
                      ))}
                    </div>
                  </section>
                ) : null
              default:
                // Check custom sections
                const customSec = data.customSections.find(sec => sec.id === s.id)
                return customSec ? (
                  <section key={customSec.id} className="mb-6 page-break-avoid">
                    <SectionTitle icon={<BookOpen className="size-3" />} color={color} divider={divider} showIcons={showIcons}>{customSec.title}</SectionTitle>
                    <p className="text-[10.5px] leading-relaxed whitespace-pre-line" style={{ color: C.textSecondary }}>{customSec.content}</p>
                  </section>
                ) : null
            }
          })}
        </main>
      </div>
    </div>
  )
}
