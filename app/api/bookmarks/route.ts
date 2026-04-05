import { NextRequest, NextResponse } from 'next/server'
import { DEMO_MODE, DEMO_USER } from '@/lib/demo-config'
import { mockPosts } from '@/lib/mockData'

const bookmarkedPosts = new Set<string>();

// GET - Get user's bookmarks
export async function GET(request: NextRequest) {
  try {
    if (DEMO_MODE) {
      const bookmarkedPostsList = mockPosts.filter(p => bookmarkedPosts.has(p.id));
      return NextResponse.json({ 
        bookmarks: bookmarkedPostsList.map(post => ({
          ...post,
          bookmarkedAt: new Date().toISOString(),
        }))
      });
    }

    const { prisma } = await import('@/lib/prisma');
    const { getAuth } = await import('@clerk/nextjs/server');
    
    const { userId } = getAuth(request)

    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    let user = await prisma.user.findUnique({
      where: { clerkId: userId },
    })

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    const bookmarks = await prisma.bookmark.findMany({
      where: { userId: user.id },
      include: {
        post: {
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
            hashtags: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json({ 
      bookmarks: bookmarks.map(b => ({
        ...b.post,
        bookmarkedAt: b.createdAt,
      }))
    })
  } catch (error) {
    console.error('Error fetching bookmarks:', error)
    return NextResponse.json({ bookmarks: [] })
  }
}

// POST - Toggle bookmark
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { postId } = body

    if (!postId) {
      return NextResponse.json(
        { error: 'postId is required' },
        { status: 400 }
      )
    }

    if (DEMO_MODE) {
      const isBookmarked = bookmarkedPosts.has(postId);
      if (isBookmarked) {
        bookmarkedPosts.delete(postId);
      } else {
        bookmarkedPosts.add(postId);
      }
      return NextResponse.json({ bookmarked: !isBookmarked });
    }

    const { prisma } = await import('@/lib/prisma');
    const { getAuth } = await import('@clerk/nextjs/server');
    
    const { userId } = getAuth(request)

    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    let user = await prisma.user.findUnique({
      where: { clerkId: userId },
    })

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    const existingBookmark = await prisma.bookmark.findUnique({
      where: {
        userId_postId: {
          userId: user.id,
          postId,
        },
      },
    })

    if (existingBookmark) {
      await prisma.bookmark.delete({
        where: { id: existingBookmark.id },
      })
      return NextResponse.json({ bookmarked: false })
    }

    await prisma.bookmark.create({
      data: {
        userId: user.id,
        postId,
      },
    })

    return NextResponse.json({ bookmarked: true })
  } catch (error) {
    console.error('Error toggling bookmark:', error)
    return NextResponse.json(
      { error: 'Failed to toggle bookmark' },
      { status: 500 }
    )
  }
}
