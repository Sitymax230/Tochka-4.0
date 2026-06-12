import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { transformUser } from '@/lib/api-transforms'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')
    const search = searchParams.get('search') || ''

    const skip = (page - 1) * limit

    const where = search
      ? {
          OR: [
            { username: { contains: search } },
            { name: { contains: search } },
          ],
        }
      : {}

    const [users, total] = await Promise.all([
      db.user.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      db.user.count({ where }),
    ])

    return NextResponse.json({
      users: users.map(transformUser),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Users GET error:', error)
    return NextResponse.json(
      { error: 'Ошибка при получении пользователей' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, name, bio, avatar, mood, isBeaconActive, isCreator, subscriptionPlan } = body as {
      id: string
      name?: string
      bio?: string
      avatar?: string
      mood?: string
      isBeaconActive?: boolean
      isCreator?: boolean
      subscriptionPlan?: string
    }

    if (!id) {
      return NextResponse.json(
        { error: 'ID пользователя обязателен' },
        { status: 400 }
      )
    }

    const user = await db.user.update({
      where: { id },
      data: {
        ...(name !== undefined && { name }),
        ...(bio !== undefined && { bio }),
        ...(avatar !== undefined && { avatar }),
        ...(mood !== undefined && { mood }),
        ...(isBeaconActive !== undefined && { isBeaconActive }),
        ...(isCreator !== undefined && { isCreator }),
        ...(subscriptionPlan !== undefined && { subscriptionPlan }),
      },
    })

    return NextResponse.json(transformUser(user))
  } catch (error) {
    console.error('Users PUT error:', error)
    return NextResponse.json(
      { error: 'Ошибка при обновлении профиля' },
      { status: 500 }
    )
  }
}
