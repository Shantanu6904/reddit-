import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getAuth } from '@clerk/nextjs/server'

// GET - Fetch trending hashtags
export async function GET() {
  try {
    const hashtags = await prisma.hashtag.findMany({
      include: {
        _count: {
          select: { posts: true },
        },
      },
      orderBy: {
        posts: {
          _count: 'desc',
        },
      },
      take: 20,
    })

    return NextResponse.json({ hashtags })
  } catch (error) {
    console.error('Error fetching hashtags:', error)
    return NextResponse.json(
      { error: 'Failed to fetch hashtags' },
      { status: 500 }
    )
  }
}
