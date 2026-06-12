import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const postId = searchParams.get('postId') || ''
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')

    if (!postId) {
      return NextResponse.json(
        { error: 'ID поста обязательно' },
        { status: 400 }
      )
    }

    const skip = (page - 1) * limit

    const [comments, total] = await Promise.all([
      db.comment.findMany({
        where: { postId },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: { author: true },
      }),
      db.comment.count({ where: { postId } }),
    ])

    return NextResponse.json({
      comments,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Comments GET error:', error)
    return NextResponse.json(
      { error: 'Ошибка при получении комментариев' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { text, authorId, postId, parentId } = body as {
      text: string
      authorId: string
      postId: string
      parentId?: string
    }

    if (!text || !authorId || !postId) {
      return NextResponse.json(
        { error: 'Текст, ID автора и ID поста обязательны' },
        { status: 400 }
      )
    }

    const comment = await db.comment.create({
      data: {
        text,
        authorId,
        postId,
        parentId: parentId || null,
      },
      include: { author: true },
    })

    // Increment comment count on post
    await db.post.update({
      where: { id: postId },
      data: { commentsCount: { increment: 1 } },
    })

    return NextResponse.json(comment, { status: 201 })
  } catch (error) {
    console.error('Comments POST error:', error)
    return NextResponse.json(
      { error: 'Ошибка при создании комментария' },
      { status: 500 }
    )
  }
}
