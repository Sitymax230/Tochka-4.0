import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({
    dau: 12450,
    mau: 89300,
    newToday: 342,
    revenue: 1200000,
    weeklyActivity: [8200, 9100, 7800, 10200, 11500, 9800, 12450],
    reports: 47,
    activeStreams: 23,
  })
}
