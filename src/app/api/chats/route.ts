import { NextResponse } from 'next/server'
import { chats } from '@/lib/mock-data'

export async function GET() {
  return NextResponse.json(chats)
}
