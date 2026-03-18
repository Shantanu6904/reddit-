import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getAuth } from '@clerk/nextjs/server'
import { DEMO_MODE, DEMO_USER } from '@/lib/demo-config'

// GET - Get user's bookmarks
export async function GET(request: NextRequest) {
  try {
    let userId: string | null = null

    if (DEMO_MODE) {
      userId = DEMO_USER.clerkId
    } else {
      const { userId: clerkUserId } = getAuth(request)
      userId = clerkUserId
    }

    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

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
    return NextResponse.json(
      { error: 'Failed to fetch bookmarks' },
      { status: 500 }
    )
  }
}

// POST - Toggle bookmark
export async function POST(request: NextRequest) {
  try {
    let userId: string | null = null

    if (DEMO_MODE) {
      userId = DEMO_USER.clerkId
    } else {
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
    const { postId } = body

    if (!postId) {
      return NextResponse.json(
        { error: 'postId is required' },
        { status: 400 }
      )
    }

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

    // Check if already bookmarked
    const existingBookmark = await prisma.bookmark.findUnique({
      where: {
        userId_postId: {
          userId: user.id,
          postId,
        },
      },
    })

    if (existingBookmark) {
      // Remove bookmark
      await prisma.bookmark.delete({
        where: { id: existingBookmark.id },
      })
      return NextResponse.json({ bookmarked: false })
    }

    // Add bookmark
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
