export interface Article {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  category: string
  tags: string[]
  author: Author
  publishedAt: string
  readingTime: number
  views: number
  likes: number
  featured: boolean
  coverImage: string
}

export interface Author {
  name: string
  avatar: string
  role: string
}

export const authors: Record<string, Author> = {
  sarah: {
    name: 'Sarah Mitchell',
    avatar: '/avatars/sarah.jpg',
    role: 'Career Expert',
  },
  james: {
    name: 'James Chen',
    avatar: '/avatars/james.jpg',
    role: 'HR Specialist',
  },
  emily: {
    name: 'Emily Rodriguez',
    avatar: '/avatars/emily.jpg',
    role: 'Resume Writer',
  },
  david: {
    name: 'David Park',
    avatar: '/avatars/david.jpg',
    role: 'Job Search Strategist',
  },
  lisa: {
    name: 'Lisa Thompson',
    avatar: '/avatars/lisa.jpg',
    role: 'Career Coach',
  },
}

export const categories = [
  'Resume Writing',
  'Resume Templates',
  'Cover Letters',
  'Interview Tips',
  'Career Advice',
  'Job Search',
  'ATS',
  'LinkedIn',
  'Remote Jobs',
  'Students',
  'Fresh Graduates',
  'Software Engineering',
  'Marketing',
  'Design',
  'Healthcare',
  'Finance',
  'Human Resources',
  'Career Growth',
] as const

export const popularTopics = [
  { title: 'Resume Builder', slug: 'resume-builder', count: 45 },
  { title: 'Resume Examples', slug: 'resume-examples', count: 38 },
  { title: 'ATS Resume', slug: 'ats-resume', count: 32 },
  { title: 'Cover Letter', slug: 'cover-letter', count: 28 },
  { title: 'Interview Questions', slug: 'interview-questions', count: 42 },
  { title: 'Career Tips', slug: 'career-tips', count: 35 },
  { title: 'LinkedIn', slug: 'linkedin', count: 22 },
  { title: 'Salary Negotiation', slug: 'salary-negotiation', count: 18 },
  { title: 'Job Applications', slug: 'job-applications', count: 25 },
  { title: 'Professional Skills', slug: 'professional-skills', count: 20 },
] as const

