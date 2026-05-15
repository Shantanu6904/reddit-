import { NextRequest, NextResponse } from 'next/server'
import { DEMO_MODE } from '@/lib/demo-config'
import { mockCollections } from '@/lib/mockCollections'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const id = searchParams.get('id')

    if (DEMO_MODE) {
      if (id) {
        const collection = mockCollections.find(c => c.id === id)
        if (!collection) {
          return NextResponse.json({ error: 'Collection not found' }, { status: 404 })
        }
        return NextResponse.json({ collection })
      }
      return NextResponse.json({ collections: mockCollections })
    }

    const { prisma } = await import('@/lib/prisma')

    if (id) {
      const collection = await prisma.collection.findUnique({
        where: { id },
        include: { posts: { include: { author: true } } },
      })
      if (!collection) {
        return NextResponse.json({ error: 'Collection not found' }, { status: 404 })
      }
      return NextResponse.json({ collection })
    }

    const collections = await prisma.collection.findMany({
      include: { _count: { select: { posts: true } } },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json({ collections })
  } catch (error) {
    console.error('Error fetching collections:', error)
    return NextResponse.json({ collections: mockCollections })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, description, isPublic } = body

    if (!name) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 })
    }

    if (DEMO_MODE) {
      const newCollection = {
        id: `demo-col-${Date.now()}`,
        name,
        description: description || '',
        coverImage: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=400&h=300&fit=crop',
        postCount: 0,
        createdAt: new Date().toISOString(),
        isPublic: isPublic ?? true,
        posts: [],
      }
      return NextResponse.json({ collection: newCollection }, { status: 201 })
    }

    const { prisma } = await import('@/lib/prisma')
    const { getAuth } = await import('@clerk/nextjs/server')
    const { userId } = getAuth(request)

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({ where: { clerkId: userId } })
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    const collection = await prisma.collection.create({
      data: {
        name,
        description: description || '',
        isPublic: isPublic ?? true,
        userId: user.id,
      },
    })

    return NextResponse.json({ collection }, { status: 201 })
  } catch (error) {
    console.error('Error creating collection:', error)
    return NextResponse.json({ error: 'Failed to create collection' }, { status: 500 })
  }
}
