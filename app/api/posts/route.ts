import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getAuth } from '@clerk/nextjs/server'
import { DEMO_MODE, DEMO_USER } from '@/lib/demo-config'

// GET - Fetch posts with optional filters
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const category = searchParams.get('category')
    const cursor = searchParams.get('cursor')
    const limit = parseInt(searchParams.get('limit') || '10')
    const search = searchParams.get('search')

    const where: any = {}

    if (category && category !== 'all') {
      where.category = category
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { content: { contains: search, mode: 'insensitive' } },
      ]
    }

    const posts = await prisma.post.findMany({
      where,
      include: {
        author: {
          select: {
            id: true,
            name: true,
            handle: true,
            avatar: true,
          },
        },
        likes: { select: { userId: true } },
        comments: { select: { id: true } },
        bookmarks: { select: { userId: true } },
        hashtags: true,
      },
      orderBy: { createdAt: 'desc' },
      take: limit,
      ...(cursor ? { skip: 1, cursor: { id: cursor } } : {}),
    })

    return NextResponse.json({ posts })
  } catch (error) {
    console.error('Error fetching posts:', error)
    return NextResponse.json(
      { error: 'Failed to fetch posts' },
      { status: 500 }
    )
  }
}

// POST - Create a new post
export async function POST(request: NextRequest) {
  try {
    let userId: string | null = null

    if (DEMO_MODE) {
      // Demo mode: Use demo user
      userId = DEMO_USER.clerkId
    } else {
      // Production mode: Get auth from Clerk
      const { userId: clerkUserId } = getAuth(request)
      userId = clerkUserId
    }

    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { title, content, category, image, hashtags } = body

    if (!title || !content || !category) {
      return NextResponse.json(
        { error: 'Title, content, and category are required' },
        { status: 400 }
      )
    }

    // Get user from database
    let user = await prisma.user.findUnique({
      where: { clerkId: userId },
    })

    // Demo mode: Create demo user if not exists
    if (!user && DEMO_MODE) {
      user = await prisma.user.create({
        data: {
          clerkId: DEMO_USER.clerkId,
          email: DEMO_USER.email,
          name: DEMO_USER.name,
          handle: DEMO_USER.handle,
          avatar: DEMO_USER.avatar,
          bio: DEMO_USER.bio,
          location: DEMO_USER.location,
          website: DEMO_USER.website,
        },
      })
    }

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    // Create post with hashtags
    const post = await prisma.post.create({
      data: {
        title,
        content,
        category,
        image,
        authorId: user.id,
        hashtags: hashtags?.length ? {
          connectOrCreate: hashtags.map((tag: string) => ({
            where: { name: tag },
            create: { name: tag },
          })),
        } : undefined,
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            handle: true,
            avatar: true,
          },
        },
        hashtags: true,
      },
    })

    return NextResponse.json({ post }, { status: 201 })
  } catch (error) {
    console.error('Error creating post:', error)
    return NextResponse.json(
      { error: 'Failed to create post' },
      { status: 500 }
    )
  }
}
