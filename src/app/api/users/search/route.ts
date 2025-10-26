import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db/prisma'

// GET /api/users/search - Search for users to start a chat with
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get('q')
    const currentUserId = searchParams.get('userId')
    const role = searchParams.get('role') // 'STUDENT' or 'ALUMNI'

    if (!currentUserId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 })
    }

    let whereClause: any = {
      id: {
        not: currentUserId // Exclude current user
      },
      isVerified: true // Only show verified users
    }

    // Filter by role if specified
    if (role && (role === 'STUDENT' || role === 'ALUMNI')) {
      whereClause.role = role
    }

    // Add search query if provided
    if (query) {
      whereClause.OR = [
        {
          name: {
            contains: query,
            mode: 'insensitive'
          }
        },
        {
          email: {
            contains: query,
            mode: 'insensitive'
          }
        },
        {
          profile: {
            company: {
              contains: query,
              mode: 'insensitive'
            }
          }
        },
        {
          profile: {
            university: {
              contains: query,
              mode: 'insensitive'
            }
          }
        }
      ]
    }

    const users = await prisma.user.findMany({
      where: whereClause,
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
        role: true,
        profile: {
          select: {
            company: true,
            position: true,
            university: true,
            bio: true
          }
        }
      },
      take: 20 // Limit results
    })

    // Transform users for frontend
    const transformedUsers = users.map((user: any) => ({
      id: user.id,
      name: user.name || 'Unknown User',
      email: user.email,
      role: user.role === 'ALUMNI' 
        ? `${user.profile?.position || 'Alumni'} at ${user.profile?.company || 'Company'}`
        : `Student at ${user.profile?.university || 'University'}`,
      bio: user.profile?.bio,
      avatar: user.image,
      userRole: user.role
    }))

    return NextResponse.json({ success: true, data: transformedUsers })
  } catch (error) {
    console.error('Error searching users:', error)
    return NextResponse.json({ error: 'Failed to search users' }, { status: 500 })
  }
}
