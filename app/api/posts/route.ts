import { NextRequest, NextResponse } from 'next/server'
import { DEMO_MODE, DEMO_USER } from '@/lib/demo-config'
import { mockPosts } from '@/lib/mockData'

// GET - Fetch posts with optional filters
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const category = searchParams.get('category')
    const cursor = searchParams.get('cursor')
    const limit = parseInt(searchParams.get('limit') || '10')
    const search = searchParams.get('search')

    if (DEMO_MODE) {
      let posts = [...mockPosts];
      
      if (category && category !== 'all') {
        posts = posts.filter(p => p.category === category);
      }
      
      if (search) {
        const searchLower = search.toLowerCase();
        posts = posts.filter(p => 
          p.title.toLowerCase().includes(searchLower) ||
          p.content.toLowerCase().includes(searchLower)
        );
      }
      
      return NextResponse.json({ posts });
    }

    const { prisma } = await import('@/lib/prisma');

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
    return NextResponse.json({ posts: mockPosts })
  }
}

// POST - Create a new post
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, content, category, image, hashtags } = body

    if (!title || !content || !category) {
      return NextResponse.json(
        { error: 'Title, content, and category are required' },
        { status: 400 }
      )
    }

    if (DEMO_MODE) {
      const newPost = {
        id: `demo-${Date.now()}`,
        author: {
          id: DEMO_USER.id,
          name: DEMO_USER.name,
          handle: DEMO_USER.handle,
          avatar: DEMO_USER.avatar,
        },
        category,
        title,
        content,
        image,
        likes: 0,
        comments: 0,
        shares: 0,
        timestamp: 'आत्ताच',
        liked: false,
      };
      
      return NextResponse.json({ post: newPost }, { status: 201 });
    }

    let userId: string | null = null

    const { getAuth } = await import('@clerk/nextjs/server');
    const { userId: clerkUserId } = getAuth(request)
    userId = clerkUserId

    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { prisma } = await import('@/lib/prisma');

    let user = await prisma.user.findUnique({
      where: { clerkId: userId },
    })

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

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
