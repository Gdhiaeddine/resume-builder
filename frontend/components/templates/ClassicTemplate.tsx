'use client'

import { ResumeData } from '@/lib/types'
import { formatDate, formatDateRange } from './utils'

const C = {
  black: '#111111',
  dark: '#1C1C1C',
  body: '#2A2A2A',
  muted: '#555555',
  faint: '#888888',
  rule: '#BBBBBB',
  lightRule: '#E0E0E0',
  bg: '#FAFAFA',
}

const SERIF = 'Georgia, "Times New Roman", "DejaVu Serif", serif'
const SANS = 'system-ui, -apple-system, "Segoe UI", sans-serif'

function ThinRule({ color = C.rule }: { color?: string }) {
  return <div className="h-px w-full my-3" style={{ backgroundColor: color }} />
}

function SectionTitle({ children, divider = 'line' }: { children: React.ReactNode; divider?: 'line' | 'dots' | 'none' }) {
  return (
    <div className="mb-2">
      <h2
        className="text-[12px] uppercase tracking-[0.2em] font-normal"
        style={{ fontFamily: SANS, color: C.black }}
      >
        {children}
      </h2>
      {divider === 'line' && <ThinRule />}
      {divider === 'dots' && <div className="h-0.5 border-b border-dashed border-slate-400 w-full my-3" />}
      {divider === 'none' && <div className="h-2" />}
    </div>
  )
}

function ContactPair({ label, value, href }: { label: string; value: string; href?: string }) {
  if (!value) return null
  const text = (
    <span style={{ fontFamily: SANS, fontSize: '10px', color: C.body }}>
      <span style={{ color: C.muted }}>{label}:</span> {value}
    </span>
  )
  return (
    <span className="inline-block mr-5 mb-1">
      {href ? <a href={href} className="hover:underline">{text}</a> : text}
    </span>
  )
}

