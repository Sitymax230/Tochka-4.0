import { NextResponse } from 'next/server'
import { posts, users } from '@/lib/mock-data'

export async function GET() {
  const postsWithUsers = posts.map(post => ({
    ...post,
    author: users.find(u => u.id === post.userId) || null,
  }))
  return NextResponse.json(postsWithUsers)
}
