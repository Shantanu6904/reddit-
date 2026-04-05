import { NextRequest, NextResponse } from 'next/server'
import { DEMO_MODE, DEMO_USER } from '@/lib/demo-config'
import { mockUsers, mockPosts } from '@/lib/mockData'

// GET - Get user profile
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ userId: string }> }
) {
  try {
    const { userId } = await params;

    if (DEMO_MODE) {
      const demoUser = {
        id: DEMO_USER.id,
        name: DEMO_USER.name,
        handle: DEMO_USER.handle,
        avatar: DEMO_USER.avatar,
        bio: DEMO_USER.bio,
        location: DEMO_USER.location,
        website: DEMO_USER.website,
        followers: 2341,
        following: 845,
        posts: mockPosts.filter(p => p.author.id === DEMO_USER.id || p.author.handle === DEMO_USER.handle),
      };
      return NextResponse.json({ user: demoUser });
    }

    const { prisma } = await import('@/lib/prisma');

    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        posts: {
          select: {
            id: true,
            title: true,
            content: true,
            category: true,
            image: true,
            createdAt: true,
            likes: { select: { userId: true } },
            comments: { select: { id: true } },
            author: {
              select: {
                id: true,
                name: true,
                handle: true,
                avatar: true,
              },
            },
          },
          orderBy: { createdAt: 'desc' },
        },
        _count: {
          select: {
            followedBy: true,
            following: true,
          },
        },
      },
    });

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        handle: user.handle,
        avatar: user.avatar,
        bio: user.bio,
        location: user.location,
        website: user.website,
        followers: user._count.followedBy,
        following: user._count.following,
        posts: user.posts,
      },
    });
  } catch (error) {
    console.error('Error fetching user profile:', error);
    return NextResponse.json(
      { error: 'Failed to fetch user profile' },
      { status: 500 }
    );
  }
}

// PATCH - Update user profile
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ userId: string }> }
) {
  try {
    const { userId } = await params;

    if (DEMO_MODE) {
      return NextResponse.json({ 
        user: {
          id: DEMO_USER.id,
          name: DEMO_USER.name,
          handle: DEMO_USER.handle,
          avatar: DEMO_USER.avatar,
          bio: 'Demo mode - profile updated',
        }
      });
    }

    const { prisma } = await import('@/lib/prisma');
    const { getAuth } = await import('@clerk/nextjs/server');
    
    const { userId: authUserId } = getAuth(request);

    if (!authUserId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user || user.clerkId !== authUserId) {
      return NextResponse.json(
        { error: 'Forbidden' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { bio, location, website, name } = body;

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        ...(bio !== undefined && { bio }),
        ...(location !== undefined && { location }),
        ...(website !== undefined && { website }),
        ...(name !== undefined && { name }),
      },
      select: {
        id: true,
        name: true,
        handle: true,
        avatar: true,
        bio: true,
        location: true,
        website: true,
      },
    });

    return NextResponse.json({ user: updatedUser });
  } catch (error) {
    console.error('Error updating user profile:', error);
    return NextResponse.json(
      { error: 'Failed to update user profile' },
      { status: 500 }
    );
  }
}
