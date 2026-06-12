import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { transformUser } from '@/lib/api-transforms'

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const user = await db.user.findUnique({
      where: { id },
      include: {
        posts: { orderBy: { createdAt: 'desc' }, take: 10 },
        clips: { orderBy: { createdAt: 'desc' }, take: 5 },
        stories: { where: { expiresAt: { gt: new Date() } }, take: 5 },
        followers_rel: { select: { followerId: true } },
        following_rel: { select: { followingId: true } },
      },
    })

    if (!user) {
      return NextResponse.json(
        { error: 'Пользователь не найден' },
        { status: 404 }
      )
    }

    return NextResponse.json(transformUser(user))
  } catch (error) {
    console.error('User GET by ID error:', error)
    return NextResponse.json(
      { error: 'Ошибка при получении пользователя' },
      { status: 500 }
    )
  }
}
