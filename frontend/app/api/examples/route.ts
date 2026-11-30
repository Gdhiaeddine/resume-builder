import { NextRequest, NextResponse } from 'next/server'
import { mockDb } from '@/lib/mock-db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search') || ''
    const industry = searchParams.get('industry') || 'All'
    const experienceLevel = searchParams.get('experienceLevel') || 'All'
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '12')
    const featured = searchParams.get('featured') === 'true'

    let examples = mockDb.getExamples()

    // Filtering
    if (search) {
      const query = search.toLowerCase()
      examples = examples.filter(
        (e) =>
          e.title.toLowerCase().includes(query) ||
          e.description.toLowerCase().includes(query) ||
          e.industry.toLowerCase().includes(query)
      )
    }

    if (industry !== 'All') {
      examples = examples.filter((e) => e.industry === industry)
    }

    if (experienceLevel !== 'All') {
      examples = examples.filter((e) => e.experienceLevel === experienceLevel)
    }

    if (featured) {
      examples = examples.filter((e) => e.featured)
    }

    // Pagination
    const total = examples.length
    const skip = (page - 1) * limit
    const paginatedExamples = examples.slice(skip, skip + limit)

    return NextResponse.json({
      examples: paginatedExamples,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Error fetching examples:', error)
    return NextResponse.json(
      { error: 'Failed to fetch examples' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const example = mockDb.createExample({
      title: body.title,
      slug: body.slug,
      description: body.description,
      coverLetter: body.coverLetter,
      industry: body.industry,
      experienceLevel: body.experienceLevel,
      keywords: body.keywords,
      tips: body.tips,
      icon: body.icon,
      atsScore: body.atsScore,
      featured: body.featured || false,
      readingTime: body.readingTime || 5,
    })

    return NextResponse.json(example, { status: 201 })
  } catch (error) {
    console.error('Error creating example:', error)
    return NextResponse.json(
      { error: 'Failed to create example' },
      { status: 500 }
    )
  }
}
