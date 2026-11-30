'use client'

import { ResumeData } from '@/lib/types'
import { formatDate, formatDateRange } from './utils'
import { cn } from '@/lib/utils'

const C = {
  navy: '#0C1B33',
  navyLight: '#1A2D4D',
  gold: '#B8860B',
  goldLight: '#DAA520',
  goldBg: '#FDF8ED',
  text: '#1A1A1A',
  textSecondary: '#3D3D3D',
  textMuted: '#6B6B6B',
  textFaint: '#9A9A9A',
  border: '#D4D4D4',
  borderLight: '#E8E8E8',
  white: '#FFFFFF',
}

function SectionRule({ color, divider = 'line' }: { color: string; divider?: 'line' | 'dots' | 'none' }) {
  if (divider === 'none') return <div className="mb-4" />
  return (
    <div className="flex items-center gap-0 mb-5 mt-1">
      <div className="h-[2px] w-12" style={{ backgroundColor: color }} />
      {divider === 'line' && (
        <div className="h-[2px] flex-1" style={{ backgroundColor: C.borderLight }} />
      )}
      {divider === 'dots' && (
        <div className="h-0.5 flex-1 border-b border-dashed border-slate-300" />
      )}
    </div>
  )
}

function SidebarLabel({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <div className="mb-3">
      <h3
        className="text-[9.5px] font-bold uppercase tracking-[0.2em]"
        style={{ color: C.navy }}
      >
        {children}
      </h3>
      <div className="mt-1.5 h-[1.5px] w-8" style={{ backgroundColor: color }} />
    </div>
  )
}

function ContactLine({ label, value, href, color }: { label: string; value: string; href?: string; color: string }) {
  if (!value) return null
  const content = (
    <div className="py-1">
      <span className="text-[8px] font-bold uppercase tracking-[0.12em] block" style={{ color: C.textFaint }}>{label}</span>
      <span className="text-[10px] font-medium" style={{ color: C.text }}>{value}</span>
    </div>
  )
  return href ? <a href={href} className="block hover:opacity-70 transition-opacity">{content}</a> : content
}

function SkillPill({ name, color }: { name: string; color: string }) {
  return (
    <span
      className="inline-block text-[9px] font-medium px-2.5 py-1 rounded-sm mr-1.5 mb-1.5"
      style={{ backgroundColor: C.goldBg, color: C.navy, border: `1px solid ${color}30` }}
    >
      {name}
    </span>
  )
}

