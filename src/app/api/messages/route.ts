import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const chatId = searchParams.get('chatId') || ''
    const limit = parseInt(searchParams.get('limit') || '50')
    const before = searchParams.get('before') || ''

    if (!chatId) {
      return NextResponse.json(
        { error: 'ID чата обязательно' },
        { status: 400 }
      )
    }

    const where: Record<string, unknown> = { chatId }
    if (before) {
      where.createdAt = { lt: new Date(before) }
    }

    const messages = await db.message.findMany({
      where,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: { sender: true },
    })

    // Return in chronological order (oldest first)
    return NextResponse.json(messages.reverse())
  } catch (error) {
    console.error('Messages GET error:', error)
    return NextResponse.json(
      { error: 'Ошибка при получении сообщений' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { chatId, senderId, text, type, mediaUrl } = body as {
      chatId: string
      senderId: string
      text?: string
      type?: string
      mediaUrl?: string
    }

    if (!chatId || !senderId) {
      return NextResponse.json(
        { error: 'ID чата и ID отправителя обязательны' },
        { status: 400 }
      )
    }

    const message = await db.message.create({
      data: {
        chatId,
        senderId,
        text: text || '',
        type: type || 'text',
        mediaUrl: mediaUrl || '',
      },
      include: { sender: true },
    })

    // Update chat's last message
    await db.chat.update({
      where: { id: chatId },
      data: {
        lastMessage: text || 'Медиа',
        lastMessageAt: new Date(),
      },
    })

    return NextResponse.json(message, { status: 201 })
  } catch (error) {
    console.error('Messages POST error:', error)
    return NextResponse.json(
      { error: 'Ошибка при отправке сообщения' },
      { status: 500 }
    )
  }
}
