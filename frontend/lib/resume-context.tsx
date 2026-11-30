'use client'

import { createContext, useContext, useState, useCallback, useRef, useEffect, ReactNode } from 'react'
import { ResumeData, ActiveSection, ResumeSection } from '@/lib/types'

const defaultSections: ResumeSection[] = [
  { id: 'personal', type: 'personal', title: 'Personal Information', enabled: true, icon: 'User' },
  { id: 'summary', type: 'summary', title: 'Professional Summary', enabled: true, icon: 'FileText' },
  { id: 'experience', type: 'experience', title: 'Work Experience', enabled: true, icon: 'Briefcase' },
  { id: 'education', type: 'education', title: 'Education', enabled: true, icon: 'GraduationCap' },
  { id: 'skills', type: 'skills', title: 'Skills', enabled: true, icon: 'Star' },
  { id: 'languages', type: 'languages', title: 'Languages', enabled: true, icon: 'Globe' },
  { id: 'projects', type: 'projects', title: 'Projects', enabled: true, icon: 'FolderOpen' },
  { id: 'certificates', type: 'certificates', title: 'Certificates', enabled: true, icon: 'Award' },
]

const defaultResumeData: ResumeData = {
  title: 'My Professional Resume',
  personalInfo: {
    photo: '',
    firstName: '',
    lastName: '',
    title: '',
    email: '',
    phone: '',
    country: '',
    city: '',
    address: '',
    linkedin: '',
    portfolio: '',
    github: '',
    website: '',
    birthday: '',
    nationality: '',
  },
  summary: '',
  workExperience: [],
  education: [],
  skills: [],
  languages: [],
  projects: [],
  certificates: [],
  customSections: [],
  sections: defaultSections,
  template: 'modern',
  customization: {
    primaryColor: '#2563EB',
    accentColor: '#1E40AF',
    fontFamily: 'Inter',
    fontSize: 14,
    spacing: 1,
    margins: 1,
    headerStyle: 'standard',
    sectionDivider: 'line',
    showIcons: true,
    photoShape: 'circle',
    pageSize: 'A4',
  },
}

