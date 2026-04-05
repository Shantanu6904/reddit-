import { NextRequest, NextResponse } from 'next/server'
import { DEMO_MODE, DEMO_USER } from '@/lib/demo-config'

const likedPosts = new Set<string>();

// POST - Like a post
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
      const isLiked = likedPosts.has(postId);
      if (isLiked) {
        likedPosts.delete(postId);
      } else {
        likedPosts.add(postId);
      }
      return NextResponse.json({ liked: !isLiked });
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

    const existingLike = await prisma.like.findUnique({
      where: {
        userId_postId: {
          userId: user.id,
          postId,
        },
      },
    })

    if (existingLike) {
      await prisma.like.delete({
        where: { id: existingLike.id },
      })
      return NextResponse.json({ liked: false })
    }

    await prisma.like.create({
      data: {
        userId: user.id,
        postId,
      },
    })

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
