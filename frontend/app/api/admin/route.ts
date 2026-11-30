import { NextRequest, NextResponse } from 'next/server'
import { verifyToken } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get('token')?.value

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = verifyToken(token)

    if (!user || user.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    // Mock stats
    const stats = {
      totalExamples: 12,
      totalCoverLetters: 184,
      totalUsers: 95,
      totalViews: 14890,
      totalLikes: 754,
    }

    // Mock recent examples
    const recentExamples = [
      {
        id: 'mock-ex-1',
        title: 'Next.js Developer Resume',
        industry: 'Technology',
        views: 27400,
        likes: 120,
        createdAt: new Date().toISOString(),
      },
      {
        id: 'mock-ex-2',
        title: 'Senior Software Engineer Resume',
        industry: 'Technology',
        views: 45200,
        likes: 310,
        createdAt: new Date(Date.now() - 86400000).toISOString(),
      },
    ]

    return NextResponse.json({
      stats,
      recentExamples,
    })
  } catch (error) {
    console.error('Error fetching admin stats:', error)
    return NextResponse.json(
      { error: 'Failed to fetch stats' },
      { status: 500 }
    )
  }
}
