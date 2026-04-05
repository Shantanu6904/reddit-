import { NextRequest, NextResponse } from 'next/server'
import { DEMO_MODE } from '@/lib/demo-config'

// POST - Sync Clerk user to our database
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, email_addresses, first_name, last_name, image_url } = body.data

    if (DEMO_MODE) {
      return NextResponse.json({ success: true, message: 'Demo mode - user sync skipped' });
    }

    const email = email_addresses[0]?.email_address
    const handle = `user${id.slice(-6)}`

    const { prisma } = await import('@/lib/prisma');

    await prisma.user.upsert({
      where: { clerkId: id },
      update: {
        email,
        name: `${first_name || ''} ${last_name || ''}`.trim(),
        avatar: image_url,
      },
      create: {
        clerkId: id,
        email,
        name: `${first_name || ''} ${last_name || ''}`.trim() || 'User',
        handle,
        avatar: image_url,
      },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error syncing user:', error)
    return NextResponse.json(
      { error: 'Failed to sync user' },
      { status: 500 }
    )
  }
}
