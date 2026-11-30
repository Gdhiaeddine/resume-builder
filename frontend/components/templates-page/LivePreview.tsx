import { ModernTemplate } from '@/components/templates/ModernTemplate'
import { MinimalTemplate } from '@/components/templates/MinimalTemplate'
import { ExecutiveTemplate } from '@/components/templates/ExecutiveTemplate'
import { CreativeTemplate } from '@/components/templates/CreativeTemplate'
import { ClassicTemplate } from '@/components/templates/ClassicTemplate'
import { TechnicalTemplate } from '@/components/templates/TechnicalTemplate'
import { ResumeData } from '@/lib/types'

export const sampleResumeData: ResumeData = {
  title: 'Jane Doe - Resume',
  personalInfo: {
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=256&h=256&q=80',
    firstName: 'Jane',
    lastName: 'Doe',
    title: 'Senior Software Engineer',
    email: 'jane.doe@example.com',
    phone: '+1 (555) 019-2834',
    country: 'United States',
    city: 'San Francisco',
    address: '',
    linkedin: 'linkedin.com/in/janedoe',
    portfolio: 'janedoe.dev',
    github: 'github.com/janedoe',
    website: 'janedoe.com',
    birthday: '',
    nationality: '',
  },
  summary: 'Senior Full Stack Engineer with 8+ years of experience specializing in high-performance web systems. Expert in TypeScript, Next.js, React, and Node.js.',
  workExperience: [
    {
      id: 'exp1',
      company: 'Global Tech Corp',
      position: 'Senior Engineer',
      location: 'San Francisco, CA',
      startDate: '2021-06',
      endDate: '',
      currentlyWorking: true,
      employmentType: 'Full-time',
      description: 'Led architecture design for core dashboard platform, boosting responsiveness by 45%.\nMentored junior developers and instituted automated testing standards.'
    },
    {
      id: 'exp2',
      company: 'App Creators Studio',
      position: 'Software Engineer',
      location: 'Boston, MA',
      startDate: '2018-09',
      endDate: '2021-05',
      currentlyWorking: false,
      employmentType: 'Full-time',
      description: 'Developed and optimized client-facing web applications using Redux and Next.js.'
    }
  ],
  education: [
    {
      id: 'edu1',
      university: 'State University of Technology',
      degree: 'B.S.',
      fieldOfStudy: 'Computer Science',
      startDate: '2014-09',
      endDate: '2018-06',
      grade: '3.9 GPA',
      description: 'Graduated summa cum laude.'
    }
  ],
  skills: [
    { id: 's1', name: 'React / Next.js', level: 'Expert' },
    { id: 's2', name: 'TypeScript', level: 'Expert' },
    { id: 's3', name: 'Node.js', level: 'Advanced' },
    { id: 's4', name: 'Cloud Infrastructure', level: 'Advanced' }
  ],
  languages: [
    { id: 'l1', name: 'English', level: 'Native' },
    { id: 'l2', name: 'French', level: 'Intermediate' }
  ],
  projects: [
    {
      id: 'p1',
      title: 'DevScale Dashboard',
      description: 'A modular monitoring platform for serverless database functions.',
      technologies: 'Next.js, Serverless, TailwindCSS',
      projectUrl: 'devscale.example.com',
      githubUrl: 'github.com/janedoe/devscale'
    }
  ],
  certificates: [
    {
      id: 'c1',
      name: 'AWS Certified Solutions Architect',
      organization: 'Amazon Web Services',
      issueDate: '2023-04',
      credentialUrl: ''
    }
  ],
  customSections: [],
  sections: [
    { id: 'personal', type: 'personal', title: 'Personal Info', enabled: true, icon: 'User' },
    { id: 'summary', type: 'summary', title: 'Profile', enabled: true, icon: 'FileText' },
    { id: 'experience', type: 'experience', title: 'Experience', enabled: true, icon: 'Briefcase' },
    { id: 'education', type: 'education', title: 'Education', enabled: true, icon: 'GraduationCap' },
    { id: 'skills', type: 'skills', title: 'Skills Matrix', enabled: true, icon: 'Star' },
    { id: 'languages', type: 'languages', title: 'Languages', enabled: true, icon: 'Globe' },
    { id: 'projects', type: 'projects', title: 'Featured Projects', enabled: true, icon: 'FolderOpen' },
    { id: 'certificates', type: 'certificates', title: 'Certifications', enabled: true, icon: 'Award' }
  ],
  template: 'modern',
  customization: {
    primaryColor: '#2563EB',
    accentColor: '#1E40AF',
    fontFamily: 'Inter',
    fontSize: 13,
    spacing: 1.15,
    margins: 1,
    headerStyle: 'standard',
    sectionDivider: 'line',
    showIcons: true,
    photoShape: 'circle',
    pageSize: 'A4'
  }
}

export function RenderLiveTemplate({ templateId }: { templateId: string }) {
  const customizedData: ResumeData = {
    ...sampleResumeData,
    template: templateId,
    customization: {
      ...sampleResumeData.customization,
      primaryColor: templateId === 'modern' ? '#2563EB' 
                    : templateId === 'minimal' ? '#0F172A'
                    : templateId === 'executive' ? '#B8860B'
                    : templateId === 'creative' ? '#E8725C'
                    : templateId === 'classic' ? '#111111'
                    : '#2563EB' // technical (blue)
    }
  }

  switch (templateId) {
    case 'modern':
      return <ModernTemplate data={customizedData} />
    case 'minimal':
      return <MinimalTemplate data={customizedData} />
    case 'executive':
      return <ExecutiveTemplate data={customizedData} />
    case 'creative':
      return <CreativeTemplate data={customizedData} />
    case 'classic':
      return <ClassicTemplate data={customizedData} />
    case 'technical':
      return <TechnicalTemplate data={customizedData} />
    default:
      return <ModernTemplate data={customizedData} />
  }
}
