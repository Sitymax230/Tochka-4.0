import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId') || ''
    const type = searchParams.get('type') || 'followers' // followers | following

    if (!userId) {
      return NextResponse.json(
        { error: 'ID пользователя обязательно' },
        { status: 400 }
      )
    }

    if (type === 'followers') {
      const follows = await db.follow.findMany({
        where: { followingId: userId },
        include: { follower: true },
        orderBy: { createdAt: 'desc' },
      })
      return NextResponse.json({
        follows,
        users: follows.map((f) => f.follower),
        count: follows.length,
      })
    }

    const follows = await db.follow.findMany({
      where: { followerId: userId },
      include: { following: true },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json({
      follows,
      users: follows.map((f) => f.following),
      count: follows.length,
    })
  } catch (error) {
    console.error('Follows GET error:', error)
    return NextResponse.json(
      { error: 'Ошибка при получении подписок' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { followerId, followingId } = body as {
      followerId: string
      followingId: string
    }

    if (!followerId || !followingId) {
      return NextResponse.json(
        { error: 'ID подписчика и ID на кого подписка обязательны' },
        { status: 400 }
      )
    }

    if (followerId === followingId) {
      return NextResponse.json(
        { error: 'Нельзя подписаться на себя' },
        { status: 400 }
      )
    }

    // Check if already following
    const existing = await db.follow.findUnique({
      where: {
        followerId_followingId: { followerId, followingId },
      },
    })

    if (existing) {
      // Unfollow
      await db.follow.delete({
        where: { id: existing.id },
      })

      // Decrement counters
      await db.user.update({
        where: { id: followerId },
        data: { following: { decrement: 1 } },
      })
      await db.user.update({
        where: { id: followingId },
        data: { followers: { decrement: 1 } },
      })

      return NextResponse.json({ following: false })
    }

    // Follow
    await db.follow.create({
      data: { followerId, followingId },
    })

    // Increment counters
    await db.user.update({
      where: { id: followerId },
      data: { following: { increment: 1 } },
    })
    await db.user.update({
      where: { id: followingId },
      data: { followers: { increment: 1 } },
    })

    return NextResponse.json({ following: true }, { status: 201 })
  } catch (error) {
    console.error('Follows POST error:', error)
    return NextResponse.json(
      { error: 'Ошибка при подписке' },
      { status: 500 }
    )
  }
}
