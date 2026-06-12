import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId') || ''

    if (!userId) {
      return NextResponse.json(
        { error: 'ID пользователя обязательно' },
        { status: 400 }
      )
    }

    const chatMembers = await db.chatMember.findMany({
      where: { userId },
      include: {
        chat: {
          include: {
            members: {
              include: { user: true },
            },
            messages: {
              take: 1,
              orderBy: { createdAt: 'desc' },
            },
          },
        },
      },
      orderBy: { chat: { lastMessageAt: 'desc' } },
    })

    const chats = chatMembers.map((cm) => cm.chat)

    return NextResponse.json(chats)
  } catch (error) {
    console.error('Chats GET error:', error)
    return NextResponse.json(
      { error: 'Ошибка при получении чатов' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { type, name, avatar, memberIds } = body as {
      type: string
      name?: string
      avatar?: string
      memberIds: string[]
    }

    if (!memberIds || memberIds.length === 0) {
      return NextResponse.json(
        { error: 'Укажите участников чата' },
        { status: 400 }
      )
    }

    // For private chats, check if chat already exists between the two users
    if (type === 'private' && memberIds.length === 2) {
      const existingChat = await db.chatMember.findFirst({
        where: {
          userId: memberIds[0],
          chat: {
            type: 'private',
            members: {
              some: { userId: memberIds[1] },
            },
          },
        },
        include: { chat: true },
      })

      if (existingChat) {
        return NextResponse.json(existingChat.chat)
      }
    }

    const chat = await db.chat.create({
      data: {
        type: type || 'private',
        name: name || '',
        avatar: avatar || '',
        members: {
          create: memberIds.map((userId: string) => ({
            userId,
            role: 'member',
          })),
        },
      },
      include: {
        members: { include: { user: true } },
      },
    })

    return NextResponse.json(chat, { status: 201 })
  } catch (error) {
    console.error('Chats POST error:', error)
    return NextResponse.json(
      { error: 'Ошибка при создании чата' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, name, avatar } = body as {
      id: string
      name?: string
      avatar?: string
    }

    if (!id) {
      return NextResponse.json(
        { error: 'ID чата обязательно' },
        { status: 400 }
      )
    }

    const chat = await db.chat.update({
      where: { id },
      data: {
        ...(name !== undefined && { name }),
        ...(avatar !== undefined && { avatar }),
      },
    })

    return NextResponse.json(chat)
  } catch (error) {
    console.error('Chats PUT error:', error)
    return NextResponse.json(
      { error: 'Ошибка при обновлении чата' },
      { status: 500 }
    )
  }
}
