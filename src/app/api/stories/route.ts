import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId') || ''

    const where: Record<string, unknown> = {
      expiresAt: { gt: new Date() },
    }
    if (userId) {
      where.authorId = userId
    }

    const stories = await db.story.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: { author: true },
    })

    // Group stories by author
    const grouped = stories.reduce<Record<string, typeof stories>>((acc, story) => {
      if (!acc[story.authorId]) {
        acc[story.authorId] = []
      }
      acc[story.authorId].push(story)
      return acc
    }, {})

    return NextResponse.json({
      stories,
      grouped,
    })
  } catch (error) {
    console.error('Stories GET error:', error)
    return NextResponse.json(
      { error: 'Ошибка при получении историй' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { type, url, text, authorId } = body as {
      type?: string
      url?: string
      text?: string
      authorId: string
    }

    if (!authorId) {
      return NextResponse.json(
        { error: 'ID автора обязательно' },
        { status: 400 }
      )
    }

    // Stories expire after 24 hours
    const expiresAt = new Date()
    expiresAt.setHours(expiresAt.getHours() + 24)

    const story = await db.story.create({
      data: {
        type: type || 'image',
        url: url || '',
        text: text || '',
        authorId,
        expiresAt,
      },
      include: { author: true },
    })

    return NextResponse.json(story, { status: 201 })
  } catch (error) {
    console.error('Stories POST error:', error)
    return NextResponse.json(
      { error: 'Ошибка при создании истории' },
      { status: 500 }
    )
  }
}
