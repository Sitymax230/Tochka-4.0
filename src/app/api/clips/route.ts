import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { transformClip } from '@/lib/api-transforms'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')
    const authorId = searchParams.get('authorId') || ''

    const skip = (page - 1) * limit

    const where: Record<string, unknown> = {}
    if (authorId) {
      where.authorId = authorId
    }

    const [clips, total] = await Promise.all([
      db.clip.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: { author: true },
      }),
      db.clip.count({ where }),
    ])

    return NextResponse.json({
      clips: clips.map(transformClip),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Clips GET error:', error)
    return NextResponse.json(
      { error: 'Ошибка при получении клипов' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { description, thumbnailUrl, videoUrl, musicTrack, musicArtist, isDuel, isRemix, authorId } = body as {
      description: string
      thumbnailUrl?: string
      videoUrl?: string
      musicTrack?: string
      musicArtist?: string
      isDuel?: boolean
      isRemix?: boolean
      authorId: string
    }

    if (!description || !authorId) {
      return NextResponse.json(
        { error: 'Описание и ID автора обязательны' },
        { status: 400 }
      )
    }

    const clip = await db.clip.create({
      data: {
        description,
        thumbnailUrl: thumbnailUrl || '',
        videoUrl: videoUrl || '',
        musicTrack: musicTrack || '',
        musicArtist: musicArtist || '',
        isDuel: isDuel || false,
        isRemix: isRemix || false,
        authorId,
      },
      include: { author: true },
    })

    return NextResponse.json(transformClip(clip), { status: 201 })
  } catch (error) {
    console.error('Clips POST error:', error)
    return NextResponse.json(
      { error: 'Ошибка при создании клипа' },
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
        { error: 'ID клипа обязателен' },
        { status: 400 }
      )
    }

    await db.clip.delete({ where: { id } })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Clips DELETE error:', error)
    return NextResponse.json(
      { error: 'Ошибка при удалении клипа' },
      { status: 500 }
    )
  }
}
