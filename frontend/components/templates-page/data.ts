export interface Template {
  id: string
  name: string
  description: string
  category: string[]
  industry: string[]
  style: 'modern' | 'minimal' | 'executive' | 'creative' | 'classic' | 'technical' | 'academic'
  experienceLevel: string[]
  hasPhoto: boolean
  atsScore: number
  rating: number
  downloads: number
  colors: string[]
  popular: boolean
  atsFriendly: boolean
  preview: string
}

export interface FilterState {
  search: string
  category: string
  industry: string
  style: string
  experienceLevel: string
  atsRating: string
  hasPhoto: string
}

export const categories = [
  'All',
  'Most Popular',
  'ATS Friendly',
  'Professional',
  'Minimal',
  'Executive',
  'Creative',
  'Technical',
  'Student',
  'Graduate',
  'Corporate',
  'Academic',
  'Healthcare',
  'Marketing',
  'Sales',
  'Finance',
  'Engineering',
  'Design',
  'IT',
] as const

export const industries = [
  'Technology',
  'Healthcare',
  'Finance',
  'Marketing',
  'Sales',
  'Engineering',
  'Design',
  'Education',
  'Legal',
  'Consulting',
  'Human Resources',
  'Operations',
] as const

export const styles = [
  'Modern',
  'Minimal',
  'Executive',
  'Creative',
  'Classic',
  'Technical',
  'Academic',
] as const

export const experienceLevels = [
  'Entry Level',
  'Mid Level',
  'Senior Level',
  'Executive',
  'Student',
] as const

export const templates: Template[] = [
  {
    id: 'modern',
    name: 'Modern',
    description: 'Clean and contemporary design with a bold blue accent. Perfect for tech professionals and modern industries.',
    category: ['Most Popular', 'ATS Friendly', 'Professional', 'Technical', 'IT'],
    industry: ['Technology', 'Marketing', 'Design', 'Engineering'],
    style: 'modern',
    experienceLevel: ['Mid Level', 'Senior Level'],
    hasPhoto: true,
    atsScore: 98,
    rating: 5,
    downloads: 45200,
    colors: ['#2563EB', '#1E40AF', '#3B82F6', '#10B981', '#F59E0B'],
    popular: true,
    atsFriendly: true,
    preview: '/templates/modern-preview.png',
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Swiss-inspired design with maximum whitespace. ATS-optimized for maximum compatibility.',
    category: ['ATS Friendly', 'Minimal', 'Professional'],
    industry: ['Finance', 'Legal', 'Consulting', 'Operations'],
    style: 'minimal',
    experienceLevel: ['Mid Level', 'Senior Level', 'Executive'],
    hasPhoto: false,
    atsScore: 99,
    rating: 5,
    downloads: 38100,
    colors: ['#0F172A', '#334155', '#64748B', '#94A3B8', '#CBD5E1'],
    popular: true,
    atsFriendly: true,
    preview: '/templates/minimal-preview.png',
  },
  {
    id: 'executive',
    name: 'Executive',
    description: 'Navy and gold luxury design for C-suite and senior leadership positions.',
    category: ['Executive', 'Professional'],
    industry: ['Finance', 'Consulting', 'Legal', 'Operations'],
    style: 'executive',
    experienceLevel: ['Senior Level', 'Executive'],
    hasPhoto: true,
    atsScore: 97,
    rating: 5,
    downloads: 21800,
    colors: ['#1E3A5F', '#C9A227', '#D4AF37', '#F5F5DC', '#FFFFFF'],
    popular: false,
    atsFriendly: true,
    preview: '/templates/executive-preview.png',
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Bold coral accent with asymmetric layout. Stand out in creative industries.',
    category: ['Creative', 'Professional'],
    industry: ['Design', 'Marketing', 'Media'],
    style: 'creative',
    experienceLevel: ['Entry Level', 'Mid Level'],
    hasPhoto: true,
    atsScore: 94,
    rating: 5,
    downloads: 18500,
    colors: ['#E8725C', '#FF6B6B', '#FFA07A', '#FFD93D', '#6BCB77'],
    popular: false,
    atsFriendly: false,
    preview: '/templates/creative-preview.png',
  },
  {
    id: 'classic',
    name: 'Classic',
    description: 'Timeless serif typography with formal structure. Perfect for traditional industries.',
    category: ['ATS Friendly', 'Classic', 'Professional'],
    industry: ['Education', 'Legal', 'Healthcare', 'Government'],
    style: 'classic',
    experienceLevel: ['Mid Level', 'Senior Level', 'Executive'],
    hasPhoto: false,
    atsScore: 99,
    rating: 5,
    downloads: 29400,
    colors: ['#000000', '#333333', '#666666', '#999999', '#CCCCCC'],
    popular: true,
    atsFriendly: true,
    preview: '/templates/classic-preview.png',
  },
  {
    id: 'technical',
    name: 'Technical',
    description: 'Dark theme with monospaced typography. Inspired by GitHub and Vercel.',
    category: ['Technical', 'Creative'],
    industry: ['Technology', 'Engineering', 'Design'],
    style: 'technical',
    experienceLevel: ['Mid Level', 'Senior Level'],
    hasPhoto: false,
    atsScore: 98,
    rating: 5,
    downloads: 15600,
    colors: ['#0D1117', '#58A6FF', '#3FB950', '#BC8CFF', '#8B949E'],
    popular: false,
    atsFriendly: true,
    preview: '/templates/technical-preview.png',
  },
]