export function ClassicTemplate({ data }: { data: ResumeData }) {
  const p = data.personalInfo
  const color = data.customization.primaryColor || '#111111'
  const divider = data.customization.sectionDivider || 'line'
  const marginPx = (data.customization.margins ?? 1) * 36

  const fontMap: Record<string, string> = {
    'Inter': 'Inter, system-ui, sans-serif',
    'Roboto': 'Roboto, system-ui, sans-serif',
    'Merriweather': 'Merriweather, Georgia, serif',
    'Playfair Display': '"Playfair Display", Georgia, serif',
    'Source Sans Pro': '"Source Sans Pro", sans-serif',
    'Lato': 'Lato, sans-serif',
  }
  const fontFamily = fontMap[data.customization.fontFamily] || SERIF

  const activeSections = data.sections
    .filter(s => s.enabled)
    .filter(s => ['summary', 'experience', 'education', 'skills', 'languages', 'projects', 'certificates'].includes(s.id) || s.type === 'custom')

  return (
    <div
      className="min-h-[297mm] bg-white text-slate-800"
      style={{ 
        fontFamily, 
        fontSize: `${data.customization.fontSize}px`, 
        lineHeight: data.customization.spacing,
        padding: `${marginPx}px`
      }}
    >
      {/* ── Header ── */}
      <header className="text-center mb-6">
        <h1
          className="text-[30px] font-normal leading-tight tracking-wide"
          style={{ fontFamily: fontFamily, color: C.black, letterSpacing: '0.04em' }}
        >
          {p.firstName || p.lastName ? `${p.firstName} ${p.lastName}` : 'Your Name'}
        </h1>
        {p.title && (
          <p
            className="text-[13px] font-normal mt-1.5 italic"
            style={{ fontFamily: fontFamily, color: C.muted }}
          >
            {p.title}
          </p>
        )}

        {/* Contact row */}
        <div className="mt-4 flex flex-wrap justify-center gap-y-1">
          <ContactPair label="Email" value={p.email} href={p.email ? `mailto:${p.email}` : undefined} />
          <ContactPair label="Phone" value={p.phone} href={p.phone ? `tel:${p.phone}` : undefined} />
          {(p.city || p.country) && <ContactPair label="Address" value={[p.city, p.country].filter(Boolean).join(', ')} />}
          {p.linkedin && <ContactPair label="LinkedIn" value={p.linkedin} href={`https://${p.linkedin}`} />}
          {p.github && <ContactPair label="GitHub" value={p.github} href={`https://${p.github}`} />}
          {p.website && <ContactPair label="Website" value={p.website} href={`https://${p.website}`} />}
          {p.portfolio && <ContactPair label="Portfolio" value={p.portfolio} href={`https://${p.portfolio}`} />}
        </div>
      </header>

      <ThinRule color={C.black} />

      {activeSections.map(s => {
        switch (s.id) {
          case 'summary':
            return data.summary ? (
              <section key="summary" className="mb-6 page-break-avoid">
                <SectionTitle divider={divider}>{s.title}</SectionTitle>
                <p className="text-[11px] leading-[1.9]" style={{ fontFamily: fontFamily }}>
                  {data.summary}
                </p>
              </section>
            ) : null
          case 'experience':
            return data.workExperience.length > 0 ? (
              <section key="experience" className="mb-6">
                <SectionTitle divider={divider}>{s.title}</SectionTitle>
                <div className="space-y-5">
                  {data.workExperience.map(exp => (
                    <div key={exp.id} className="page-break-avoid">
                      <div className="flex items-baseline justify-between">
                        <h3 className="text-[12.5px] font-bold" style={{ fontFamily: fontFamily, color: C.black }}>
                          {exp.position || 'Position'}
                        </h3>
                        <span className="text-[10px] shrink-0 ml-4" style={{ fontFamily: SANS, color: C.faint }}>
                          {formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}
                        </span>
                      </div>
                      <p className="text-[11px] mt-0.5 italic" style={{ fontFamily: fontFamily, color: C.muted }}>
                        {exp.company || 'Company'}{exp.location ? `, ${exp.location}` : ''}
                        {exp.employmentType ? ` — ${exp.employmentType}` : ''}
                      </p>
                      {exp.description && (
                        <p className="text-[10.5px] leading-[1.9] mt-2 whitespace-pre-line" style={{ fontFamily: fontFamily }}>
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
              <section key="education" className="mb-6">
                <SectionTitle divider={divider}>{s.title}</SectionTitle>
                <div className="space-y-4">
                  {data.education.map(edu => (
                    <div key={edu.id} className="page-break-avoid">
                      <div className="flex items-baseline justify-between">
                        <h3 className="text-[12.5px] font-bold" style={{ fontFamily: fontFamily, color: C.black }}>
                          {edu.degree || 'Degree'}{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ''}
                        </h3>
                        <span className="text-[10px] shrink-0 ml-4" style={{ fontFamily: SANS, color: C.faint }}>
                          {formatDateRange(edu.startDate, edu.endDate)}
                        </span>
                      </div>
                      <p className="text-[11px] mt-0.5 italic" style={{ fontFamily: fontFamily, color: C.muted }}>
                        {edu.university || 'University'}
                        {edu.grade ? ` — GPA: ${edu.grade}` : ''}
                      </p>
                      {edu.description && (
                        <p className="text-[10.5px] leading-[1.9] mt-2" style={{ fontFamily: fontFamily }}>
                          {edu.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            ) : null
          case 'skills':
            return data.skills.length > 0 ? (
              <section key="skills" className="mb-6 page-break-avoid">
                <SectionTitle divider={divider}>{s.title}</SectionTitle>
                <p className="text-[10.5px] leading-[1.9]" style={{ fontFamily: fontFamily }}>
                  {data.skills.map(skill => skill.name).join(' · ')}
                </p>
              </section>
            ) : null
          case 'languages':
            return data.languages.length > 0 ? (
              <section key="languages" className="mb-6 page-break-avoid">
                <SectionTitle divider={divider}>{s.title}</SectionTitle>
                <p className="text-[10.5px] leading-[1.9]" style={{ fontFamily: fontFamily }}>
                  {data.languages.map(l => `${l.name} (${l.level})`).join(' · ')}
                </p>
              </section>
            ) : null
          case 'projects':
            return data.projects.length > 0 ? (
              <section key="projects" className="mb-6">
                <SectionTitle divider={divider}>{s.title}</SectionTitle>
                <div className="space-y-4">
                  {data.projects.map(proj => (
                    <div key={proj.id} className="page-break-avoid">
                      <div className="flex items-start justify-between">
                        <h3 className="text-[12.5px] font-bold" style={{ fontFamily: fontFamily, color: C.black }}>{proj.title || 'Project'}</h3>
                        <div className="flex gap-3 shrink-0 ml-4">
                          {proj.projectUrl && (
                            <a href={`https://${proj.projectUrl}`} className="text-[9.5px] hover:underline" style={{ fontFamily: SANS, color: C.muted }}>
                              Live ↗
                            </a>
                          )}
                          {proj.githubUrl && (
                            <a href={`https://${proj.githubUrl}`} className="text-[9.5px] hover:underline" style={{ fontFamily: SANS, color: C.muted }}>
                              Source Code ↗
                            </a>
                          )}
                        </div>
                      </div>
                      {proj.technologies && (
                        <p className="text-[10px] mt-0.5 italic" style={{ fontFamily: fontFamily, color: C.faint }}>
                          {proj.technologies}
                        </p>
                      )}
                      {proj.description && (
                        <p className="text-[10.5px] leading-[1.9] mt-1" style={{ fontFamily: fontFamily }}>{proj.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            ) : null
          case 'certificates':
            return data.certificates.length > 0 ? (
              <section key="certificates" className="mb-6">
                <SectionTitle divider={divider}>{s.title}</SectionTitle>
                <div className="space-y-2">
                  {data.certificates.map(cert => (
                    <div key={cert.id} className="flex items-baseline justify-between page-break-avoid">
                      <div>
                        <span className="text-[11px] font-bold" style={{ fontFamily: fontFamily, color: C.black }}>{cert.name}</span>
                        <span className="text-[10px] ml-2 italic" style={{ fontFamily: fontFamily, color: C.muted }}>{cert.organization}</span>
                      </div>
                      {cert.issueDate && (
                        <span className="text-[10px] shrink-0 ml-4" style={{ fontFamily: SANS, color: C.faint }}>{formatDate(cert.issueDate)}</span>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            ) : null
          default:
            const customSec = data.customSections.find(sec => sec.id === s.id)
            return customSec ? (
              <section key={customSec.id} className="mb-6 page-break-avoid">
                <SectionTitle divider={divider}>{customSec.title}</SectionTitle>
                <p className="text-[10.5px] leading-[1.9] whitespace-pre-line" style={{ fontFamily: fontFamily }}>
                  {customSec.content}
                </p>
              </section>
            ) : null
        }
      })}
    </div>
  )
}
