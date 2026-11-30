'use client'

import { useResume } from '@/lib/resume-context'
import { InputField } from '@/components/InputField'
import { SectionCard } from '@/components/SectionCard'
import { SkillSelector } from '@/components/SkillSelector'
import { ProgressCard } from '@/components/ProgressCard'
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
  Plus,
  Trash2,
  Copy,
  GripVertical,
  Sparkles,
  ImagePlus,
  X,
  Loader2,
  BookOpen,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useState, useRef } from 'react'

const SUGGESTIONS_DB: Record<string, { summary: string[], bullets: string[] }> = {
  software: {
    summary: [
      "Detail-oriented Software Engineer with 5+ years of experience designing and implementing scalable web applications. Proven track record of optimizing database performance and collaborating in cross-functional agile teams.",
      "Innovative Full-Stack Developer specializing in React, Node.js, and cloud architecture. Passionate about writing clean, testable code and building responsive UI/UX designs."
    ],
    bullets: [
      "Led the migration of legacy services to microservices architecture, improving system scalability and reducing hosting costs by 25%.",
      "Designed and developed a real-time analytics dashboard using React and WebSockets, resulting in a 40% increase in active user engagement.",
      "Optimized SQL database queries and implemented caching strategies, reducing page load latency by 1.2 seconds.",
      "Collaborated with product teams to gather requirements and deliver high-quality software features in two-week sprints."
    ]
  },
  design: {
    summary: [
      "Creative Product Designer with a passion for building user-centric interfaces and interactive prototypes. Expert in Figma, design systems, and conducting qualitative user research.",
      "UI/UX Designer with 4 years of experience delivering aesthetic digital solutions. Skilled in translating complex business requirements into simple, intuitive design flows."
    ],
    bullets: [
      "Established and scaled a company-wide design system, boosting UI development velocity by 35% and ensuring brand consistency.",
      "Conducted 20+ usability testing sessions, using insights to redesign the onboarding funnel and increase conversion rate by 15%.",
      "Created high-fidelity wireframes, user flows, and interactive mockups in Figma for cross-platform mobile and web applications.",
      "Partnered closely with engineering teams to ensure pixel-perfect implementation of layouts and visual assets."
    ]
  },
  product: {
    summary: [
      "Results-driven Product Manager with a track record of launching successful SaaS products. Experienced in defining product roadmap, analyzing market trends, and driving customer acquisition.",
      "Strategic Product Manager specializing in agile development, user growth, and data analytics. Adept at bridging business strategy with technical execution."
    ],
    bullets: [
      "Managed the end-to-end lifecycle of a new mobile app feature, driving a 20% increase in monthly active users within 3 months of release.",
      "Defined and communicated product roadmap priorities by balancing customer feedback, analytics, and business objectives.",
      "Conducted detailed competitor analysis and user interviews to identify high-value opportunities for the product roadmap.",
      "Facilitated daily standups, sprint planning, and retrospective sessions for an engineering team of 10 developers."
    ]
  },
  marketing: {
    summary: [
      "Dynamic Marketing Manager with experience in digital marketing, brand strategy, and content creation. Proven ability to execute high-impact campaigns that drive brand awareness and lead generation.",
      "SEO and Growth Marketer focused on acquisition channels, social media strategy, and marketing automation to scale traffic and conversions."
    ],
    bullets: [
      "Designed and executed a multi-channel paid ad campaign, achieving a 3.5x ROI and generating over 5,000 qualified leads.",
      "Optimized website SEO structure and blog content strategy, resulting in a 50% year-over-year increase in organic search traffic.",
      "Managed corporate social media channels, increasing brand engagement and follower count by 80% over 6 months.",
      "Created and analyzed weekly performance marketing dashboards to optimize budget allocation across email, paid search, and social."
    ]
  },
  general: {
    summary: [
      "Highly motivated and detail-oriented professional with a strong background in collaborative teamwork and project execution. Dedicated to delivering high-quality results in fast-paced environments.",
      "Adaptable and proactive individual with exceptional communication skills and a passion for continuous learning and professional development."
    ],
    bullets: [
      "Streamlined internal communication processes, reducing email response times and improving team alignment by 20%.",
      "Successfully managed multiple projects simultaneously from conception to delivery, meeting all deadlines and budget constraints.",
      "Identified process inefficiencies and implemented corrective workflows, saving the team approximately 5 hours of work per week.",
      "Presented monthly performance metrics and reports directly to senior management, offering actionable insights for improvement."
    ]
  }
}

