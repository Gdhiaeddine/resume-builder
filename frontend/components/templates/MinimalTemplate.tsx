'use client'

import { ResumeData } from '@/lib/types'
import { formatDate, formatDateRange } from './utils'

const C = {
  black: '#000000',
  dark: '#111111',
  body: '#1a1a1a',
  muted: '#555555',
  faint: '#888888',
  border: '#d4d4d4',
  light: '#f5f5f5',
}

function SectionTitle({ children, divider = 'line' }: { children: React.ReactNode; divider?: 'line' | 'dots' | 'none' }) {
  return (
    <div className="mb-4">
      <h2
        className="text-[10px] font-semibold uppercase tracking-[0.18em]"
        style={{ color: C.black }}
      >
        {children}
      </h2>
      {divider === 'line' && (
        <div className="mt-1.5 h-px" style={{ backgroundColor: C.black }} />
      )}
      {divider === 'dots' && (
        <div className="mt-1.5 border-b border-dashed border-slate-400 h-0.5" />
      )}
    </div>
  )
}

function ContactLine({ label, value, href }: { label: string; value: string; href?: string }) {
  if (!value) return null
  const content = (
    <span className="text-[10px]" style={{ color: C.body }}>
      <span className="font-medium" style={{ color: C.black }}>{label}:</span>{' '}
      {value}
    </span>
  )
  return (
    <span className="inline-block mr-4">
      {href ? <a href={href} className="hover:underline">{content}</a> : content}
    </span>
  )
}

