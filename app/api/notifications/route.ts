import { NextRequest, NextResponse } from 'next/server'
import { DEMO_MODE, DEMO_USER } from '@/lib/demo-config'

const mockNotifications = [
  {
    id: '1',
    type: 'like',
    actor: { id: '2', name: 'अंजली गुप्ता', handle: '@anjalipoet', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop' },
    post: { id: '1', title: 'साकरे राज्य' },
    read: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    type: 'comment',
    actor: { id: '3', name: 'विजय पाटील', handle: '@vijayart', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop' },
    post: { id: '1', title: 'साकरे राज्य' },
    read: true,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
];

// GET - Get user notifications
export async function GET(request: NextRequest) {
  try {
    if (DEMO_MODE) {
      return NextResponse.json({
        notifications: mockNotifications,
        unreadCount: mockNotifications.filter(n => !n.read).length,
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

    const user = await prisma.user.findUnique({
      where: { clerkId: userId },
    })

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    const notifications = await prisma.notification.findMany({
      where: { userId: user.id },
      include: {
        post: {
          select: {
            id: true,
            title: true,
          },
        },
        actor: {
          select: {
            id: true,
            name: true,
            handle: true,
            avatar: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
      take: 50,
    })

    await prisma.notification.updateMany({
      where: { userId: user.id, read: false },
      data: { read: true },
    })

    const unreadCount = await prisma.notification.count({
      where: { userId: user.id, read: false },
    })

    return NextResponse.json({ 
      notifications,
      unreadCount 
    })
  } catch (error) {
    console.error('Error fetching notifications:', error)
    return NextResponse.json({
      notifications: mockNotifications,
      unreadCount: 1,
    })
  }
}