export const testimonials = [
  {
    id: '1',
    name: 'Sarah Chen',
    role: 'Software Engineer at Google',
    avatar: '/avatars/sarah.jpg',
    rating: 5,
    text: 'The Modern template helped me land my dream job at Google. The ATS score gave me confidence that my resume would be seen by recruiters.',
  },
  {
    id: '2',
    name: 'Michael Rodriguez',
    role: 'Marketing Director at Netflix',
    avatar: '/avatars/michael.jpg',
    rating: 5,
    text: 'I tried dozens of resume builders. ResumePro templates are in a different league. The Creative template made my portfolio stand out.',
  },
  {
    id: '3',
    name: 'Emily Watson',
    role: 'Data Scientist at Meta',
    avatar: '/avatars/emily.jpg',
    rating: 5,
    text: 'The Technical template is perfect for engineering roles. Dark theme, monospaced fonts - it speaks the language of tech.',
  },
  {
    id: '4',
    name: 'James Park',
    role: 'VP of Sales at Salesforce',
    avatar: '/avatars/james.jpg',
    rating: 5,
    text: 'Upgraded my resume with the Executive template. Got 3 interview calls within a week. Worth every penny.',
  },
  {
    id: '5',
    name: 'Priya Sharma',
    role: 'UX Designer at Airbnb',
    avatar: '/avatars/priya.jpg',
    rating: 5,
    text: 'As a designer, I appreciate the attention to detail. The Creative template is a work of art. Landed my dream role!',
  },
  {
    id: '6',
    name: 'David Kim',
    role: 'Cloud Architect at AWS',
    avatar: '/avatars/david.jpg',
    rating: 5,
    text: 'The Technical template with its skill matrix feature is brilliant. Recruiters can instantly see my tech stack.',
  },
]

export const comparisonFeatures = [
  {
    title: 'ATS Optimized',
    description: 'Pass applicant tracking systems with flying colors. Our templates are tested against 50+ ATS platforms.',
    icon: 'Shield',
  },
  {
    title: 'Recruiter Approved',
    description: 'Designed with hiring experts. Every template follows recruiter best practices.',
    icon: 'Users',
  },
  {
    title: 'Professionally Designed',
    description: 'Beautiful typography and layouts. Crafted by senior designers with 10+ years experience.',
    icon: 'Palette',
  },
]

export const howToChoose = [
  {
    title: 'Industry',
    description: 'Different industries have different expectations. Tech loves clean, finance loves classic.',
    icon: 'Building2',
  },
  {
    title: 'Experience',
    description: 'Entry level? Highlight education. Senior? Lead with achievements.',
    icon: 'TrendingUp',
  },
  {
    title: 'Career Level',
    description: 'C-suite needs executive templates. Students need education-focused layouts.',
    icon: 'Award',
  },
  {
    title: 'Personal Style',
    description: 'Your resume reflects you. Choose a template that matches your personality.',
    icon: 'Sparkles',
  },
  {
    title: 'ATS Requirements',
    description: 'Some companies use strict ATS. Choose ATS-friendly templates for maximum compatibility.',
    icon: 'FileCheck',
  },
]

export const templateColors: Record<string, string[]> = {
  modern: ['#2563EB', '#1E40AF', '#3B82F6', '#10B981', '#F59E0B'],
  minimal: ['#0F172A', '#334155', '#64748B', '#94A3B8', '#CBD5E1'],
  executive: ['#1E3A5F', '#C9A227', '#D4AF37', '#F5F5DC', '#FFFFFF'],
  creative: ['#E8725C', '#FF6B6B', '#FFA07A', '#FFD93D', '#6BCB77'],
  classic: ['#000000', '#333333', '#666666', '#999999', '#CCCCCC'],
  technical: ['#0D1117', '#58A6FF', '#3FB950', '#BC8CFF', '#8B949E'],
  student: ['#6366F1', '#8B5CF6', '#A78BFA', '#C4B5FD', '#EDE9FE'],
  corporate: ['#1E293B', '#334155', '#475569', '#64748B', '#94A3B8'],
  academic: ['#1E3A5F', '#2C5282', '#3182CE', '#4299E1', '#90CDF4'],
  healthcare: ['#0077B6', '#00B4D8', '#90E0EF', '#CAF0F8', '#FFFFFF'],
}

export function formatDownloads(count: number): string {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}k`
  }
  return count.toString()
}

export function filterTemplates(templates: Template[], filters: FilterState): Template[] {
  return templates.filter(template => {
    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      if (
        !template.name.toLowerCase().includes(searchLower) &&
        !template.description.toLowerCase().includes(searchLower)
      ) {
        return false
      }
    }

    if (filters.category && filters.category !== 'All') {
      if (filters.category === 'Most Popular' && !template.popular) return false
      if (filters.category === 'ATS Friendly' && !template.atsFriendly) return false
      if (!['Most Popular', 'ATS Friendly'].includes(filters.category) && !template.category.includes(filters.category)) {
        return false
      }
    }

    if (filters.industry && !template.industry.includes(filters.industry)) {
      return false
    }

    if (filters.style && template.style !== filters.style.toLowerCase()) {
      return false
    }

    if (filters.experienceLevel && !template.experienceLevel.includes(filters.experienceLevel)) {
      return false
    }

    if (filters.atsRating) {
      const minScore = parseInt(filters.atsRating)
      if (template.atsScore < minScore) return false
    }

    if (filters.hasPhoto === 'yes' && !template.hasPhoto) return false
    if (filters.hasPhoto === 'no' && template.hasPhoto) return false

    return true
  })
}