export function ExecutiveTemplate({ data }: { data: ResumeData }) {
  const p = data.personalInfo
  const color = data.customization.primaryColor || C.gold
  const divider = data.customization.sectionDivider || 'line'

  const fontMap: Record<string, string> = {
    'Inter': 'Inter, system-ui, sans-serif',
    'Roboto': 'Roboto, system-ui, sans-serif',
    'Merriweather': 'Merriweather, Georgia, serif',
    'Playfair Display': '"Playfair Display", Georgia, serif',
    'Source Sans Pro': '"Source Sans Pro", sans-serif',
    'Lato': 'Lato, sans-serif',
  }
  const fontFamily = fontMap[data.customization.fontFamily] || 'Georgia, serif'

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
      {/* ── Header ── */}
      <header
        className="px-10 pt-10 pb-8"
        style={{ backgroundColor: C.navy }}
      >
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h1
              className="text-[30px] font-light leading-tight tracking-wide text-white"
              style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
            >
              {p.firstName || p.lastName ? `${p.firstName} ${p.lastName}` : 'Your Name'}
            </h1>
            {p.title && (
              <p
                className="text-[13px] font-normal mt-2 tracking-[0.08em] uppercase"
                style={{ color: color }}
              >
                {p.title}
              </p>
            )}
          </div>
          {p.photo && (
            <div
              className="h-20 w-20 overflow-hidden rounded-full shrink-0 ml-6"
              style={{ border: `2px solid ${color}` }}
            >
              <img src={p.photo} alt="" className="h-full w-full object-cover" />
            </div>
          )}
        </div>

        {/* Contact strip */}
        <div
          className="mt-6 pt-4 flex flex-wrap gap-x-6 gap-y-2"
          style={{ borderTop: `1px solid rgba(255,255,255,0.15)` }}
        >
          {p.email && (
            <a href={`mailto:${p.email}`} className="text-[10px] text-white/70 hover:text-white transition-colors">
              {p.email}
            </a>
          )}
          {p.phone && (
            <a href={`tel:${p.phone}`} className="text-[10px] text-white/70 hover:text-white transition-colors">
              {p.phone}
            </a>
          )}
          {(p.city || p.country) && (
            <span className="text-[10px] text-white/70">
              {[p.city, p.country].filter(Boolean).join(', ')}
            </span>
          )}
          {p.linkedin && (
            <a href={`https://${p.linkedin}`} className="text-[10px] text-white/70 hover:text-white transition-colors">
              {p.linkedin}
            </a>
          )}
          {p.github && (
            <a href={`https://${p.github}`} className="text-[10px] text-white/70 hover:text-white transition-colors">
              {p.github}
            </a>
          )}
          {p.website && (
            <a href={`https://${p.website}`} className="text-[10px] text-white/70 hover:text-white transition-colors">
              {p.website}
            </a>
          )}
        </div>
      </header>

      <div 
        className="flex"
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
                    <h2
                      className="text-[12px] font-bold uppercase tracking-[0.16em] mb-1"
                      style={{ color: C.navy }}
                    >
                      {s.title}
                    </h2>
                    <SectionRule color={color} divider={divider} />
                    <p
                      className="text-[11px] leading-[1.8]"
                      style={{ color: C.textSecondary }}
                    >
                      {data.summary}
                    </p>
                  </section>
                ) : null
              case 'experience':
                return data.workExperience.length > 0 ? (
                  <section key="experience" className="mb-7">
                    <h2
                      className="text-[12px] font-bold uppercase tracking-[0.16em] mb-1"
                      style={{ color: C.navy }}
                    >
                      {s.title}
                    </h2>
                    <SectionRule color={color} divider={divider} />
                    <div className="space-y-6">
                      {data.workExperience.map(exp => (
                        <div key={exp.id} className="page-break-avoid">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h3
                                className="text-[13px] font-bold leading-tight"
                                style={{ color: C.navy }}
                              >
                                {exp.position || 'Position'}
                              </h3>
                              <div className="flex items-center gap-2 mt-1">
                                <span
                                  className="text-[11px] font-semibold"
                                  style={{ color: C.text }}
                                >
                                  {exp.company || 'Company'}
                                </span>
                                {exp.location && (
                                  <span className="text-[9.5px]" style={{ color: C.textFaint }}>
                                    | {exp.location}
                                  </span>
                                )}
                                {exp.employmentType && (
                                  <span
                                    className="text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm"
                                    style={{ backgroundColor: C.goldBg, color: C.navy }}
                                  >
                                    {exp.employmentType}
                                  </span>
                                )}
                              </div>
                            </div>
                            <span
                              className="text-[10px] font-medium shrink-0 ml-4 px-3 py-1 rounded-sm"
                              style={{ backgroundColor: C.borderLight, color: C.textMuted }}
                            >
                              {formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}
                            </span>
                          </div>
                          {exp.description && (
                            <p
                              className="text-[10.5px] leading-[1.8] mt-3 whitespace-pre-line"
                              style={{ color: C.textSecondary }}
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
                    <h2
                      className="text-[12px] font-bold uppercase tracking-[0.16em] mb-1"
                      style={{ color: C.navy }}
                    >
                      {s.title}
                    </h2>
                    <SectionRule color={color} divider={divider} />
                    <div className="space-y-4">
                      {data.education.map(edu => (
                        <div key={edu.id} className="page-break-avoid">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3
                                className="text-[12px] font-bold leading-tight"
                                style={{ color: C.navy }}
                              >
                                {edu.degree || 'Degree'}{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ''}
                              </h3>
                              <p className="text-[11px] font-medium mt-0.5" style={{ color: C.text }}>
                                {edu.university || 'University'}
                              </p>
                            </div>
                            <span
                              className="text-[10px] font-medium shrink-0 ml-4 px-3 py-1 rounded-sm"
                              style={{ backgroundColor: C.borderLight, color: C.textMuted }}
                            >
                              {formatDateRange(edu.startDate, edu.endDate)}
                            </span>
                          </div>
                          {edu.grade && (
                            <p className="text-[10px] mt-1" style={{ color: C.textFaint }}>
                              Grade: {edu.grade}
                            </p>
                          )}
                          {edu.description && (
                            <p className="text-[10.5px] leading-[1.8] mt-2" style={{ color: C.textSecondary }}>
                              {edu.description}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>
                ) : null
              case 'projects':
                return data.projects.length > 0 ? (
                  <section key="projects" className="mb-7">
                    <h2
                      className="text-[12px] font-bold uppercase tracking-[0.16em] mb-1"
                      style={{ color: C.navy }}
                    >
                      {s.title}
                    </h2>
                    <SectionRule color={color} divider={divider} />
                    <div className="space-y-4">
                      {data.projects.map(proj => (
                        <div key={proj.id} className="page-break-avoid">
                          <div className="flex items-start justify-between">
                            <h3
                              className="text-[12px] font-bold leading-tight"
                              style={{ color: C.navy }}
                            >
                              {proj.title || 'Project'}
                            </h3>
                            <div className="flex gap-2 shrink-0 ml-4">
                              {proj.projectUrl && (
                                <a
                                  href={`https://${proj.projectUrl}`}
                                  className="text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm hover:opacity-70"
                                  style={{ backgroundColor: C.goldBg, color: C.navy }}
                                >
                                  Live
                                </a>
                              )}
                              {proj.githubUrl && (
                                <a
                                  href={`https://${proj.githubUrl}`}
                                  className="text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm hover:opacity-70"
                                  style={{ backgroundColor: C.goldBg, color: C.navy }}
                                >
                                  Code
                                </a>
                              )}
                            </div>
                          </div>
                          {proj.technologies && (
                            <p className="text-[9.5px] font-medium mt-0.5" style={{ color: C.textMuted }}>
                              {proj.technologies}
                            </p>
                          )}
                          {proj.description && (
                            <p className="text-[10.5px] leading-[1.8] mt-1.5" style={{ color: C.textSecondary }}>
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
                    <h2
                      className="text-[12px] font-bold uppercase tracking-[0.16em] mb-1"
                      style={{ color: C.navy }}
                    >
                      {customSec.title}
                    </h2>
                    <SectionRule color={color} divider={divider} />
                    <p
                      className="text-[10.5px] leading-[1.8] whitespace-pre-line text-justify"
                      style={{ color: C.textSecondary }}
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
          className="w-[180px] shrink-0" 
          style={{ 
            borderLeft: `1px solid ${C.borderLight}`,
            paddingLeft: `${marginPx * 0.6}px`
          }}
        >
          {sidebarSectionOrder.map(s => {
            switch (s.id) {
              case 'skills':
                return data.skills.length > 0 ? (
                  <section key="skills" className="mb-6 page-break-avoid">
                    <SidebarLabel color={color}>{s.title}</SidebarLabel>
                    <div className="flex flex-wrap">
                      {data.skills.map(skill => (
                        <SkillPill key={skill.id} name={skill.name} color={color} />
                      ))}
                    </div>
                  </section>
                ) : null
              case 'languages':
                return data.languages.length > 0 ? (
                  <section key="languages" className="mb-6 page-break-avoid">
                    <SidebarLabel color={color}>{s.title}</SidebarLabel>
                    <div className="space-y-2">
                      {data.languages.map(l => (
                        <div key={l.id}>
                          <span className="text-[10px] font-semibold block" style={{ color: C.text }}>{l.name}</span>
                          <span className="text-[9px]" style={{ color: C.textFaint }}>{l.level}</span>
                        </div>
                      ))}
                    </div>
                  </section>
                ) : null
              case 'certificates':
                return data.certificates.length > 0 ? (
                  <section key="certificates" className="mb-6 page-break-avoid">
                    <SidebarLabel color={color}>{s.title}</SidebarLabel>
                    <div className="space-y-3">
                      {data.certificates.map(cert => (
                        <div key={cert.id}>
                          <p className="text-[10px] font-semibold leading-tight" style={{ color: C.text }}>
                            {cert.name}
                          </p>
                          <p className="text-[9px] mt-0.5" style={{ color: C.textMuted }}>
                            {cert.organization}
                          </p>
                          {cert.issueDate && (
                            <p className="text-[8px] mt-0.5 flex items-center gap-1" style={{ color: C.textFaint }}>
                              {formatDate(cert.issueDate)}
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