export const articles: Article[] = [
  {
    id: '1',
    title: 'How to Write a Resume in 2026: Complete Guide',
    slug: 'how-to-write-resume-2026',
    excerpt:
      'Learn how to write a professional resume that stands out in 2026. This comprehensive guide covers formatting, content, keywords, and ATS optimization.',
    content: '',
    category: 'Resume Writing',
    tags: ['resume', 'resume tips', 'job search'],
    author: authors.sarah,
    publishedAt: '2026-01-15',
    readingTime: 12,
    views: 15420,
    likes: 892,
    featured: true,
    coverImage: '/blog/resume-2026.jpg',
  },
  {
    id: '2',
    title: 'Best Resume Templates for Software Engineers in 2026',
    slug: 'best-resume-templates-software-engineers',
    excerpt:
      'Discover the top resume templates designed specifically for software engineers. ATS-friendly, modern, and professional layouts that highlight your technical skills.',
    content: '',
    category: 'Resume Templates',
    tags: ['software engineering', 'templates', 'tech'],
    author: authors.james,
    publishedAt: '2026-01-12',
    readingTime: 8,
    views: 12350,
    likes: 743,
    featured: false,
    coverImage: '/blog/engineer-templates.jpg',
  },
  {
    id: '3',
    title: 'Resume vs CV: What\'s the Difference and When to Use Each',
    slug: 'resume-vs-cv-difference',
    excerpt:
      'Understand the key differences between a resume and a CV. Learn when to use each format and how to tailor your application for different countries and industries.',
    content: '',
    category: 'Resume Writing',
    tags: ['resume', 'cv', 'formatting'],
    author: authors.emily,
    publishedAt: '2026-01-10',
    readingTime: 7,
    views: 9870,
    likes: 621,
    featured: false,
    coverImage: '/blog/resume-vs-cv.jpg',
  },
  {
    id: '4',
    title: 'Best ATS Resume Format: Pass the Robot Test',
    slug: 'best-ats-resume-format',
    excerpt:
      'ATS systems reject 75% of resumes before a human sees them. Learn the best ATS resume format to ensure your application gets through.',
    content: '',
    category: 'ATS',
    tags: ['ats', 'resume format', 'job search'],
    author: authors.david,
    publishedAt: '2026-01-08',
    readingTime: 10,
    views: 18200,
    likes: 1105,
    featured: false,
    coverImage: '/blog/ats-resume.jpg',
  },
  {
    id: '5',
    title: 'How to Create Your First Resume (With No Experience)',
    slug: 'create-first-resume-no-experience',
    excerpt:
      'Writing your first resume can be overwhelming. This guide shows you how to create a compelling resume even without work experience.',
    content: '',
    category: 'Students',
    tags: ['students', 'entry level', 'first resume'],
    author: authors.lisa,
    publishedAt: '2026-01-06',
    readingTime: 9,
    views: 14500,
    likes: 987,
    featured: false,
    coverImage: '/blog/first-resume.jpg',
  },
  {
    id: '6',
    title: 'Resume Summary Examples That Get Interviews',
    slug: 'resume-summary-examples',
    excerpt:
      'Your resume summary is the first thing recruiters see. Learn how to write a powerful summary with these proven examples.',
    content: '',
    category: 'Resume Writing',
    tags: ['resume summary', 'resume tips', 'interviews'],
    author: authors.sarah,
    publishedAt: '2026-01-04',
    readingTime: 6,
    views: 11200,
    likes: 756,
    featured: false,
    coverImage: '/blog/resume-summary.jpg',
  },
  {
    id: '7',
    title: 'Resume Objective Examples for Every Career Level',
    slug: 'resume-objective-examples',
    excerpt:
      'A resume objective can make or break your application. See examples for entry-level, mid-career, and executive positions.',
    content: '',
    category: 'Resume Writing',
    tags: ['resume objective', 'career level', 'resume tips'],
    author: authors.emily,
    publishedAt: '2026-01-02',
    readingTime: 7,
    views: 8900,
    likes: 543,
    featured: false,
    coverImage: '/blog/resume-objective.jpg',
  },
  {
    id: '8',
    title: 'Best Fonts for Resumes: Typography Guide',
    slug: 'best-fonts-resumes',
    excerpt:
      'The right font can make your resume more readable and professional. Discover the best fonts for resumes and how to use them effectively.',
    content: '',
    category: 'Resume Writing',
    tags: ['fonts', 'typography', 'design'],
    author: authors.james,
    publishedAt: '2025-12-30',
    readingTime: 5,
    views: 7600,
    likes: 432,
    featured: false,
    coverImage: '/blog/best-fonts.jpg',
  },
  {
    id: '9',
    title: 'Top 10 Resume Mistakes That Get You Rejected',
    slug: 'top-resume-mistakes',
    excerpt:
      'Avoid these common resume mistakes that lead to instant rejection. Learn what recruiters really look for in a resume.',
    content: '',
    category: 'Resume Writing',
    tags: ['resume mistakes', 'resume tips', 'recruiters'],
    author: authors.david,
    publishedAt: '2025-12-28',
    readingTime: 8,
    views: 16800,
    likes: 1234,
    featured: false,
    coverImage: '/blog/resume-mistakes.jpg',
  },
  {
    id: '10',
    title: 'How to Pass ATS Systems: Complete Guide',
    slug: 'how-to-pass-ats-systems',
    excerpt:
      'Applicant Tracking Systems are the first barrier between you and your dream job. Learn how to optimize your resume to pass ATS screening.',
    content: '',
    category: 'ATS',
    tags: ['ats', 'job search', 'resume optimization'],
    author: authors.sarah,
    publishedAt: '2025-12-26',
    readingTime: 11,
    views: 21500,
    likes: 1567,
    featured: false,
    coverImage: '/blog/pass-ats.jpg',
  },
  {
    id: '11',
    title: 'Cover Letter Examples That Actually Work',
    slug: 'cover-letter-examples',
    excerpt:
      'A great cover letter can set you apart from other candidates. See real examples and templates that get results.',
    content: '',
    category: 'Cover Letters',
    tags: ['cover letter', 'examples', 'job application'],
    author: authors.emily,
    publishedAt: '2025-12-24',
    readingTime: 9,
    views: 13400,
    likes: 876,
    featured: false,
    coverImage: '/blog/cover-letter-examples.jpg',
  },
  {
    id: '12',
    title: 'LinkedIn Profile Tips: Optimize for Recruiters',
    slug: 'linkedin-profile-tips',
    excerpt:
      'Recruiters spend 6 seconds scanning a resume. Make your LinkedIn profile stand out with these optimization tips.',
    content: '',
    category: 'LinkedIn',
    tags: ['linkedin', 'profile', 'recruiters'],
    author: authors.james,
    publishedAt: '2025-12-22',
    readingTime: 7,
    views: 10200,
    likes: 654,
    featured: false,
    coverImage: '/blog/linkedin-tips.jpg',
  },
  {
    id: '13',
    title: 'Interview Questions and Answers: Top 50',
    slug: 'interview-questions-answers',
    excerpt:
      'Prepare for your next interview with these 50 common questions and expert-approved answers.',
    content: '',
    category: 'Interview Tips',
    tags: ['interview', 'questions', 'preparation'],
    author: authors.david,
    publishedAt: '2025-12-20',
    readingTime: 15,
    views: 25600,
    likes: 1890,
    featured: false,
    coverImage: '/blog/interview-questions.jpg',
  },
  {
    id: '14',
    title: 'How to Write Work Experience on Your Resume',
    slug: 'write-work-experience',
    excerpt:
      'Your work experience section is the most important part of your resume. Learn how to write bullet points that impress recruiters.',
    content: '',
    category: 'Resume Writing',
    tags: ['work experience', 'resume tips', 'bullet points'],
    author: authors.sarah,
    publishedAt: '2025-12-18',
    readingTime: 8,
    views: 9800,
    likes: 623,
    featured: false,
    coverImage: '/blog/work-experience.jpg',
  },
  {
    id: '15',
    title: 'Resume Skills Examples for Every Job',
    slug: 'resume-skills-examples',
    excerpt:
      'Not sure which skills to include on your resume? See examples for 50+ job titles and industries.',
    content: '',
    category: 'Resume Writing',
    tags: ['skills', 'resume tips', 'job titles'],
    author: authors.emily,
    publishedAt: '2025-12-16',
    readingTime: 10,
    views: 14300,
    likes: 912,
    featured: false,
    coverImage: '/blog/resume-skills.jpg',
  },
  {
    id: '16',
    title: 'Best Resume Templates for Students',
    slug: 'best-resume-templates-students',
    excerpt:
      'Students need resumes that highlight education, projects, and potential. Discover the best templates for student resumes.',
    content: '',
    category: 'Students',
    tags: ['students', 'templates', 'entry level'],
    author: authors.lisa,
    publishedAt: '2025-12-14',
    readingTime: 6,
    views: 8700,
    likes: 534,
    featured: false,
    coverImage: '/blog/student-templates.jpg',
  },
  {
    id: '17',
    title: 'Remote Job Resume Guide: Land Work-From-Home Jobs',
    slug: 'remote-job-resume-guide',
    excerpt:
      'Remote jobs are competitive. Learn how to tailor your resume to highlight remote work skills and experience.',
    content: '',
    category: 'Remote Jobs',
    tags: ['remote', 'work from home', 'resume'],
    author: authors.david,
    publishedAt: '2025-12-12',
    readingTime: 9,
    views: 11500,
    likes: 789,
    featured: false,
    coverImage: '/blog/remote-resume.jpg',
  },
  {
    id: '18',
    title: 'Marketing Resume Examples & Templates',
    slug: 'marketing-resume-examples',
    excerpt:
      'Marketing resumes need to showcase creativity and results. See examples that land interviews at top companies.',
    content: '',
    category: 'Marketing',
    tags: ['marketing', 'resume examples', 'templates'],
    author: authors.emily,
    publishedAt: '2025-12-10',
    readingTime: 8,
    views: 7200,
    likes: 467,
    featured: false,
    coverImage: '/blog/marketing-resume.jpg',
  },
  {
    id: '19',
    title: 'Nursing Resume Guide: Get Hired Faster',
    slug: 'nursing-resume-guide',
    excerpt:
      'Healthcare resumes require specific formatting and keywords. Learn how to create a nursing resume that gets results.',
    content: '',
    category: 'Healthcare',
    tags: ['nursing', 'healthcare', 'resume'],
    author: authors.sarah,
    publishedAt: '2025-12-08',
    readingTime: 10,
    views: 6800,
    likes: 423,
    featured: false,
    coverImage: '/blog/nursing-resume.jpg',
  },
  {
    id: '20',
    title: 'Graphic Designer Resume: Stand Out Creatively',
    slug: 'graphic-designer-resume',
    excerpt:
      'Your resume is your first design project. Learn how to create a graphic designer resume that showcases your skills.',
    content: '',
    category: 'Design',
    tags: ['graphic design', 'creative', 'portfolio'],
    author: authors.james,
    publishedAt: '2025-12-06',
    readingTime: 7,
    views: 5900,
    likes: 378,
    featured: false,
    coverImage: '/blog/design-resume.jpg',
  },
  {
    id: '21',
    title: 'Project Manager Resume: Complete Guide',
    slug: 'project-manager-resume',
    excerpt:
      'Project managers need to demonstrate leadership and results. See examples and templates for PM resumes.',
    content: '',
    category: 'Career Advice',
    tags: ['project management', 'leadership', 'resume'],
    author: authors.david,
    publishedAt: '2025-12-04',
    readingTime: 9,
    views: 8400,
    likes: 567,
    featured: false,
    coverImage: '/blog/pm-resume.jpg',
  },
  {
    id: '22',
    title: 'AI Resume Writing: How to Use AI to Build Your Resume',
    slug: 'ai-resume-writing',
    excerpt:
      'AI tools can help you write better resumes faster. Learn how to leverage AI while keeping your resume authentic.',
    content: '',
    category: 'Resume Writing',
    tags: ['ai', 'technology', 'resume writing'],
    author: authors.sarah,
    publishedAt: '2025-12-02',
    readingTime: 8,
    views: 19200,
    likes: 1345,
    featured: false,
    coverImage: '/blog/ai-resume.jpg',
  },
  {
    id: '23',
    title: 'Career Change Resume: How to Transition Industries',
    slug: 'career-change-resume',
    excerpt:
      'Changing careers? Your resume needs to bridge the gap between your past experience and future goals.',
    content: '',
    category: 'Career Advice',
    tags: ['career change', 'transition', 'resume'],
    author: authors.lisa,
    publishedAt: '2025-11-30',
    readingTime: 10,
    views: 10800,
    likes: 712,
    featured: false,
    coverImage: '/blog/career-change.jpg',
  },
  {
    id: '24',
    title: 'Internship Resume Guide: Land Your First Role',
    slug: 'internship-resume-guide',
    excerpt:
      'An internship resume needs to highlight potential over experience. Learn how to create a winning internship resume.',
    content: '',
    category: 'Students',
    tags: ['internship', 'students', 'entry level'],
    author: authors.emily,
    publishedAt: '2025-11-28',
    readingTime: 7,
    views: 9200,
    likes: 598,
    featured: false,
    coverImage: '/blog/internship-resume.jpg',
  },
  {
    id: '25',
    title: 'Entry-Level Resume: No Experience? No Problem',
    slug: 'entry-level-resume',
    excerpt:
      'Starting your career? Learn how to create an impressive entry-level resume that highlights your potential.',
    content: '',
    category: 'Fresh Graduates',
    tags: ['entry level', 'fresh graduates', 'first job'],
    author: authors.david,
    publishedAt: '2025-11-26',
    readingTime: 8,
    views: 12600,
    likes: 834,
    featured: false,
    coverImage: '/blog/entry-level.jpg',
  },
  {
    id: '26',
    title: 'Executive Resume Tips for C-Suite Leaders',
    slug: 'executive-resume-tips',
    excerpt:
      'Executive resumes need to demonstrate leadership, vision, and impact. Learn how to create a compelling executive resume.',
    content: '',
    category: 'Career Growth',
    tags: ['executive', 'c-suite', 'leadership'],
    author: authors.sarah,
    publishedAt: '2025-11-24',
    readingTime: 9,
    views: 7800,
    likes: 523,
    featured: false,
    coverImage: '/blog/executive-resume.jpg',
  },
  {
    id: '27',
    title: 'Resume Keywords: How to Use Them Effectively',
    slug: 'resume-keywords',
    excerpt:
      'Keywords are crucial for passing ATS and catching recruiter attention. Learn how to find and use the right keywords.',
    content: '',
    category: 'ATS',
    tags: ['keywords', 'ats', 'resume optimization'],
    author: authors.james,
    publishedAt: '2025-11-22',
    readingTime: 7,
    views: 13500,
    likes: 876,
    featured: false,
    coverImage: '/blog/resume-keywords.jpg',
  },
  {
    id: '28',
    title: 'Job Search Checklist: Everything You Need',
    slug: 'job-search-checklist',
    excerpt:
      'Stay organized in your job search with this comprehensive checklist. Never miss a step in your application process.',
    content: '',
    category: 'Job Search',
    tags: ['job search', 'checklist', 'organization'],
    author: authors.lisa,
    publishedAt: '2025-11-20',
    readingTime: 6,
    views: 8900,
    likes: 612,
    featured: false,
    coverImage: '/blog/job-search-checklist.jpg',
  },
  {
    id: '29',
    title: 'Resume Length Guide: How Long Should It Be?',
    slug: 'resume-length-guide',
    excerpt:
      'One page or two? Learn the ideal resume length for your career level and industry.',
    content: '',
    category: 'Resume Writing',
    tags: ['resume length', 'formatting', 'resume tips'],
    author: authors.emily,
    publishedAt: '2025-11-18',
    readingTime: 5,
    views: 11400,
    likes: 745,
    featured: false,
    coverImage: '/blog/resume-length.jpg',
  },
  {
    id: '30',
    title: 'Resume Action Verbs: Power Words That Get Results',
    slug: 'resume-action-verbs',
    excerpt:
      'Transform your resume with powerful action verbs. See 200+ examples organized by skill and industry.',
    content: '',
    category: 'Resume Writing',
    tags: ['action verbs', 'resume tips', 'writing'],
    author: authors.david,
    publishedAt: '2025-11-16',
    readingTime: 8,
    views: 15800,
    likes: 1023,
    featured: false,
    coverImage: '/blog/action-verbs.jpg',
  },
]

