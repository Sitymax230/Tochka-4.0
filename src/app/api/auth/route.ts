import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { phone, username, name, dateOfBirth } = body as {
      phone: string
      username: string
      name: string
      dateOfBirth?: string
    }

    if (!phone || !username) {
      return NextResponse.json(
        { error: 'Телефон и имя пользователя обязательны' },
        { status: 400 }
      )
    }

    // Check if phone already exists
    const existingPhone = await db.user.findUnique({ where: { phone } })
    if (existingPhone) {
      return NextResponse.json(
        { error: 'Пользователь с таким номером уже существует' },
        { status: 409 }
      )
    }

    // Check if username is unique
    const existingUsername = await db.user.findUnique({ where: { username } })
    if (existingUsername) {
      return NextResponse.json(
        { error: 'Имя пользователя уже занято' },
        { status: 409 }
      )
    }

    // Determine if user is minor
    let isMinor = false
    if (dateOfBirth) {
      const birthDate = new Date(dateOfBirth)
      const today = new Date()
      const age = today.getFullYear() - birthDate.getFullYear()
      isMinor = age < 18
    }

    const user = await db.user.create({
      data: {
        phone,
        username,
        name: name || '',
        dateOfBirth: dateOfBirth || '',
        isMinor,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(username)}`,
      },
    })

    return NextResponse.json(user, { status: 201 })
  } catch (error) {
    console.error('Auth POST error:', error)
    return NextResponse.json(
      { error: 'Ошибка при регистрации' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { phone } = body as { phone: string }

    if (!phone) {
      return NextResponse.json(
        { error: 'Номер телефона обязателен' },
        { status: 400 }
      )
    }

    const user = await db.user.findUnique({ where: { phone } })
    if (!user) {
      return NextResponse.json(
        { error: 'Пользователь не найден' },
        { status: 404 }
      )
    }

    return NextResponse.json(user)
  } catch (error) {
    console.error('Auth PUT error:', error)
    return NextResponse.json(
      { error: 'Ошибка при входе' },
      { status: 500 }
    )
  }
}
