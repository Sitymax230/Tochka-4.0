import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId') || ''
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')

    if (!userId) {
      return NextResponse.json(
        { error: 'ID пользователя обязательно' },
        { status: 400 }
      )
    }

    const skip = (page - 1) * limit

    const [notifications, total] = await Promise.all([
      db.notification.findMany({
        where: { userId },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      db.notification.count({ where: { userId } }),
    ])

    const unreadCount = await db.notification.count({
      where: { userId, read: false },
    })

    return NextResponse.json({
      notifications,
      unreadCount,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Notifications GET error:', error)
    return NextResponse.json(
      { error: 'Ошибка при получении уведомлений' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, type, icon, title, text } = body as {
      userId: string
      type?: string
      icon?: string
      title?: string
      text: string
    }

    if (!userId || !text) {
      return NextResponse.json(
        { error: 'ID пользователя и текст обязательны' },
        { status: 400 }
      )
    }

    const notification = await db.notification.create({
      data: {
        userId,
        type: type || 'social',
        icon: icon || '',
        title: title || '',
        text,
      },
    })

    return NextResponse.json(notification, { status: 201 })
  } catch (error) {
    console.error('Notifications POST error:', error)
    return NextResponse.json(
      { error: 'Ошибка при создании уведомления' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, readAll, userId } = body as {
      id?: string
      readAll?: boolean
      userId?: string
    }

    if (readAll && userId) {
      // Mark all notifications as read for user
      await db.notification.updateMany({
        where: { userId, read: false },
        data: { read: true },
      })
      return NextResponse.json({ success: true })
    }

    if (!id) {
      return NextResponse.json(
        { error: 'ID уведомления обязательно' },
        { status: 400 }
      )
    }

    const notification = await db.notification.update({
      where: { id },
      data: { read: true },
    })

    return NextResponse.json(notification)
  } catch (error) {
    console.error('Notifications PUT error:', error)
    return NextResponse.json(
      { error: 'Ошибка при обновлении уведомления' },
      { status: 500 }
    )
  }
}
