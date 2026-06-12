import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const postId = searchParams.get('postId') || ''
    const clipId = searchParams.get('clipId') || ''

    const where: Record<string, unknown> = {}
    if (postId) where.postId = postId
    if (clipId) where.clipId = clipId

    const likes = await db.like.findMany({
      where,
      include: { user: true },
    })

    // Group by type
    const grouped = likes.reduce<Record<string, number>>((acc, like) => {
      acc[like.type] = (acc[like.type] || 0) + 1
      return acc
    }, {})

    return NextResponse.json({
      likes,
      summary: grouped,
      total: likes.length,
    })
  } catch (error) {
    console.error('Likes GET error:', error)
    return NextResponse.json(
      { error: 'Ошибка при получении лайков' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, postId, clipId, type } = body as {
      userId: string
      postId?: string
      clipId?: string
      type: string
    }

    if (!userId || !type) {
      return NextResponse.json(
        { error: 'ID пользователя и тип реакции обязательны' },
        { status: 400 }
      )
    }

    if (!postId && !clipId) {
      return NextResponse.json(
        { error: 'Укажите postId или clipId' },
        { status: 400 }
      )
    }

    // Check if like already exists
    const existing = await db.like.findFirst({
      where: {
        userId,
        postId: postId || null,
        clipId: clipId || null,
        type,
      },
    })

    if (existing) {
      // Remove like (toggle off)
      await db.like.delete({ where: { id: existing.id } })
      return NextResponse.json({ liked: false, id: existing.id })
    }

    // Create like
    const like = await db.like.create({
      data: {
        userId,
        postId: postId || null,
        clipId: clipId || null,
        type,
      },
    })

    return NextResponse.json({ liked: true, like }, { status: 201 })
  } catch (error) {
    console.error('Likes POST error:', error)
    return NextResponse.json(
      { error: 'Ошибка при установке лайка' },
      { status: 500 }
    )
  }
}
