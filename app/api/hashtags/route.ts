import { NextRequest, NextResponse } from 'next/server'
import { DEMO_MODE } from '@/lib/demo-config'

const mockHashtags = [
  { id: '1', name: 'कविता', _count: { posts: 45 } },
  { id: '2', name: 'मराठी', _count: { posts: 38 } },
  { id: '3', name: 'साहित्य', _count: { posts: 32 } },
  { id: '4', name: 'प्रेम', _count: { posts: 28 } },
  { id: '5', name: 'निसर्ग', _count: { posts: 24 } },
  { id: '6', name: 'मुंबई', _count: { posts: 19 } },
  { id: '7', name: 'पुणे', _count: { posts: 15 } },
  { id: '8', name: 'महाराष्ट्र', _count: { posts: 12 } },
];

// GET - Fetch trending hashtags
export async function GET() {
  try {
    if (DEMO_MODE) {
      return NextResponse.json({ hashtags: mockHashtags });
    }

    const { prisma } = await import('@/lib/prisma');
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
    return NextResponse.json({ hashtags: mockHashtags })
  }
}