function EmptyState({ icon, title, description, onAdd }: {
  icon: React.ReactNode
  title: string
  description: string
  onAdd: () => void
}) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="h-16 w-16 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 mb-4">
        {icon}
      </div>
      <h3 className="text-sm font-semibold text-slate-900 mb-1">{title}</h3>
      <p className="text-xs text-slate-500 mb-4 max-w-[240px]">{description}</p>
      <button
        onClick={onAdd}
        className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-all shadow-sm shadow-blue-600/25"
      >
        <Plus className="h-4 w-4" />
        Add {title.replace('Add ', '')}
      </button>
    </div>
  )
}

function AIButton({ onClick }: { onClick: (e: React.MouseEvent) => void }) {
  return (
    <button 
      onClick={(e) => {
        e.preventDefault()
        onClick(e)
      }}
      className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 px-2.5 py-1 text-[10px] font-semibold text-white hover:shadow-md transition-all active:scale-95"
    >
      <Sparkles className="h-3 w-3" />
      AI Assist
    </button>
  )
}

function WorkExperienceCard({ exp, onUpdate, onRemove, onDuplicate, onAiAssist }: {
  exp: any
  onUpdate: (data: any) => void
  onRemove: () => void
  onDuplicate: () => void
  onAiAssist: () => void
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4 space-y-4"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <GripVertical className="h-4 w-4 text-slate-300 cursor-grab" />
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Experience
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={onDuplicate} className="rounded-lg p-1.5 text-slate-400 hover:bg-white hover:text-blue-600 transition-all">
            <Copy className="h-3.5 w-3.5" />
          </button>
          <button onClick={onRemove} className="rounded-lg p-1.5 text-slate-400 hover:bg-white hover:text-red-600 transition-all">
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <InputField
          label="Company"
          placeholder="Company name"
          value={exp.company}
          onChange={(e) => onUpdate({ company: e.target.value })}
        />
        <InputField
          label="Position"
          placeholder="Job title"
          value={exp.position}
          onChange={(e) => onUpdate({ position: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <InputField
          label="Location"
          placeholder="City, Country"
          value={exp.location}
          onChange={(e) => onUpdate({ location: e.target.value })}
        />
        <div className="space-y-1.5">
          <label className="block text-[13px] font-medium text-slate-700">Employment Type</label>
          <select
            value={exp.employmentType}
            onChange={(e) => onUpdate({ employmentType: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition-all hover:border-slate-300"
          >
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Contract</option>
            <option>Freelance</option>
            <option>Internship</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <InputField
          label="Start Date"
          type="month"
          value={exp.startDate}
          onChange={(e) => onUpdate({ startDate: e.target.value })}
        />
        <div className="space-y-1.5">
          <label className="block text-[13px] font-medium text-slate-700">End Date</label>
          <div className="flex items-center gap-3">
            <input
              type="month"
              value={exp.endDate}
              onChange={(e) => onUpdate({ endDate: e.target.value })}
              disabled={exp.currentlyWorking}
              className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition-all hover:border-slate-300 disabled:opacity-50"
            />
            <label className="flex items-center gap-2 text-xs text-slate-600 whitespace-nowrap">
              <input
                type="checkbox"
                checked={exp.currentlyWorking}
                onChange={(e) => onUpdate({ currentlyWorking: e.target.checked, endDate: e.target.checked ? '' : exp.endDate })}
                className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              Current
            </label>
          </div>
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="block text-[13px] font-medium text-slate-700">Description</label>
          <AIButton onClick={onAiAssist} />
        </div>
        <textarea
          value={exp.description}
          onChange={(e) => onUpdate({ description: e.target.value })}
          placeholder="Describe your responsibilities and achievements..."
          rows={4}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition-all resize-none hover:border-slate-300"
        />
      </div>
    </motion.div>
  )
}

function EducationCard({ edu, onUpdate, onRemove }: {
  edu: any
  onUpdate: (data: any) => void
  onRemove: () => void
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4 space-y-4"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Education</span>
        <button onClick={onRemove} className="rounded-lg p-1.5 text-slate-400 hover:bg-white hover:text-red-600 transition-all">
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <InputField
          label="University"
          placeholder="University name"
          value={edu.university}
          onChange={(e) => onUpdate({ university: e.target.value })}
        />
        <InputField
          label="Degree"
          placeholder="e.g. Bachelor's"
          value={edu.degree}
          onChange={(e) => onUpdate({ degree: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <InputField
          label="Field of Study"
          placeholder="e.g. Computer Science"
          value={edu.fieldOfStudy}
          onChange={(e) => onUpdate({ fieldOfStudy: e.target.value })}
        />
        <InputField
          label="Grade"
          placeholder="e.g. 3.8/4.0"
          value={edu.grade}
          onChange={(e) => onUpdate({ grade: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <InputField
          label="Start Date"
          type="month"
          value={edu.startDate}
          onChange={(e) => onUpdate({ startDate: e.target.value })}
        />
        <InputField
          label="End Date"
          type="month"
          value={edu.endDate}
          onChange={(e) => onUpdate({ endDate: e.target.value })}
        />
      </div>

      <div className="space-y-1.5">
        <label className="block text-[13px] font-medium text-slate-700">Description</label>
        <textarea
          value={edu.description}
          onChange={(e) => onUpdate({ description: e.target.value })}
          placeholder="Additional details about your education..."
          rows={3}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition-all resize-none hover:border-slate-300"
        />
      </div>
    </motion.div>
  )
}

function ProjectCard({ project, onUpdate, onRemove }: {
  project: any
  onUpdate: (data: any) => void
  onRemove: () => void
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4 space-y-4"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Project</span>
        <button onClick={onRemove} className="rounded-lg p-1.5 text-slate-400 hover:bg-white hover:text-red-600 transition-all">
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <InputField
          label="Title"
          placeholder="Project name"
          value={project.title}
          onChange={(e) => onUpdate({ title: e.target.value })}
        />
        <InputField
          label="Technologies"
          placeholder="React, TypeScript, etc."
          value={project.technologies}
          onChange={(e) => onUpdate({ technologies: e.target.value })}
        />
      </div>

      <div className="space-y-1.5">
        <label className="block text-[13px] font-medium text-slate-700">Description</label>
        <textarea
          value={project.description}
          onChange={(e) => onUpdate({ description: e.target.value })}
          placeholder="Describe the project..."
          rows={3}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition-all resize-none hover:border-slate-300"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <InputField
          label="Project URL"
          placeholder="https://..."
          value={project.projectUrl}
          onChange={(e) => onUpdate({ projectUrl: e.target.value })}
        />
        <InputField
          label="GitHub URL"
          placeholder="https://github.com/..."
          value={project.githubUrl}
          onChange={(e) => onUpdate({ githubUrl: e.target.value })}
        />
      </div>
    </motion.div>
  )
}

function CertificateCard({ cert, onUpdate, onRemove }: {
  cert: any
  onUpdate: (data: any) => void
  onRemove: () => void
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4 space-y-4"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Certificate</span>
        <button onClick={onRemove} className="rounded-lg p-1.5 text-slate-400 hover:bg-white hover:text-red-600 transition-all">
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <InputField
          label="Name"
          placeholder="Certificate name"
          value={cert.name}
          onChange={(e) => onUpdate({ name: e.target.value })}
        />
        <InputField
          label="Organization"
          placeholder="Issuing organization"
          value={cert.organization}
          onChange={(e) => onUpdate({ organization: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <InputField
          label="Issue Date"
          type="month"
          value={cert.issueDate}
          onChange={(e) => onUpdate({ issueDate: e.target.value })}
        />
        <InputField
          label="Credential URL"
          placeholder="https://..."
          value={cert.credentialUrl}
          onChange={(e) => onUpdate({ credentialUrl: e.target.value })}
        />
      </div>
    </motion.div>
  )
}

export function Editor() {
  const {
    resumeData,
    activeSection,
    updatePersonalInfo,
    updateSummary,
    addWorkExperience,
    updateWorkExperience,
    removeWorkExperience,
    addEducation,
    updateEducation,
    removeEducation,
    addSkill,
    updateSkill,
    removeSkill,
    addLanguage,
    updateLanguage,
    removeLanguage,
    addProject,
    updateProject,
    removeProject,
    addCertificate,
    updateCertificate,
    removeCertificate,
    updateCustomSection,
    removeCustomSection,
    setActiveSection,
  } = useResume()

  const [aiModalOpen, setAiModalOpen] = useState(false)
  const [aiSection, setAiSection] = useState<'summary' | 'experience' | null>(null)
  const [aiExperienceId, setAiExperienceId] = useState<string | null>(null)
  const [aiPrompt, setAiPrompt] = useState('')
  const [aiSelectedField, setAiSelectedField] = useState<'software' | 'design' | 'product' | 'marketing' | 'general'>('software')
  const [aiLoading, setAiLoading] = useState(false)

  const triggerAiAssist = (section: 'summary' | 'experience', expId?: string) => {
    setAiSection(section)
    setAiExperienceId(expId || null)
    setAiModalOpen(true)
    setAiPrompt('')
    
    // Auto-detect field from title
    const title = resumeData.personalInfo.title?.toLowerCase() || ''
    if (title.includes('software') || title.includes('developer') || title.includes('engineer') || title.includes('programmer') || title.includes('tech')) {
      setAiSelectedField('software')
    } else if (title.includes('design') || title.includes('ux') || title.includes('ui') || title.includes('art') || title.includes('creative')) {
      setAiSelectedField('design')
    } else if (title.includes('product') || title.includes('project') || title.includes('manager') || title.includes('lead')) {
      setAiSelectedField('product')
    } else if (title.includes('market') || title.includes('sales') || title.includes('growth') || title.includes('seo')) {
      setAiSelectedField('marketing')
    } else {
      setAiSelectedField('general')
    }
  }

  const p = resumeData.personalInfo
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string
      updatePersonalInfo({ photo: dataUrl })
    }
    reader.readAsDataURL(file)
  }

  const handlePhotoRemove = () => {
    updatePersonalInfo({ photo: '' })
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const renderPersonalInfo = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div 
          className="relative group cursor-pointer"
          onClick={() => fileInputRef.current?.click()}
        >
          <div className="h-20 w-20 rounded-2xl bg-slate-100 border-2 border-dashed border-slate-300 flex items-center justify-center overflow-hidden">
            {p.photo ? (
              <img src={p.photo} alt="Profile" className="h-full w-full object-cover" />
            ) : (
              <ImagePlus className="h-6 w-6 text-slate-400" />
            )}
          </div>
          <button className="absolute inset-0 rounded-2xl bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span className="text-xs font-semibold text-white">Upload</span>
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handlePhotoChange}
            accept="image/*"
            className="hidden"
          />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-900">Profile Photo</h3>
          <p className="text-xs text-slate-500">Optional but recommended</p>
          {p.photo && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                handlePhotoRemove()
              }}
              className="mt-1 text-xs text-red-500 hover:text-red-700 font-semibold transition-colors"
            >
              Remove Photo
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <InputField
          label="First Name"
          placeholder="John"
          value={p.firstName}
          onChange={(e) => updatePersonalInfo({ firstName: e.target.value })}
        />
        <InputField
          label="Last Name"
          placeholder="Doe"
          value={p.lastName}
          onChange={(e) => updatePersonalInfo({ lastName: e.target.value })}
        />
      </div>

      <InputField
        label="Professional Title"
        placeholder="Senior Software Engineer"
        value={p.title}
        onChange={(e) => updatePersonalInfo({ title: e.target.value })}
      />

      <div className="grid grid-cols-2 gap-4">
        <InputField
          label="Email"
          type="email"
          placeholder="john@example.com"
          value={p.email}
          onChange={(e) => updatePersonalInfo({ email: e.target.value })}
        />
        <InputField
          label="Phone"
          type="tel"
          placeholder="+1 (555) 000-0000"
          value={p.phone}
          onChange={(e) => updatePersonalInfo({ phone: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <InputField
          label="Country"
          placeholder="United States"
          value={p.country}
          onChange={(e) => updatePersonalInfo({ country: e.target.value })}
        />
        <InputField
          label="City"
          placeholder="San Francisco"
          value={p.city}
          onChange={(e) => updatePersonalInfo({ city: e.target.value })}
        />
      </div>

      <InputField
        label="Address"
        placeholder="123 Main Street"
        value={p.address}
        onChange={(e) => updatePersonalInfo({ address: e.target.value })}
      />

      <div className="grid grid-cols-2 gap-4">
        <InputField
          label="LinkedIn"
          placeholder="linkedin.com/in/johndoe"
          value={p.linkedin}
          onChange={(e) => updatePersonalInfo({ linkedin: e.target.value })}
        />
        <InputField
          label="Portfolio"
          placeholder="johndoe.com"
          value={p.portfolio}
          onChange={(e) => updatePersonalInfo({ portfolio: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <InputField
          label="GitHub"
          placeholder="github.com/johndoe"
          value={p.github}
          onChange={(e) => updatePersonalInfo({ github: e.target.value })}
        />
        <InputField
          label="Website"
          placeholder="https://..."
          value={p.website}
          onChange={(e) => updatePersonalInfo({ website: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <InputField
          label="Birthday (optional)"
          type="date"
          value={p.birthday}
          onChange={(e) => updatePersonalInfo({ birthday: e.target.value })}
        />
        <InputField
          label="Nationality (optional)"
          placeholder="American"
          value={p.nationality}
          onChange={(e) => updatePersonalInfo({ nationality: e.target.value })}
        />
      </div>
    </div>
  )

  const renderSummary = () => (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="block text-[13px] font-medium text-slate-700">Professional Summary</label>
        <div className="flex items-center gap-2">
          <AIButton onClick={() => triggerAiAssist('summary')} />
        </div>
      </div>
      <textarea
        value={resumeData.summary}
        onChange={(e) => updateSummary(e.target.value)}
        placeholder="Write a compelling professional summary that highlights your key achievements and career goals..."
        rows={6}
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition-all resize-none hover:border-slate-300"
      />
      <p className="text-xs text-slate-400">
        {resumeData.summary.length}/500 characters
      </p>
    </div>
  )

  const renderExperience = () => (
    <div className="space-y-4">
      {resumeData.workExperience.length === 0 ? (
        <EmptyState
          icon={<Briefcase className="h-6 w-6" />}
          title="Work Experience"
          description="Add your work history to showcase your professional experience"
          onAdd={addWorkExperience}
        />
      ) : (
        <>
          {resumeData.workExperience.map((exp) => (
            <WorkExperienceCard
              key={exp.id}
              exp={exp}
              onUpdate={(data) => updateWorkExperience(exp.id, data)}
              onRemove={() => removeWorkExperience(exp.id)}
              onDuplicate={addWorkExperience}
              onAiAssist={() => triggerAiAssist('experience', exp.id)}
            />
          ))}
          <button
            onClick={addWorkExperience}
            className="w-full flex items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-200 py-4 text-sm font-medium text-slate-500 hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50/50 transition-all"
          >
            <Plus className="h-4 w-4" />
            Add Experience
          </button>
        </>
      )}
    </div>
  )

  const renderEducation = () => (
    <div className="space-y-4">
      {resumeData.education.length === 0 ? (
        <EmptyState
          icon={<GraduationCap className="h-6 w-6" />}
          title="Education"
          description="Add your educational background"
          onAdd={addEducation}
        />
      ) : (
        <>
          {resumeData.education.map((edu) => (
            <EducationCard
              key={edu.id}
              edu={edu}
              onUpdate={(data) => updateEducation(edu.id, data)}
              onRemove={() => removeEducation(edu.id)}
            />
          ))}
          <button
            onClick={addEducation}
            className="w-full flex items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-200 py-4 text-sm font-medium text-slate-500 hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50/50 transition-all"
          >
            <Plus className="h-4 w-4" />
            Add Education
          </button>
        </>
      )}
    </div>
  )

  const renderSkills = () => (
    <SkillSelector
      skills={resumeData.skills}
      onAdd={addSkill}
      onUpdate={updateSkill}
      onRemove={removeSkill}
    />
  )

  const renderLanguages = () => (
    <div className="space-y-4">
      {resumeData.languages.length === 0 ? (
        <EmptyState
          icon={<Globe className="h-6 w-6" />}
          title="Languages"
          description="Add languages you speak"
          onAdd={addLanguage}
        />
      ) : (
        <>
          {resumeData.languages.map((lang) => (
            <motion.div
              key={lang.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex items-center gap-3"
            >
              <InputField
                label=""
                placeholder="Language"
                value={lang.name}
                onChange={(e) => updateLanguage(lang.id, { name: e.target.value })}
                className="flex-1"
              />
              <div className="flex-1 space-y-1.5">
                <label className="block text-[13px] font-medium text-slate-700 invisible">Level</label>
                <select
                  value={lang.level}
                  onChange={(e) => updateLanguage(lang.id, { level: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition-all hover:border-slate-300"
                >
                  <option>Native</option>
                  <option>Fluent</option>
                  <option>Advanced</option>
                  <option>Intermediate</option>
                  <option>Beginner</option>
                </select>
              </div>
              <button
                onClick={() => removeLanguage(lang.id)}
                className="mt-5 rounded-lg p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </motion.div>
          ))}
          <button
            onClick={addLanguage}
            className="w-full flex items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-200 py-4 text-sm font-medium text-slate-500 hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50/50 transition-all"
          >
            <Plus className="h-4 w-4" />
            Add Language
          </button>
        </>
      )}
    </div>
  )

  const renderProjects = () => (
    <div className="space-y-4">
      {resumeData.projects.length === 0 ? (
        <EmptyState
          icon={<FolderOpen className="h-6 w-6" />}
          title="Projects"
          description="Showcase your best projects"
          onAdd={addProject}
        />
      ) : (
        <>
          {resumeData.projects.map((proj) => (
            <ProjectCard
              key={proj.id}
              project={proj}
              onUpdate={(data) => updateProject(proj.id, data)}
              onRemove={() => removeProject(proj.id)}
            />
          ))}
          <button
            onClick={addProject}
            className="w-full flex items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-200 py-4 text-sm font-medium text-slate-500 hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50/50 transition-all"
          >
            <Plus className="h-4 w-4" />
            Add Project
          </button>
        </>
      )}
    </div>
  )

  const renderCertificates = () => (
    <div className="space-y-4">
      {resumeData.certificates.length === 0 ? (
        <EmptyState
          icon={<Award className="h-6 w-6" />}
          title="Certificates"
          description="Add your professional certifications"
          onAdd={addCertificate}
        />
      ) : (
        <>
          {resumeData.certificates.map((cert) => (
            <CertificateCard
              key={cert.id}
              cert={cert}
              onUpdate={(data) => updateCertificate(cert.id, data)}
              onRemove={() => removeCertificate(cert.id)}
            />
          ))}
          <button
            onClick={addCertificate}
            className="w-full flex items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-200 py-4 text-sm font-medium text-slate-500 hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50/50 transition-all"
          >
            <Plus className="h-4 w-4" />
            Add Certificate
          </button>
        </>
      )}
    </div>
  )

  const renderCustomSection = (id: string) => {
    const sec = resumeData.customSections.find(s => s.id === id)
    if (!sec) return null

    return (
      <div className="space-y-4">
        <InputField
          label="Section Title"
          value={sec.title}
          onChange={(e) => updateCustomSection(id, { title: e.target.value })}
          placeholder="e.g. Publications"
        />
        <div className="space-y-1.5">
          <label className="block text-[13px] font-medium text-slate-700">Content</label>
          <textarea
            value={sec.content}
            onChange={(e) => updateCustomSection(id, { content: e.target.value })}
            placeholder="Write details about this custom section (markdown or text)..."
            rows={10}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition-all resize-none hover:border-slate-300"
          />
        </div>
        <button
          onClick={() => {
            removeCustomSection(id)
            setActiveSection('personal')
          }}
          className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-100 transition-all active:scale-95"
        >
          <Trash2 className="h-4 w-4" />
          Delete Section
        </button>
      </div>
    )
  }

  const sectionContent: Record<string, () => React.ReactNode> = {
    personal: renderPersonalInfo,
    summary: renderSummary,
    experience: renderExperience,
    education: renderEducation,
    skills: renderSkills,
    languages: renderLanguages,
    projects: renderProjects,
    certificates: renderCertificates,
  }

  const sectionTitles: Record<string, string> = {
    personal: 'Personal Information',
    summary: 'Professional Summary',
    experience: 'Work Experience',
    education: 'Education',
    skills: 'Skills',
    languages: 'Languages',
    projects: 'Projects',
    certificates: 'Certificates',
  }

  const sectionIcons: Record<string, React.ReactNode> = {
    personal: <User className="h-4 w-4" />,
    summary: <FileText className="h-4 w-4" />,
    experience: <Briefcase className="h-4 w-4" />,
    education: <GraduationCap className="h-4 w-4" />,
    skills: <Star className="h-4 w-4" />,
    languages: <Globe className="h-4 w-4" />,
    projects: <FolderOpen className="h-4 w-4" />,
    certificates: <Award className="h-4 w-4" />,
  }

  const currentSectionTitle = activeSection 
    ? (sectionTitles[activeSection] || resumeData.customSections.find(s => s.id === activeSection)?.title || 'Custom Section')
    : 'Personal Information'

  const currentSectionIcon = activeSection
    ? (sectionIcons[activeSection] || <BookOpen className="h-4 w-4" />)
    : <User className="h-4 w-4" />

  return (
    <div className="flex-1 h-full overflow-y-auto no-print">
      <div className="max-w-2xl mx-auto p-8">
        <ProgressCard className="mb-6" />

        <SectionCard
          title={currentSectionTitle}
          icon={currentSectionIcon}
          isExpanded={true}
        >
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            {activeSection && sectionContent[activeSection]
              ? sectionContent[activeSection]()
              : activeSection
                ? renderCustomSection(activeSection)
                : renderPersonalInfo()}
          </motion.div>
        </SectionCard>
      </div>

      {/* AI Assist Modal */}
      <AnimatePresence>
        {aiModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setAiModalOpen(false)}
            >
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden border border-slate-200"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header */}
                <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-purple-50 to-blue-50">
                  <div className="flex items-center gap-2">
                    <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">AI Resume Assistant</h3>
                      <p className="text-[10px] text-slate-500 font-medium">Generate professional resume content</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setAiModalOpen(false)}
                    className="p-1.5 rounded-lg hover:bg-slate-200/50 text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  {/* Select field/profession */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-slate-700">Choose Industry / Field</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['software', 'design', 'product', 'marketing', 'general'] as const).map((field) => (
                        <button
                          key={field}
                          onClick={() => setAiSelectedField(field)}
                          className={cn(
                            "py-2 px-3 rounded-xl text-xs font-medium border capitalize transition-all",
                            aiSelectedField === field
                              ? "border-purple-500 bg-purple-50/50 text-purple-700 font-semibold"
                              : "border-slate-200 text-slate-600 hover:bg-slate-50"
                          )}
                        >
                          {field}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Suggestion list */}
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-slate-700 flex items-center justify-between">
                      <span>Select standard suggestion:</span>
                      <span className="text-[10px] font-medium text-slate-400">Click to insert</span>
                    </label>
                    <div className="max-h-40 overflow-y-auto border border-slate-100 rounded-xl divide-y divide-slate-100">
                      {SUGGESTIONS_DB[aiSelectedField][aiSection === 'summary' ? 'summary' : 'bullets'].map((text, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            if (aiSection === 'summary') {
                              updateSummary(text)
                            } else if (aiSection === 'experience' && aiExperienceId) {
                              const existing = resumeData.workExperience.find(e => e.id === aiExperienceId)?.description || ''
                              const nextDesc = existing ? `${existing}\n- ${text}` : `- ${text}`
                              updateWorkExperience(aiExperienceId, { description: nextDesc })
                            }
                            setAiModalOpen(false)
                          }}
                          className="w-full text-left p-3 text-xs text-slate-600 hover:bg-slate-50/80 transition-colors leading-relaxed block"
                        >
                          {text}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="relative flex py-2 items-center">
                    <div className="flex-grow border-t border-slate-150"></div>
                    <span className="flex-shrink mx-4 text-[10px] text-slate-400 font-medium uppercase tracking-wider">or generate custom</span>
                    <div className="flex-grow border-t border-slate-150"></div>
                  </div>

                  {/* Custom Prompt */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-slate-700">Write a quick prompt (e.g. "Lead React dev, optimize load time")</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={aiPrompt}
                        onChange={(e) => setAiPrompt(e.target.value)}
                        placeholder="e.g. Lead designer at mobile startup..."
                        className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 focus:border-purple-500 focus:ring-1 focus:ring-purple-500/20 focus:outline-none transition-all placeholder:text-slate-400"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault()
                            const btn = document.getElementById('generate-ai-btn')
                            btn?.click()
                          }
                        }}
                      />
                      <button
                        id="generate-ai-btn"
                        onClick={async () => {
                          if (!aiPrompt) return
                          setAiLoading(true)
                          await new Promise(resolve => setTimeout(resolve, 1200))
                          
                          let generatedText = ""
                          if (aiSection === 'summary') {
                            generatedText = `Results-oriented professional focusing on ${aiPrompt}. Adept at collaborating in dynamic environments, implementing core product initiatives, and driving technical excellence across cross-functional operations.`
                            updateSummary(generatedText)
                          } else if (aiSection === 'experience' && aiExperienceId) {
                            generatedText = `Successfully delivered key initiatives focusing on ${aiPrompt}, resulting in enhanced operational performance, streamlined developer velocity, and improved metrics.`
                            const existing = resumeData.workExperience.find(e => e.id === aiExperienceId)?.description || ''
                            const nextDesc = existing ? `${existing}\n- ${generatedText}` : `- ${generatedText}`
                            updateWorkExperience(aiExperienceId, { description: nextDesc })
                          }
                          setAiLoading(false)
                          setAiModalOpen(false)
                        }}
                        disabled={aiLoading}
                        className="rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-2 text-xs font-semibold text-white hover:opacity-90 active:scale-95 transition-all shadow-sm flex items-center gap-1.5 disabled:opacity-50"
                      >
                        {aiLoading ? (
                          <>
                            <Loader2 className="h-3 w-3 animate-spin" />
                            Thinking...
                          </>
                        ) : (
                          <>
                            <Sparkles className="h-3 w-3" />
                            Generate
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