export const faqs = [
  {
    question: 'How do I write a good resume?',
    answer:
      'A good resume should include a professional summary, relevant work experience, education, and skills. Use action verbs, quantify achievements, and tailor your resume to each job. Keep it concise and use a clean, ATS-friendly format.',
  },
  {
    question: 'What is an ATS resume?',
    answer:
      'An ATS (Applicant Tracking System) resume is formatted to be easily read by automated systems used by employers. Use standard sections, avoid complex formatting, and include relevant keywords from the job description.',
  },
  {
    question: 'How long should a resume be?',
    answer:
      'For most professionals, a one-page resume is ideal. Senior executives and those with 10+ years of experience may use two pages. Always prioritize relevance over length.',
  },
  {
    question: 'Should I include a cover letter?',
    answer:
      'Yes, a cover letter can set you apart. It lets you explain why you are a great fit for the role and company. Even if optional, submitting one shows initiative and genuine interest.',
  },
  {
    question: 'What skills should I put on my resume?',
    answer:
      'Include a mix of hard skills (technical abilities) and soft skills (communication, leadership). Tailor your skills to match the job description and industry requirements.',
  },
  {
    question: 'How do I tailor my resume for a specific job?',
    answer:
      'Read the job description carefully, identify key requirements, and adjust your resume to highlight relevant experience, skills, and achievements that match what the employer is looking for.',
  },
  {
    question: 'Can I use resume templates?',
    answer:
      'Yes, resume templates are a great starting point. Choose a template that is ATS-friendly and fits your industry. Customize it to reflect your unique experience and personality.',
  },
  {
    question: 'How often should I update my resume?',
    answer:
      'Update your resume every 6-12 months, or whenever you gain new skills, complete major projects, or change roles. Keeping it current means you are always ready for new opportunities.',
  },
  {
    question: 'What should I do if I have employment gaps?',
    answer:
      'Address gaps honestly. You can use a functional resume format, highlight relevant activities during the gap (freelancing, volunteering, courses), or briefly explain the gap in your cover letter.',
  },
  {
    question: 'Is it okay to use a two-page resume?',
    answer:
      'Yes, two pages are acceptable for experienced professionals. Ensure every line adds value and relates to the position. Recruiters prefer concise, relevant content over filler.',
  },
  {
    question: 'How do I list education on my resume?',
    answer:
      'Include your degree, institution name, graduation date, and relevant honors or GPA (if recent graduate). For experienced professionals, education can be brief and placed after work experience.',
  },
  {
    question: 'What format should I save my resume in?',
    answer:
      'PDF is the best format for resumes. It preserves formatting across all devices and is ATS-compatible. Unless the employer specifically requests Word, always send a PDF.',
  },
]

export function formatViews(count: number): string {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}k`
  }
  return count.toString()
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function filterArticles(
  articles: Article[],
  search: string,
  category: string
): Article[] {
  return articles.filter((article) => {
    if (search) {
      const searchLower = search.toLowerCase()
      if (
        !article.title.toLowerCase().includes(searchLower) &&
        !article.excerpt.toLowerCase().includes(searchLower) &&
        !article.tags.some((tag) => tag.toLowerCase().includes(searchLower))
      ) {
        return false
      }
    }

    if (category && category !== 'All') {
      if (article.category !== category) {
        return false
      }
    }

    return true
  })
}
