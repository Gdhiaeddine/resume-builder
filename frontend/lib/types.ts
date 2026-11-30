export interface PersonalInfo {
  photo: string
  firstName: string
  lastName: string
  title: string
  email: string
  phone: string
  country: string
  city: string
  address: string
  linkedin: string
  portfolio: string
  github: string
  website: string
  birthday: string
  nationality: string
}

export interface WorkExperience {
  id: string
  company: string
  position: string
  location: string
  employmentType: string
  startDate: string
  endDate: string
  currentlyWorking: boolean
  description: string
}

export interface Education {
  id: string
  university: string
  degree: string
  fieldOfStudy: string
  grade: string
  startDate: string
  endDate: string
  description: string
}

export interface Skill {
  id: string
  name: string
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert'
}

export interface Language {
  id: string
  name: string
  level: string
}

export interface Project {
  id: string
  title: string
  description: string
  technologies: string
  projectUrl: string
  githubUrl: string
}

export interface Certificate {
  id: string
  name: string
  organization: string
  issueDate: string
  credentialUrl: string
}

export interface CustomSection {
  id: string
  title: string
  content: string
}

export interface ResumeSection {
  id: string
  type: string
  title: string
  enabled: boolean
  icon: string
}

export interface ResumeTemplate {
  id: string
  name: string
  description: string
  preview: string
}

export interface ResumeCustomization {
  primaryColor: string
  accentColor: string
  fontFamily: string
  fontSize: number
  spacing: number
  margins: number
  headerStyle: 'standard' | 'compact' | 'wide'
  sectionDivider: 'line' | 'dots' | 'none'
  showIcons: boolean
  photoShape: 'circle' | 'square' | 'rounded'
  pageSize: 'A4' | 'Letter'
}

export interface ResumeData {
  title: string
  personalInfo: PersonalInfo
  summary: string
  workExperience: WorkExperience[]
  education: Education[]
  skills: Skill[]
  languages: Language[]
  projects: Project[]
  certificates: Certificate[]
  customSections: CustomSection[]
  sections: ResumeSection[]
  template: string
  customization: ResumeCustomization
}

export type ActiveSection = 
  | 'personal'
  | 'summary'
  | 'experience'
  | 'education'
  | 'skills'
  | 'languages'
  | 'projects'
  | 'certificates'
  | 'custom'
  | null
