import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { transformPost } from '@/lib/api-transforms'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')
    const filter = searchParams.get('filter') || 'all'
    const authorId = searchParams.get('authorId') || ''

    const skip = (page - 1) * limit

    const where: Record<string, unknown> = {}
    if (authorId) {
      where.authorId = authorId
    }
    if (filter === 'pinned') {
      where.isPinned = true
    }

    const [posts, total] = await Promise.all([
      db.post.findMany({
        where,
        skip,
        take: limit,
        orderBy: [
          { isPinned: 'desc' },
          { createdAt: 'desc' },
        ],
        include: {
          author: true,
          likes: true,
          comments: {
            take: 3,
            orderBy: { createdAt: 'desc' },
            include: { author: true },
          },
        },
      }),
      db.post.count({ where }),
    ])

    return NextResponse.json({
      posts: posts.map(transformPost),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Posts GET error:', error)
    return NextResponse.json(
      { error: 'Ошибка при получении постов' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { text, images, tags, geoTag, isAdultContent, authorId } = body as {
      text: string
      images?: string[]
      tags?: string
      geoTag?: string
      isAdultContent?: boolean
      authorId: string
    }

    if (!text || !authorId) {
      return NextResponse.json(
        { error: 'Текст и ID автора обязательны' },
        { status: 400 }
      )
    }

    const post = await db.post.create({
      data: {
        text,
        images: images ? JSON.stringify(images) : '',
        tags: tags || '',
        geoTag: geoTag || null,
        isAdultContent: isAdultContent || false,
        authorId,
      },
      include: { author: true },
    })

    return NextResponse.json(transformPost(post), { status: 201 })
  } catch (error) {
    console.error('Posts POST error:', error)
    return NextResponse.json(
      { error: 'Ошибка при создании поста' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, text, images, tags, geoTag, isAdultContent, isPinned } = body as {
      id: string
      text?: string
      images?: string[]
      tags?: string
      geoTag?: string
      isAdultContent?: boolean
      isPinned?: boolean
    }

    if (!id) {
      return NextResponse.json(
        { error: 'ID поста обязателен' },
        { status: 400 }
      )
    }

    const post = await db.post.update({
      where: { id },
      data: {
        ...(text !== undefined && { text }),
        ...(images !== undefined && { images: JSON.stringify(images) }),
        ...(tags !== undefined && { tags }),
        ...(geoTag !== undefined && { geoTag }),
        ...(isAdultContent !== undefined && { isAdultContent }),
        ...(isPinned !== undefined && { isPinned }),
      },
      include: { author: true },
    })

    return NextResponse.json(transformPost(post))
  } catch (error) {
    console.error('Posts PUT error:', error)
    return NextResponse.json(
      { error: 'Ошибка при обновлении поста' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { error: 'ID поста обязателен' },
        { status: 400 }
      )
    }

    await db.post.delete({ where: { id } })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Posts DELETE error:', error)
    return NextResponse.json(
      { error: 'Ошибка при удалении поста' },
      { status: 500 }
    )
  }
}