export function MinimalTemplate({ data }: { data: ResumeData }) {
  const p = data.personalInfo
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
  const fontFamily = fontMap[data.customization.fontFamily] || 'sans-serif'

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
      {/* Header */}
      <header className="mb-8">
        <h1
          className="text-[32px] font-normal leading-tight tracking-tight"
          style={{ color: C.black, fontFamily: 'system-ui, -apple-system, sans-serif' }}
        >
          {p.firstName || p.lastName ? `${p.firstName} ${p.lastName}` : 'Your Name'}
        </h1>
        {p.title && (
          <p
            className="text-[13px] font-light mt-1 tracking-wide"
            style={{ color: C.muted, fontFamily: 'system-ui, -apple-system, sans-serif' }}
          >
            {p.title}
          </p>
        )}

        {/* Contact row */}
        <div className="mt-4 flex flex-wrap gap-y-1.5" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
          <ContactLine label="Email" value={p.email} href={p.email ? `mailto:${p.email}` : undefined} />
          <ContactLine label="Phone" value={p.phone} href={p.phone ? `tel:${p.phone}` : undefined} />
          {(p.city || p.country) && <ContactLine label="Location" value={[p.city, p.country].filter(Boolean).join(', ')} />}
          {p.linkedin && <ContactLine label="LinkedIn" value={p.linkedin} href={`https://${p.linkedin}`} />}
          {p.github && <ContactLine label="GitHub" value={p.github} href={`https://${p.github}`} />}
          {p.website && <ContactLine label="Web" value={p.website} href={`https://${p.website}`} />}
          {p.portfolio && <ContactLine label="Portfolio" value={p.portfolio} href={`https://${p.portfolio}`} />}
        </div>
      </header>

      {activeSections.map(s => {
        switch (s.id) {
          case 'summary':
            return data.summary ? (
              <section key="summary" className="mb-7 page-break-avoid">
                <SectionTitle divider={divider}>{s.title}</SectionTitle>
                <p className="text-[11px] leading-[1.7]" style={{ color: C.body }}>
                  {data.summary}
                </p>
              </section>
            ) : null
          case 'experience':
            return data.workExperience.length > 0 ? (
              <section key="experience" className="mb-7">
                <SectionTitle divider={divider}>{s.title}</SectionTitle>
                <div className="space-y-5">
                  {data.workExperience.map(exp => (
                    <div key={exp.id} className="page-break-avoid">
                      <div className="flex items-baseline justify-between">
                        <h4
                          className="text-[12px] font-semibold"
                          style={{ color: C.black, fontFamily: 'system-ui, -apple-system, sans-serif' }}
                        >
                          {exp.position || 'Position'}
                        </h4>
                        <span className="text-[10px] shrink-0 ml-4" style={{ color: C.faint }}>
                          {formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}
                        </span>
                      </div>
                      <p className="text-[11px] mt-0.5" style={{ color: C.muted }}>
                        {exp.company || 'Company'}{exp.location ? `, ${exp.location}` : ''}
                        {exp.employmentType ? ` — ${exp.employmentType}` : ''}
                      </p>
                      {exp.description && (
                        <p className="text-[10.5px] leading-[1.7] mt-2 whitespace-pre-line" style={{ color: C.body }}>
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
                <SectionTitle divider={divider}>{s.title}</SectionTitle>
                <div className="space-y-4">
                  {data.education.map(edu => (
                    <div key={edu.id} className="page-break-avoid">
                      <div className="flex items-baseline justify-between">
                        <h4
                          className="text-[12px] font-semibold"
                          style={{ color: C.black, fontFamily: 'system-ui, -apple-system, sans-serif' }}
                        >
                          {edu.degree || 'Degree'}{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ''}
                        </h4>
                        <span className="text-[10px] shrink-0 ml-4" style={{ color: C.faint }}>
                          {formatDateRange(edu.startDate, edu.endDate)}
                        </span>
                      </div>
                      <p className="text-[11px] mt-0.5" style={{ color: C.muted }}>
                        {edu.university || 'University'}
                        {edu.grade ? ` — ${edu.grade}` : ''}
                      </p>
                      {edu.description && (
                        <p className="text-[10.5px] leading-[1.7] mt-2" style={{ color: C.body }}>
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
              <section key="skills" className="mb-7 page-break-avoid">
                <SectionTitle divider={divider}>{s.title}</SectionTitle>
                <p className="text-[11px] leading-[1.7]" style={{ color: C.body }}>
                  {data.skills.map(skill => skill.name).join(' · ')}
                </p>
              </section>
            ) : null
          case 'languages':
            return data.languages.length > 0 ? (
              <section key="languages" className="mb-7 page-break-avoid">
                <SectionTitle divider={divider}>{s.title}</SectionTitle>
                <p className="text-[11px] leading-[1.7]" style={{ color: C.body }}>
                  {data.languages.map(l => `${l.name} (${l.level})`).join(' · ')}
                </p>
              </section>
            ) : null
          case 'projects':
            return data.projects.length > 0 ? (
              <section key="projects" className="mb-7">
                <SectionTitle divider={divider}>{s.title}</SectionTitle>
                <div className="space-y-3">
                  {data.projects.map(proj => (
                    <div key={proj.id} className="page-break-avoid">
                      <div className="flex items-baseline justify-between">
                        <h4
                          className="text-[12px] font-semibold"
                          style={{ color: C.black, fontFamily: 'system-ui, -apple-system, sans-serif' }}
                        >
                          {proj.title || 'Project'}
                        </h4>
                        <div className="flex gap-3 shrink-0 ml-4">
                          {proj.projectUrl && (
                            <a href={`https://${proj.projectUrl}`} className="text-[10px] hover:underline" style={{ color: C.muted }}>
                              Live ↗
                            </a>
                          )}
                          {proj.githubUrl && (
                            <a href={`https://${proj.githubUrl}`} className="text-[10px] hover:underline" style={{ color: C.muted }}>
                              Code ↗
                            </a>
                          )}
                        </div>
                      </div>
                      {proj.technologies && (
                        <p className="text-[10px] mt-0.5" style={{ color: C.faint }}>{proj.technologies}</p>
                      )}
                      {proj.description && (
                        <p className="text-[10.5px] leading-[1.7] mt-1" style={{ color: C.body }}>{proj.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            ) : null
          case 'certificates':
            return data.certificates.length > 0 ? (
              <section key="certificates" className="mb-7">
                <SectionTitle divider={divider}>{s.title}</SectionTitle>
                <div className="space-y-2">
                  {data.certificates.map(cert => (
                    <div key={cert.id} className="flex items-baseline justify-between page-break-avoid">
                      <div>
                        <span className="text-[11px] font-semibold" style={{ color: C.black }}>{cert.name}</span>
                        <span className="text-[10px] ml-2" style={{ color: C.muted }}>{cert.organization}</span>
                      </div>
                      {cert.issueDate && (
                        <span className="text-[10px] shrink-0 ml-4" style={{ color: C.faint }}>{formatDate(cert.issueDate)}</span>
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
                <SectionTitle divider={divider}>{customSec.title}</SectionTitle>
                <p className="text-[11px] leading-[1.7] whitespace-pre-line" style={{ color: C.body }}>
                  {customSec.content}
                </p>
              </section>
            ) : null
        }
      })}
    </div>
  )
}
