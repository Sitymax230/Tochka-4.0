import { NextResponse } from 'next/server'
import { shopProducts } from '@/lib/mock-data'

export async function GET() {
  return NextResponse.json(shopProducts)
}