interface ResumeContextType {
  resumeData: ResumeData
  activeSection: ActiveSection
  setActiveSection: (section: ActiveSection) => void
  updatePersonalInfo: (info: Partial<ResumeData['personalInfo']>) => void
  updateSummary: (summary: string) => void
  addWorkExperience: () => void
  updateWorkExperience: (id: string, data: Partial<ResumeData['workExperience'][0]>) => void
  removeWorkExperience: (id: string) => void
  reorderWorkExperience: (fromIndex: number, toIndex: number) => void
  addEducation: () => void
  updateEducation: (id: string, data: Partial<ResumeData['education'][0]>) => void
  removeEducation: (id: string) => void
  addSkill: () => void
  updateSkill: (id: string, data: Partial<ResumeData['skills'][0]>) => void
  removeSkill: (id: string) => void
  addLanguage: () => void
  updateLanguage: (id: string, data: Partial<ResumeData['languages'][0]>) => void
  removeLanguage: (id: string) => void
  addProject: () => void
  updateProject: (id: string, data: Partial<ResumeData['projects'][0]>) => void
  removeProject: (id: string) => void
  addCertificate: () => void
  updateCertificate: (id: string, data: Partial<ResumeData['certificates'][0]>) => void
  removeCertificate: (id: string) => void
  addCustomSection: () => void
  updateCustomSection: (id: string, data: Partial<ResumeData['customSections'][0]>) => void
  removeCustomSection: (id: string) => void
  updateSections: (sections: ResumeSection[]) => void
  toggleSection: (id: string) => void
  updateTemplate: (template: string) => void
  updateCustomization: (customization: Partial<ResumeData['customization']>) => void
  updateTitle: (title: string) => void
  saveStatus: 'saved' | 'saving' | 'unsaved'
  completionPercentage: number
  undo: () => void
  redo: () => void
  canUndo: boolean
  canRedo: boolean
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined)

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [resumeData, setResumeData] = useState<ResumeData>(defaultResumeData)
  const [activeSection, setActiveSection] = useState<ActiveSection>('personal')
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'unsaved'>('saved')

  // History State
  const [past, setPast] = useState<ResumeData[]>([])
  const [future, setFuture] = useState<ResumeData[]>([])
  const lastPushRef = useRef<number>(0)

  // Load initial template from query parameters if present
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search)
      const templateQuery = params.get('template')
      if (templateQuery) {
        const validTemplates = ['modern', 'minimal', 'executive', 'creative', 'classic', 'technical']
        if (validTemplates.includes(templateQuery.toLowerCase())) {
          setResumeData(prev => ({
            ...prev,
            template: templateQuery.toLowerCase()
          }))
        }
      }
    }
  }, [])

  const calculateCompletion = useCallback((data: ResumeData): number => {
    let total = 0
    let filled = 0

    if (data.personalInfo.firstName || data.personalInfo.lastName) filled++
    total++
    if (data.personalInfo.email) filled++
    total++
    if (data.personalInfo.phone) filled++
    total++
    if (data.summary) filled++
    total++
    if (data.workExperience.length > 0) filled++
    total++
    if (data.education.length > 0) filled++
    total++
    if (data.skills.length > 0) filled++
    total++
    if (data.languages.length > 0) filled++
    total++

    return Math.round((filled / total) * 100)
  }, [])

  const triggerSave = useCallback(() => {
    setSaveStatus('saving')
    const timer = setTimeout(() => setSaveStatus('saved'), 800)
    return () => clearTimeout(timer)
  }, [])

  // State update wrapper with history pushing
  const setResumeDataWithHistory = useCallback((
    next: ResumeData | ((prev: ResumeData) => ResumeData),
    forceNewEntry = false
  ) => {
    setResumeData(prev => {
      const nextState = typeof next === 'function' ? next(prev) : next
      const now = Date.now()

      // Only push new history entry if forced (structural action) or if > 1.5s since last push
      if (forceNewEntry || now - lastPushRef.current > 1500) {
        setPast(p => [...p, prev].slice(-50))
        setFuture([])
        lastPushRef.current = now
      }
      return nextState
    })
  }, [])

  const undo = useCallback(() => {
    if (past.length === 0) return
    const previous = past[past.length - 1]
    const newPast = past.slice(0, past.length - 1)

    setPast(newPast)
    setFuture(prev => [resumeData, ...prev])
    setResumeData(previous)
    triggerSave()
  }, [past, resumeData, triggerSave])

  const redo = useCallback(() => {
    if (future.length === 0) return
    const next = future[0]
    const newFuture = future.slice(1)

    setFuture(newFuture)
    setPast(prev => [...prev, resumeData])
    setResumeData(next)
    triggerSave()
  }, [future, resumeData, triggerSave])

  const updatePersonalInfo = useCallback((info: Partial<ResumeData['personalInfo']>) => {
    setResumeDataWithHistory(prev => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, ...info }
    }), false)
    triggerSave()
  }, [setResumeDataWithHistory, triggerSave])

  const updateSummary = useCallback((summary: string) => {
    setResumeDataWithHistory(prev => ({ ...prev, summary }), false)
    triggerSave()
  }, [setResumeDataWithHistory, triggerSave])

  const addWorkExperience = useCallback(() => {
    const id = crypto.randomUUID()
    setResumeDataWithHistory(prev => ({
      ...prev,
      workExperience: [...prev.workExperience, {
        id,
        company: '',
        position: '',
        location: '',
        employmentType: 'Full-time',
        startDate: '',
        endDate: '',
        currentlyWorking: false,
        description: '',
      }],
    }), true)
    triggerSave()
  }, [setResumeDataWithHistory, triggerSave])

  const updateWorkExperience = useCallback((id: string, data: Partial<ResumeData['workExperience'][0]>) => {
    setResumeDataWithHistory(prev => ({
      ...prev,
      workExperience: prev.workExperience.map(exp => exp.id === id ? { ...exp, ...data } : exp),
    }), false)
    triggerSave()
  }, [setResumeDataWithHistory, triggerSave])

  const removeWorkExperience = useCallback((id: string) => {
    setResumeDataWithHistory(prev => ({
      ...prev,
      workExperience: prev.workExperience.filter(exp => exp.id !== id),
    }), true)
    triggerSave()
  }, [setResumeDataWithHistory, triggerSave])

  const reorderWorkExperience = useCallback((fromIndex: number, toIndex: number) => {
    setResumeDataWithHistory(prev => {
      const items = [...prev.workExperience]
      const [removed] = items.splice(fromIndex, 1)
      items.splice(toIndex, 0, removed)
      return { ...prev, workExperience: items }
    }, true)
    triggerSave()
  }, [setResumeDataWithHistory, triggerSave])

  const addEducation = useCallback(() => {
    const id = crypto.randomUUID()
    setResumeDataWithHistory(prev => ({
      ...prev,
      education: [...prev.education, {
        id,
        university: '',
        degree: '',
        fieldOfStudy: '',
        grade: '',
        startDate: '',
        endDate: '',
        description: '',
      }],
    }), true)
    triggerSave()
  }, [setResumeDataWithHistory, triggerSave])

  const updateEducation = useCallback((id: string, data: Partial<ResumeData['education'][0]>) => {
    setResumeDataWithHistory(prev => ({
      ...prev,
      education: prev.education.map(edu => edu.id === id ? { ...edu, ...data } : edu),
    }), false)
    triggerSave()
  }, [setResumeDataWithHistory, triggerSave])

  const removeEducation = useCallback((id: string) => {
    setResumeDataWithHistory(prev => ({
      ...prev,
      education: prev.education.filter(edu => edu.id !== id),
    }), true)
    triggerSave()
  }, [setResumeDataWithHistory, triggerSave])

  const addSkill = useCallback(() => {
    const id = crypto.randomUUID()
    setResumeDataWithHistory(prev => ({
      ...prev,
      skills: [...prev.skills, { id, name: '', level: 'Intermediate' }],
    }), true)
    triggerSave()
  }, [setResumeDataWithHistory, triggerSave])

  const updateSkill = useCallback((id: string, data: Partial<ResumeData['skills'][0]>) => {
    setResumeDataWithHistory(prev => ({
      ...prev,
      skills: prev.skills.map(skill => skill.id === id ? { ...skill, ...data } : skill),
    }), false)
    triggerSave()
  }, [setResumeDataWithHistory, triggerSave])

  const removeSkill = useCallback((id: string) => {
    setResumeDataWithHistory(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill.id !== id),
    }), true)
    triggerSave()
  }, [setResumeDataWithHistory, triggerSave])

  const addLanguage = useCallback(() => {
    const id = crypto.randomUUID()
    setResumeDataWithHistory(prev => ({
      ...prev,
      languages: [...prev.languages, { id, name: '', level: 'Intermediate' }],
    }), true)
    triggerSave()
  }, [setResumeDataWithHistory, triggerSave])

  const updateLanguage = useCallback((id: string, data: Partial<ResumeData['languages'][0]>) => {
    setResumeDataWithHistory(prev => ({
      ...prev,
      languages: prev.languages.map(lang => lang.id === id ? { ...lang, ...data } : lang),
    }), false)
    triggerSave()
  }, [setResumeDataWithHistory, triggerSave])

  const removeLanguage = useCallback((id: string) => {
    setResumeDataWithHistory(prev => ({
      ...prev,
      languages: prev.languages.filter(lang => lang.id !== id),
    }), true)
    triggerSave()
  }, [setResumeDataWithHistory, triggerSave])

  const addProject = useCallback(() => {
    const id = crypto.randomUUID()
    setResumeDataWithHistory(prev => ({
      ...prev,
      projects: [...prev.projects, { id, title: '', description: '', technologies: '', projectUrl: '', githubUrl: '' }],
    }), true)
    triggerSave()
  }, [setResumeDataWithHistory, triggerSave])

  const updateProject = useCallback((id: string, data: Partial<ResumeData['projects'][0]>) => {
    setResumeDataWithHistory(prev => ({
      ...prev,
      projects: prev.projects.map(proj => proj.id === id ? { ...proj, ...data } : proj),
    }), false)
    triggerSave()
  }, [setResumeDataWithHistory, triggerSave])

  const removeProject = useCallback((id: string) => {
    setResumeDataWithHistory(prev => ({
      ...prev,
      projects: prev.projects.filter(proj => proj.id !== id),
    }), true)
    triggerSave()
  }, [setResumeDataWithHistory, triggerSave])

  const addCertificate = useCallback(() => {
    const id = crypto.randomUUID()
    setResumeDataWithHistory(prev => ({
      ...prev,
      certificates: [...prev.certificates, { id, name: '', organization: '', issueDate: '', credentialUrl: '' }],
    }), true)
    triggerSave()
  }, [setResumeDataWithHistory, triggerSave])

  const updateCertificate = useCallback((id: string, data: Partial<ResumeData['certificates'][0]>) => {
    setResumeDataWithHistory(prev => ({
      ...prev,
      certificates: prev.certificates.map(cert => cert.id === id ? { ...cert, ...data } : cert),
    }), false)
    triggerSave()
  }, [setResumeDataWithHistory, triggerSave])

  const removeCertificate = useCallback((id: string) => {
    setResumeDataWithHistory(prev => ({
      ...prev,
      certificates: prev.certificates.filter(cert => cert.id !== id),
    }), true)
    triggerSave()
  }, [setResumeDataWithHistory, triggerSave])

  const addCustomSection = useCallback(() => {
    const id = crypto.randomUUID()
    setResumeDataWithHistory(prev => {
      const newCustom = { id, title: 'Custom Section', content: '' }
      const newSection: ResumeSection = { id, type: 'custom', title: 'Custom Section', enabled: true, icon: 'BookOpen' }
      return {
        ...prev,
        customSections: [...prev.customSections, newCustom],
        sections: [...prev.sections, newSection],
      }
    }, true)
    triggerSave()
  }, [setResumeDataWithHistory, triggerSave])

  const updateCustomSection = useCallback((id: string, data: Partial<ResumeData['customSections'][0]>) => {
    setResumeDataWithHistory(prev => {
      const updatedCustoms = prev.customSections.map(sec => sec.id === id ? { ...sec, ...data } : sec)
      const updatedSections = prev.sections.map(sec => {
        if (sec.id === id) {
          return { ...sec, title: data.title !== undefined ? data.title : sec.title }
        }
        return sec
      })
      return {
        ...prev,
        customSections: updatedCustoms,
        sections: updatedSections,
      }
    }, false)
    triggerSave()
  }, [setResumeDataWithHistory, triggerSave])

  const removeCustomSection = useCallback((id: string) => {
    setResumeDataWithHistory(prev => ({
      ...prev,
      customSections: prev.customSections.filter(sec => sec.id !== id),
      sections: prev.sections.filter(sec => sec.id !== id),
    }), true)
    triggerSave()
  }, [setResumeDataWithHistory, triggerSave])

  const updateSections = useCallback((sections: ResumeSection[]) => {
    setResumeDataWithHistory(prev => ({ ...prev, sections }), true)
    triggerSave()
  }, [setResumeDataWithHistory, triggerSave])

  const toggleSection = useCallback((id: string) => {
    setResumeDataWithHistory(prev => ({
      ...prev,
      sections: prev.sections.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s),
    }), true)
    triggerSave()
  }, [setResumeDataWithHistory, triggerSave])

  const updateTemplate = useCallback((template: string) => {
    setResumeDataWithHistory(prev => ({ ...prev, template }), true)
    triggerSave()
  }, [setResumeDataWithHistory, triggerSave])

  const updateCustomization = useCallback((customization: Partial<ResumeData['customization']>) => {
    setResumeDataWithHistory(prev => ({ ...prev, customization: { ...prev.customization, ...customization } }), false)
    triggerSave()
  }, [setResumeDataWithHistory, triggerSave])

  const updateTitle = useCallback((title: string) => {
    setResumeDataWithHistory(prev => ({ ...prev, title }), false)
    triggerSave()
  }, [setResumeDataWithHistory, triggerSave])

  const completionPercentage = calculateCompletion(resumeData)

  return (
    <ResumeContext.Provider value={{
      resumeData,
      activeSection,
      setActiveSection,
      updatePersonalInfo,
      updateSummary,
      addWorkExperience,
      updateWorkExperience,
      removeWorkExperience,
      reorderWorkExperience,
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
      addCustomSection,
      updateCustomSection,
      removeCustomSection,
      updateSections,
      toggleSection,
      updateTemplate,
      updateCustomization,
      updateTitle,
      saveStatus,
      completionPercentage,
      undo,
      redo,
      canUndo: past.length > 0,
      canRedo: future.length > 0,
    }}>
      {children}
    </ResumeContext.Provider>
  )
}

export function useResume() {
  const context = useContext(ResumeContext)
  if (!context) throw new Error('useResume must be used within a ResumeProvider')
  return context
}

