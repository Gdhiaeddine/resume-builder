import fs from 'fs'
import path from 'path'

// Mock database schema interfaces
export interface CoverLetterExample {
  id: string
  title: string
  slug: string
  description: string
  coverLetter: string
  industry: string
  experienceLevel: string
  keywords: string[]
  tips: string[]
  icon: string
  atsScore: number
  featured: boolean
  readingTime: number
  views: number
  likes: number
  createdAt: string
  updatedAt: string
}

const DB_PATH = path.join(process.cwd(), 'lib', 'mock-db.json')

// Seed default data
const defaultExamples: CoverLetterExample[] = [
  {
    id: '1',
    title: 'Software Engineer Cover Letter',
    slug: 'software-engineer',
    description: 'Highlight your technical skills and project experience to land your next software engineering role.',
    coverLetter: `Dear Hiring Manager,

I am writing to express my strong interest in the Software Engineer position. With 5 years of experience developing robust backend services and intuitive frontend interfaces, I am confident in my ability to make a significant contribution to your team.

At my previous company, I led the migration of a legacy billing system to a modern microservices architecture, which improved system reliability by 25% and reduced API latency. I am proficient in TypeScript, React, Node.js, and cloud infrastructure, and I am excited about the opportunity to bring these skills to your organization.

Thank you for your time and consideration.

Sincerely,
Alex Rivera`,
    industry: 'Software Engineering',
    experienceLevel: 'Mid Level',
    keywords: ['software engineer', 'typescript', 'react'],
    tips: ['Focus on metrics', 'List programming languages first'],
    icon: '💻',
    featured: true,
    readingTime: 5,
    views: 450,
    likes: 32,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '2',
    title: 'Marketing Manager Cover Letter',
    slug: 'marketing-manager',
    description: 'Showcase your campaign results, growth metrics, and creative strategy.',
    coverLetter: `Dear HR Team,

I am thrilled to apply for the Marketing Manager role. I have spent the last 4 years driving customer acquisition and brand awareness campaigns that delivered high ROI.

In my last position, I managed a digital marketing budget of $50k and succeeded in growing our social media engagement by 150% and organic search traffic by 80%. I specialize in SEO, content marketing, and email campaigns, and I enjoy using data analytics to optimize campaign performance.

I look forward to discussing how my strategic approach can help grow your customer base.

Best regards,
Taylor Smith`,
    industry: 'Marketing',
    experienceLevel: 'Mid Level',
    keywords: ['marketing', 'seo', 'campaigns'],
    tips: ['Show growth numbers', 'Name tools you use like Google Analytics'],
    icon: '📢',
    featured: true,
    readingTime: 4,
    views: 310,
    likes: 18,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
]

function getDb() {
  try {
    // Ensure dir exists
    const dir = path.dirname(DB_PATH)
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true })
    }

    if (!fs.existsSync(DB_PATH)) {
      fs.writeFileSync(DB_PATH, JSON.stringify({ examples: defaultExamples }, null, 2))
      return { examples: defaultExamples }
    }

    const data = fs.readFileSync(DB_PATH, 'utf-8')
    return JSON.parse(data)
  } catch (error) {
    console.error('Error reading mock database:', error)
    return { examples: defaultExamples }
  }
}

function saveDb(data: any) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2))
  } catch (error) {
    console.error('Error writing to mock database:', error)
  }
}

export const mockDb = {
  getExamples: () => {
    return getDb().examples as CoverLetterExample[]
  },
  getExampleById: (id: string) => {
    const examples = getDb().examples as CoverLetterExample[]
    return examples.find(e => e.id === id) || null
  },
  createExample: (data: Partial<CoverLetterExample>) => {
    const db = getDb()
    const newExample: CoverLetterExample = {
      id: Math.random().toString(36).substring(2, 9),
      title: data.title || '',
      slug: data.slug || '',
      description: data.description || '',
      coverLetter: data.coverLetter || '',
      industry: data.industry || 'Technology',
      experienceLevel: data.experienceLevel || 'Mid Level',
      keywords: data.keywords || [],
      tips: data.tips || [],
      icon: data.icon || '💼',
      atsScore: data.atsScore || 90,
      featured: data.featured || false,
      readingTime: data.readingTime || 5,
      views: 0,
      likes: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    db.examples.push(newExample)
    saveDb(db)
    return newExample
  },
  updateExample: (id: string, data: Partial<CoverLetterExample>) => {
    const db = getDb()
    const index = db.examples.findIndex((e: any) => e.id === id)
    if (index === -1) return null

    db.examples[index] = {
      ...db.examples[index],
      ...data,
      updatedAt: new Date().toISOString()
    }
    saveDb(db)
    return db.examples[index] as CoverLetterExample
  },
  deleteExample: (id: string) => {
    const db = getDb()
    const index = db.examples.findIndex((e: any) => e.id === id)
    if (index === -1) return false
    db.examples.splice(index, 1)
    saveDb(db)
    return true
  },
  incrementViews: (id: string) => {
    const db = getDb()
    const index = db.examples.findIndex((e: any) => e.id === id)
    if (index === -1) return null
    db.examples[index].views = (db.examples[index].views || 0) + 1
    saveDb(db)
    return db.examples[index] as CoverLetterExample
  }
}
