import { NextRequest, NextResponse } from 'next/server'
import { DEMO_MODE, DEMO_USER } from '@/lib/demo-config'
import { mockUsers } from '@/lib/mockData'

const mockComments = [
  {
    id: '1',
    content: 'खूप सुंदर कविता आहे! मी खूप प्रभावित झालो.',
    author: mockUsers[1],
    postId: '1',
    parentId: null,
    replies: [],
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    content: 'धन्यवाद! तुमचे मनोभूमिका खूप आनंददायक आहे.',
    author: mockUsers[0],
    postId: '1',
    parentId: '1',
    replies: [],
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
];

// POST - Create a new comment
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { postId, content, parentId } = body

    if (!content || !postId) {
      return NextResponse.json(
        { error: 'Content and postId are required' },
        { status: 400 }
      )
    }

    if (DEMO_MODE) {
      const newComment = {
        id: `demo-${Date.now()}`,
        content,
        author: {
          id: DEMO_USER.id,
          name: DEMO_USER.name,
          handle: DEMO_USER.handle,
          avatar: DEMO_USER.avatar,
        },
        postId,
        parentId: parentId || null,
        replies: [],
        createdAt: new Date().toISOString(),
      };
      return NextResponse.json({ comment: newComment }, { status: 201 });
    }

    let userId: string | null = null

    const { getAuth } = await import('@clerk/nextjs/server');
    const { prisma } = await import('@/lib/prisma');
    
    const { userId: clerkUserId } = getAuth(request)
    userId = clerkUserId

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

    const comment = await prisma.comment.create({
      data: {
        content,
        postId,
        authorId: user.id,
        parentId: parentId || null,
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
        replies: {
          include: {
            author: {
              select: {
                id: true,
                name: true,
                handle: true,
                avatar: true,
              },
            },
          },
        },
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
          type: 'comment',
          postId,
          actorId: user.id,
        },
      })
    }

    return NextResponse.json({ comment }, { status: 201 })
  } catch (error) {
    console.error('Error creating comment:', error)
    return NextResponse.json(
      { error: 'Failed to create comment' },
      { status: 500 }
    )
  }
}

// GET - Fetch comments for a post
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const postId = searchParams.get('postId')

    if (!postId) {
      return NextResponse.json(
        { error: 'postId is required' },
        { status: 400 }
      )
    }

    if (DEMO_MODE) {
      const comments = mockComments.filter(c => c.postId === postId && !c.parentId);
      return NextResponse.json({ comments });
    }

    const { prisma } = await import('@/lib/prisma');

    const comments = await prisma.comment.findMany({
      where: { postId, parentId: null },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            handle: true,
            avatar: true,
          },
        },
        replies: {
          include: {
            author: {
              select: {
                id: true,
                name: true,
                handle: true,
                avatar: true,
              },
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json({ comments })
  } catch (error) {
    console.error('Error fetching comments:', error)
    return NextResponse.json({ comments: mockComments })
  }
}
