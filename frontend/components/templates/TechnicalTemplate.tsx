'use client'

import { ResumeData } from '@/lib/types'
import { formatDate, formatDateRange } from './utils'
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
  Terminal,
  GitBranch,
} from 'lucide-react'

const C = {
  ink: '#FFFFFF',
  dark: '#F8FAFC',
  slate: '#E2E8F0',
  text: '#0F172A',
  textSecondary: '#334155',
  textMuted: '#64748B',
  border: '#E2E8F0',
  borderLight: '#F1F5F9',
  blue: '#2563EB',
  blueMuted: '#1D4ED8',
  blueBg: '#EFF6FF',
  green: '#16A34A',
  greenBg: '#DCFCE7',
  purple: '#7C3AED',
  purpleBg: '#F3E8FF',
  white: '#FFFFFF',
}

const MONO = '"SF Mono", "Cascadia Code", "Fira Code", "JetBrains Mono", Consolas, monospace'

function SectionTitle({ children, icon, color, divider = 'line', showIcons = true }: { children: React.ReactNode; icon?: React.ReactNode; color: string; divider?: 'line' | 'dots' | 'none'; showIcons?: boolean }) {
  return (
    <div className="flex items-center gap-2.5 mb-4">
      {icon && showIcons && (
        <div
          className="flex h-6 w-6 items-center justify-center rounded-md shrink-0"
          style={{ backgroundColor: `${color}15`, color }}
        >
          {icon}
        </div>
      )}
      <h2
        className="text-[10.5px] font-bold uppercase tracking-[0.16em]"
        style={{ fontFamily: MONO, color: C.text }}
      >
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

function TechBadge({ name, color = C.blue }: { name: string; color?: string }) {
  return (
    <span
      className="inline-block text-[9px] font-medium px-2.5 py-1 rounded-md mr-1.5 mb-1.5"
      style={{ fontFamily: MONO, backgroundColor: `${color}12`, color, border: `1px solid ${color}25` }}
    >
      {name}
    </span>
  )
}

function ContactRow({ icon, text, href, color }: { icon: React.ReactNode; text: string; href?: string; color: string }) {
  if (!text) return null
  const row = (
    <div className="flex items-center gap-2 py-1.5">
      <span style={{ color }} className="shrink-0">{icon}</span>
      <span className="text-[10px] leading-tight" style={{ fontFamily: MONO, color: C.textSecondary }}>
        {text}
      </span>
    </div>
  )
  return href ? <a href={href} className="block hover:opacity-80 transition-opacity">{row}</a> : row
}

function SkillMatrix({ skills, color }: { skills: { id?: string; name: string; level: string }[]; color: string }) {
  const levelMap: Record<string, { bars: number; label: string }> = {
    Beginner: { bars: 1, label: 'novice' },
    Intermediate: { bars: 2, label: 'familiar' },
    Advanced: { bars: 3, label: 'proficient' },
    Expert: { bars: 4, label: 'expert' },
  }

  return (
    <div className="space-y-2">
      {skills.map(s => {
        const { bars, label } = levelMap[s.level] || { bars: 2, label: 'familiar' }
        return (
          <div key={s.id} className="flex items-center justify-between text-[9.5px]">
            <span className="font-semibold truncate max-w-[100px]" style={{ fontFamily: MONO, color: C.text }}>{s.name}</span>
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-[8px]" style={{ fontFamily: MONO, color: C.textMuted }}>{label}</span>
              <div className="flex gap-0.5">
                {[1, 2, 3, 4].map(idx => (
                  <div
                    key={idx}
                    className="h-1 w-2 rounded-sm"
                    style={{ backgroundColor: idx <= bars ? color : C.slate }}
                  />
                ))}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function TechnicalTemplate({ data }: { data: ResumeData }) {
  const p = data.personalInfo
  const color = data.customization.primaryColor || C.blue
  const divider = data.customization.sectionDivider || 'line'
  const showIcons = data.customization.showIcons !== false
  const marginPx = (data.customization.margins ?? 1) * 36

  const sidebarSectionOrder = data.sections
    .filter(s => s.enabled)
    .filter(s => ['skills', 'languages', 'certificates'].includes(s.id))

  const mainSectionOrder = data.sections
    .filter(s => s.enabled)
    .filter(s => ['summary', 'experience', 'education', 'projects'].includes(s.id) || s.type === 'custom')

  const fontMap: Record<string, string> = {
    'Inter': 'Inter, system-ui, sans-serif',
    'Roboto': 'Roboto, system-ui, sans-serif',
    'Merriweather': 'Merriweather, Georgia, serif',
    'Playfair Display': '"Playfair Display", Georgia, serif',
    'Source Sans Pro': '"Source Sans Pro", sans-serif',
    'Lato': 'Lato, sans-serif',
  }
  const fontFamily = fontMap[data.customization.fontFamily] || MONO

  return (
    <div 
      className="min-h-[297mm] bg-white text-slate-800"
      style={{ 
        fontFamily, 
        fontSize: `${data.customization.fontSize}px`, 
        lineHeight: data.customization.spacing 
      }}
    >
      {/* ── Header ── */}
      <header
        className="px-10 pt-10 pb-8"
        style={{ borderBottom: `1px solid ${C.border}` }}
      >
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <Terminal className="size-4" style={{ color }} />
              <span
                className="text-[10px] uppercase tracking-[0.2em]"
                style={{ fontFamily: MONO, color: C.textMuted }}
              >
                // developer profile
              </span>
            </div>
            <h1
              className="text-[28px] font-bold leading-tight"
              style={{ fontFamily: MONO, color: C.text }}
            >
              {p.firstName || p.lastName ? `${p.firstName} ${p.lastName}` : 'your_name'}
            </h1>
            {p.title && (
              <p
                className="text-[13px] font-medium mt-1.5"
                style={{ fontFamily: MONO, color }}
              >
                {p.title}
              </p>
            )}
          </div>
          {p.photo && (
            <div
              className="h-18 w-18 overflow-hidden rounded-xl shrink-0 ml-6"
              style={{ border: `2px solid ${C.border}` }}
            >
              <img src={p.photo} alt="" className="h-full w-full object-cover" />
            </div>
          )}
        </div>

        {/* Contact strip */}
        <div
          className="mt-5 pt-4 flex flex-wrap gap-x-5 gap-y-2"
          style={{ borderTop: `1px solid ${C.border}` }}
        >
          {p.email && (
            <a href={`mailto:${p.email}`} className="text-[9.5px] hover:underline transition-colors" style={{ fontFamily: MONO, color: C.textSecondary }}>
              <span style={{ color: C.textMuted }}>email:</span> {p.email}
            </a>
          )}
          {p.phone && (
            <a href={`tel:${p.phone}`} className="text-[9.5px] hover:underline transition-colors" style={{ fontFamily: MONO, color: C.textSecondary }}>
              <span style={{ color: C.textMuted }}>tel:</span> {p.phone}
            </a>
          )}
          {(p.city || p.country) && (
            <span className="text-[9.5px]" style={{ fontFamily: MONO, color: C.textSecondary }}>
              <span style={{ color: C.textMuted }}>loc:</span> {[p.city, p.country].filter(Boolean).join(', ')}
            </span>
          )}
          {p.linkedin && (
            <a href={`https://${p.linkedin}`} className="text-[9.5px] hover:underline transition-colors" style={{ fontFamily: MONO, color: C.textSecondary }}>
              <span style={{ color: C.textMuted }}>linkedin:</span> {p.linkedin}
            </a>
          )}
          {p.github && (
            <a href={`https://${p.github}`} className="text-[9.5px] hover:underline transition-colors" style={{ fontFamily: MONO, color: C.textSecondary }}>
              <span style={{ color: C.textMuted }}>github:</span> {p.github}
            </a>
          )}
          {p.website && (
            <a href={`https://${p.website}`} className="text-[9.5px] hover:underline transition-colors" style={{ fontFamily: MONO, color: C.textSecondary }}>
              <span style={{ color: C.textMuted }}>web:</span> {p.website}
            </a>
          )}
        </div>
      </header>

      <div 
        className="flex gap-8"
        style={{
          paddingLeft: `${marginPx}px`,
          paddingRight: `${marginPx}px`,
          paddingTop: `${marginPx * 0.8}px`,
          paddingBottom: `${marginPx * 0.8}px`,
        }}
      >
        {/* ── Main Content ── */}
        <main 
          className="flex-1"
          style={{
            paddingRight: `${marginPx * 0.8}px`
          }}
        >
          {mainSectionOrder.map(s => {
            switch (s.id) {
              case 'summary':
                return data.summary ? (
                  <section key="summary" className="mb-7 page-break-avoid">
                    <SectionTitle icon={<Star className="size-3" />} color={color} divider={divider} showIcons={showIcons}>{s.title}</SectionTitle>
                    <p
                      className="text-[10.5px] leading-[1.9] pl-8"
                      style={{ fontFamily: MONO, color: C.textSecondary }}
                    >
                      {data.summary}
                    </p>
                  </section>
                ) : null
              case 'experience':
                return data.workExperience.length > 0 ? (
                  <section key="experience" className="mb-7">
                    <SectionTitle icon={<Briefcase className="size-3" />} color={color} divider={divider} showIcons={showIcons}>{s.title}</SectionTitle>
                    <div className="space-y-6 pl-8">
                      {data.workExperience.map(exp => (
                        <div key={exp.id} className="page-break-avoid">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3
                                className="text-[12px] font-bold leading-tight"
                                style={{ fontFamily: MONO, color: C.text }}
                              >
                                {exp.position || 'position'}
                              </h3>
                              <div className="flex items-center gap-2 mt-0.5">
                                <span className="text-[11px] font-semibold" style={{ fontFamily: MONO, color }}>
                                  {exp.company || 'company'}
                                </span>
                                {exp.employmentType && (
                                  <span
                                    className="text-[8px] uppercase tracking-wider px-2 py-0.5 rounded-md"
                                    style={{ fontFamily: MONO, backgroundColor: `${color}15`, color, border: `1px solid ${color}25` }}
                                  >
                                    {exp.employmentType}
                                  </span>
                                )}
                              </div>
                            </div>
                            <span
                              className="text-[9px] shrink-0 ml-4 px-2.5 py-1 rounded-md"
                              style={{ fontFamily: MONO, backgroundColor: C.slate, color: C.textMuted }}
                            >
                              {formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}
                            </span>
                          </div>
                          {exp.location && (
                            <p className="text-[9px] mt-1" style={{ fontFamily: MONO, color: C.textMuted }}>
                              <MapPin className="size-2.5 inline mr-1" />{exp.location}
                            </p>
                          )}
                          {exp.description && (
                            <p
                              className="text-[10px] leading-[1.9] mt-2 whitespace-pre-line"
                              style={{ fontFamily: MONO, color: C.textSecondary }}
                            >
                              {exp.description}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>
                ) : null
              case 'education':
                return data.education.length > 0 ? (
                  <section key="education" className="mb-7">
                    <SectionTitle icon={<GraduationCap className="size-3" />} color={color} divider={divider} showIcons={showIcons}>{s.title}</SectionTitle>
                    <div className="space-y-4 pl-8">
                      {data.education.map(edu => (
                        <div key={edu.id} className="page-break-avoid">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="text-[12px] font-bold leading-tight" style={{ fontFamily: MONO, color: C.text }}>
                                {edu.degree || 'degree'}{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ''}
                              </h3>
                              <p className="text-[11px] font-medium mt-0.5" style={{ fontFamily: MONO, color }}>
                                {edu.university || 'university'}
                              </p>
                            </div>
                            <span
                              className="text-[9px] shrink-0 ml-4 px-2.5 py-1 rounded-md"
                              style={{ fontFamily: MONO, backgroundColor: C.slate, color: C.textMuted }}
                            >
                              {formatDateRange(edu.startDate, edu.endDate)}
                            </span>
                          </div>
                          {edu.grade && <p className="text-[9px] mt-1" style={{ fontFamily: MONO, color: C.textMuted }}>gpa: {edu.grade}</p>}
                          {edu.description && <p className="text-[10px] leading-[1.9] mt-2" style={{ fontFamily: MONO, color: C.textSecondary }}>{edu.description}</p>}
                        </div>
                      ))}
                    </div>
                  </section>
                ) : null
              case 'projects':
                return data.projects.length > 0 ? (
                  <section key="projects" className="mb-7">
                    <SectionTitle icon={<FolderOpen className="size-3" />} color={color} divider={divider} showIcons={showIcons}>{s.title}</SectionTitle>
                    <div className="space-y-4 pl-8">
                      {data.projects.map(proj => (
                        <div
                          key={proj.id}
                          className="p-4 rounded-xl page-break-avoid"
                          style={{ backgroundColor: C.dark, border: `1px solid ${C.border}` }}
                        >
                          <div className="flex items-start justify-between">
                            <h3 className="text-[12px] font-bold" style={{ fontFamily: MONO, color: C.text }}>
                              <span style={{ color: C.textMuted }}>$</span> {proj.title || 'project'}
                            </h3>
                            <div className="flex gap-2 shrink-0 ml-3">
                              {proj.projectUrl && (
                                <a href={`https://${proj.projectUrl}`} className="text-[8px] font-bold uppercase tracking-wider px-3 py-1 rounded-md hover:opacity-80 transition-opacity"
                                  style={{ fontFamily: MONO, backgroundColor: `${color}20`, color, border: `1px solid ${color}30` }}>
                                  demo
                                </a>
                              )}
                              {proj.githubUrl && (
                                <a href={`https://${proj.githubUrl}`} className="text-[8px] font-bold uppercase tracking-wider px-3 py-1 rounded-md hover:opacity-80 transition-opacity"
                                  style={{ fontFamily: MONO, backgroundColor: `${C.green}15`, color: C.green, border: `1px solid ${C.green}30` }}>
                                  repo
                                </a>
                              )}
                            </div>
                          </div>
                          {proj.technologies && (
                            <div className="flex flex-wrap gap-1.5 mt-2.5">
                              {proj.technologies.split(',').map((t, i) => (
                                <span key={i} className="text-[8px] font-medium px-2 py-0.5 rounded-md"
                                  style={{ fontFamily: MONO, backgroundColor: `${C.purple}12`, color: C.purple, border: `1px solid ${C.purple}20` }}>
                                  {t.trim()}
                                </span>
                              ))}
                            </div>
                          )}
                          {proj.description && (
                            <p className="text-[10px] leading-[1.9] mt-2.5" style={{ fontFamily: MONO, color: C.textSecondary }}>
                              {proj.description}
                            </p>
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
                    <SectionTitle icon={<GitBranch className="size-3" />} color={color} divider={divider} showIcons={showIcons}>{customSec.title}</SectionTitle>
                    <p
                      className="text-[10px] leading-[1.9] pl-8 whitespace-pre-line text-justify"
                      style={{ fontFamily: MONO, color: C.textSecondary }}
                    >
                      {customSec.content}
                    </p>
                  </section>
                ) : null
            }
          })}
        </main>

        {/* ── Right Sidebar ── */}
        <aside 
          className="w-[200px] shrink-0" 
          style={{ 
            borderLeft: `1px solid ${C.border}`,
            paddingLeft: `${marginPx * 0.6}px`
          }}
        >
          {sidebarSectionOrder.map(s => {
            switch (s.id) {
              case 'skills':
                return data.skills.length > 0 ? (
                  <div key="skills">
                    <section className="mb-6 page-break-avoid">
                      <h3
                        className="text-[9.5px] font-bold uppercase tracking-[0.16em] mb-3"
                        style={{ fontFamily: MONO, color: C.textMuted }}
                      >
                        <span style={{ color }}>/</span> matrix
                      </h3>
                      <SkillMatrix skills={data.skills} color={color} />
                    </section>
                    <section className="mb-6 page-break-avoid">
                      <h3
                        className="text-[9.5px] font-bold uppercase tracking-[0.16em] mb-3"
                        style={{ fontFamily: MONO, color: C.textMuted }}
                      >
                        <span style={{ color }}>/</span> tech_stack
                      </h3>
                      <div className="flex flex-wrap">
                        {data.skills.map(skill => (
                          <TechBadge key={skill.id} name={skill.name} color={color} />
                        ))}
                      </div>
                    </section>
                  </div>
                ) : null
              case 'languages':
                return data.languages.length > 0 ? (
                  <section key="languages" className="mb-6 page-break-avoid">
                    <h3
                      className="text-[9.5px] font-bold uppercase tracking-[0.16em] mb-3"
                      style={{ fontFamily: MONO, color: C.textMuted }}
                    >
                      <span style={{ color }}>/</span> languages
                    </h3>
                    <div className="space-y-2">
                      {data.languages.map(l => (
                        <div key={l.id} className="flex items-center justify-between">
                          <span className="text-[10px] font-medium" style={{ fontFamily: MONO, color: C.text }}>{l.name}</span>
                          <span className="text-[8.5px]" style={{ fontFamily: MONO, color: C.textMuted }}>{l.level}</span>
                        </div>
                      ))}
                    </div>
                  </section>
                ) : null
              case 'certificates':
                return data.certificates.length > 0 ? (
                  <section key="certificates" className="mb-6 page-break-avoid">
                    <h3
                      className="text-[9.5px] font-bold uppercase tracking-[0.16em] mb-3"
                      style={{ fontFamily: MONO, color: C.textMuted }}
                    >
                      <span style={{ color }}>/</span> certs
                    </h3>
                    <div className="space-y-3">
                      {data.certificates.map(cert => (
                        <div
                          key={cert.id}
                          className="p-2.5 rounded-lg"
                          style={{ backgroundColor: C.dark, border: `1px solid ${C.border}` }}
                        >
                          <p className="text-[10px] font-bold leading-tight" style={{ fontFamily: MONO, color: C.text }}>
                            {cert.name}
                          </p>
                          <p className="text-[9px] mt-0.5" style={{ fontFamily: MONO, color: C.textMuted }}>
                            {cert.organization}
                          </p>
                          {cert.issueDate && (
                            <p className="text-[8px] mt-1" style={{ fontFamily: MONO, color: C.textMuted }}>
                              <Calendar className="size-2 inline mr-1" />{formatDate(cert.issueDate)}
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
