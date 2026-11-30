export interface ArticleAuthor {
  name: string
  avatar: string
  role: string
  bio: string
  social: {
    twitter?: string
    linkedin?: string
    github?: string
  }
}

export interface Article {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  category: string
  tags: string[]
  author: ArticleAuthor
  publishedAt: string
  updatedAt: string
  readingTime: number
  wordCount: number
  views: number
  likes: number
  coverImage: string
  faqs: { question: string; answer: string }[]
}

export interface TableOfContentsItem {
  id: string
  title: string
  level: number
}

export const authors: Record<string, ArticleAuthor> = {
  sarah: {
    name: 'Sarah Mitchell',
    avatar: '/avatars/sarah.jpg',
    role: 'Career Expert & Resume Strategist',
    bio: 'Sarah is a certified career coach with over 10 years of experience helping professionals land their dream jobs. She has reviewed 50,000+ resumes and specializes in ATS optimization and executive positioning.',
    social: {
      twitter: 'https://twitter.com/sarahmitchell',
      linkedin: 'https://linkedin.com/in/sarahmitchell',
    },
  },
  james: {
    name: 'James Chen',
    avatar: '/avatars/james.jpg',
    role: 'HR Specialist & Talent Acquisition',
    bio: 'James spent 8 years as a senior recruiter at Fortune 500 companies before joining ResumePro. He brings insider knowledge of what hiring managers actually look for in resumes.',
    social: {
      twitter: 'https://twitter.com/jameschen',
      linkedin: 'https://linkedin.com/in/jameschen',
    },
  },
  emily: {
    name: 'Emily Rodriguez',
    avatar: '/avatars/emily.jpg',
    role: 'Professional Resume Writer',
    bio: 'Emily is a Master Resume Writer with credentials from the Professional Association of Resume Writers. She has helped 10,000+ clients create compelling resumes that get results.',
    social: {
      twitter: 'https://twitter.com/emilyrodriguez',
      linkedin: 'https://linkedin.com/in/emilyrodriguez',
    },
  },
}

export const sampleArticle: Article = {
  id: '1',
  title: 'How to Write a Resume in 2026: The Complete Guide',
  slug: 'how-to-write-a-resume-2026',
  excerpt:
    'Learn how to write a professional resume that stands out in 2026. This comprehensive guide covers formatting, content, keywords, and ATS optimization to help you land your dream job.',
  content: '',
  category: 'Resume Writing',
  tags: ['resume', 'resume tips', 'job search', 'ATS', 'career advice'],
  author: authors.sarah,
  publishedAt: '2026-01-15',
  updatedAt: '2026-01-20',
  readingTime: 12,
  wordCount: 3200,
  views: 15420,
  likes: 892,
  coverImage: '/blog/resume-2026.jpg',
  faqs: [
    {
      question: 'How long should a resume be in 2026?',
      answer:
        'For most professionals, a one-page resume is ideal. Senior executives and those with 10+ years of experience may use two pages. Always prioritize relevance over length.',
    },
    {
      question: 'What is the best resume format for 2026?',
      answer:
        'The reverse-chronological format remains the most popular and ATS-friendly. It lists your most recent experience first, making it easy for recruiters to see your career progression.',
    },
    {
      question: 'Do I need a resume summary or objective?',
      answer:
        'A resume summary is recommended for experienced professionals, while a resume objective works better for entry-level candidates. Both should be concise and tailored to the job.',
    },
    {
      question: 'How many skills should I list on my resume?',
      answer:
        'List 8-12 relevant skills that match the job description. Include a mix of hard skills (technical abilities) and soft skills (communication, leadership).',
    },
    {
      question: 'Should I include references on my resume?',
      answer:
        'No, you do not need to include references on your resume. Instead, prepare a separate reference list and provide it when asked during the interview process.',
    },
    {
      question: 'How do I handle employment gaps on my resume?',
      answer:
        'Address gaps honestly. You can use a functional resume format, highlight relevant activities during the gap (freelancing, volunteering, courses), or briefly explain the gap in your cover letter.',
    },
  ],
}

export const tableOfContents: TableOfContentsItem[] = [
  { id: 'introduction', title: 'Introduction', level: 1 },
  { id: 'choose-format', title: 'Choose the Right Resume Format', level: 1 },
  { id: 'contact-info', title: 'Include Contact Information', level: 1 },
  { id: 'resume-summary', title: 'Write a Compelling Resume Summary', level: 1 },
  { id: 'work-experience', title: 'Highlight Your Work Experience', level: 1 },
  { id: 'education', title: 'Add Your Education', level: 1 },
  { id: 'skills', title: 'List Your Skills', level: 1 },
  { id: 'ats-optimization', title: 'Optimize for ATS Systems', level: 1 },
  { id: 'keywords', title: 'Use Relevant Keywords', level: 2 },
  { id: 'formatting', title: 'Formatting Best Practices', level: 2 },
  { id: 'common-mistakes', title: 'Common Resume Mistakes to Avoid', level: 1 },
  { id: 'final-tips', title: 'Final Tips for Resume Success', level: 1 },
  { id: 'conclusion', title: 'Conclusion', level: 1 },
]

export function getArticleBySlug(slug: string): Article | null {
  if (slug === sampleArticle.slug) {
    return sampleArticle
  }
  return null
}

export function getRelatedArticles(currentSlug: string): Article[] {
  return [
    {
      ...sampleArticle,
      id: '2',
      title: 'Best ATS Resume Format: Pass the Robot Test',
      slug: 'best-ats-resume-format',
      excerpt: 'ATS systems reject 75% of resumes before a human sees them.',
      category: 'ATS',
      readingTime: 10,
      views: 18200,
    },
    {
      ...sampleArticle,
      id: '3',
      title: 'Resume Summary Examples That Get Interviews',
      slug: 'resume-summary-examples',
      excerpt: 'Your resume summary is the first thing recruiters see.',
      category: 'Resume Writing',
      readingTime: 6,
      views: 11200,
    },
    {
      ...sampleArticle,
      id: '4',
      title: 'Top 10 Resume Mistakes That Get You Rejected',
      slug: 'top-resume-mistakes',
      excerpt: 'Avoid these common resume mistakes that lead to instant rejection.',
      category: 'Resume Writing',
      readingTime: 8,
      views: 16800,
    },
    {
      ...sampleArticle,
      id: '5',
      title: 'How to Write Work Experience on Your Resume',
      slug: 'write-work-experience',
      excerpt: 'Your work experience section is the most important part of your resume.',
      category: 'Resume Writing',
      readingTime: 8,
      views: 9800,
    },
  ].filter((a) => a.slug !== currentSlug)
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function formatViews(count: number): string {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}k`
  }
  return count.toString()
}
