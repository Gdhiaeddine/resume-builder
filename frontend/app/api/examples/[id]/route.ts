import { NextRequest, NextResponse } from 'next/server'
import { mockDb } from '@/lib/mock-db'

interface RouteContext {
  params: Promise<{
    id: string
  }>
}

export async function GET(request: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params
    const example = mockDb.getExampleById(id)

    if (!example) {
      return NextResponse.json(
        { error: 'Example not found' },
        { status: 404 }
      )
    }

    // Increment views
    mockDb.incrementViews(id)

    return NextResponse.json(example)
  } catch (error) {
    console.error('Error fetching example:', error)
    return NextResponse.json(
      { error: 'Failed to fetch example' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params
    const body = await request.json()

    const example = mockDb.updateExample(id, {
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
      featured: body.featured,
      readingTime: body.readingTime,
    })

    if (!example) {
      return NextResponse.json(
        { error: 'Example not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(example)
  } catch (error) {
    console.error('Error updating example:', error)
    return NextResponse.json(
      { error: 'Failed to update example' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params
    const deleted = mockDb.deleteExample(id)

    if (!deleted) {
      return NextResponse.json(
        { error: 'Example not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({ message: 'Example deleted successfully' })
  } catch (error) {
    console.error('Error deleting example:', error)
    return NextResponse.json(
      { error: 'Failed to delete example' },
      { status: 500 }
    )
  }
}
