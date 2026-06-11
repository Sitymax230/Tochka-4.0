import { NextResponse } from 'next/server'
import { clips, users } from '@/lib/mock-data'

export async function GET() {
  const clipsWithUsers = clips.map(clip => ({
    ...clip,
    author: users.find(u => u.id === clip.userId) || null,
  }))
  return NextResponse.json(clipsWithUsers)
}
