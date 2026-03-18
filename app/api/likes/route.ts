import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getAuth } from '@clerk/nextjs/server'
import { DEMO_MODE, DEMO_USER } from '@/lib/demo-config'

// POST - Like a post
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

    // Check if already liked
    const existingLike = await prisma.like.findUnique({
      where: {
        userId_postId: {
          userId: user.id,
          postId,
        },
      },
    })

    if (existingLike) {
      // Unlike
      await prisma.like.delete({
        where: { id: existingLike.id },
      })
      return NextResponse.json({ liked: false })
    }

    // Like
    await prisma.like.create({
      data: {
        userId: user.id,
        postId,
      },
    })

    // Create notification for post author
    const post = await prisma.post.findUnique({
      where: { id: postId },
      select: { authorId: true },
    })

    if (post && post.authorId !== user.id) {
      await prisma.notification.create({
        data: {
          userId: post.authorId,
          type: 'like',
          postId,
          actorId: user.id,
        },
      })
    }

    return NextResponse.json({ liked: true })
  } catch (error) {
    console.error('Error toggling like:', error)
    return NextResponse.json(
      { error: 'Failed to toggle like' },
      { status: 500 }
    )
  }
}
