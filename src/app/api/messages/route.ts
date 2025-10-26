import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db/prisma'

// GET /api/messages - Get user's chats
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 })
    }

    // Get all chats where user is a participant
    const chats = await prisma.chat.findMany({
      where: {
        participants: {
          some: {
            userId: userId
          }
        }
      },
      include: {
        participants: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                image: true,
                role: true,
                profile: {
                  select: {
                    company: true,
                    position: true,
                    university: true
                  }
                }
              }
            }
          }
        },
        messages: {
          orderBy: {
            createdAt: 'desc'
          },
          take: 1,
          include: {
            sender: {
              select: {
                id: true,
                name: true,
                image: true
              }
            }
          }
        }
      },
      orderBy: {
        updatedAt: 'desc'
      }
    })

    // Transform the data for frontend
    const transformedChats = chats.map((chat: any) => {
      const otherParticipant = chat.participants.find((p: any) => p.userId !== userId)
      const lastMessage = chat.messages[0]
      
      // Count unread messages
      const unreadCount = 0 // TODO: Implement proper unread count based on lastReadAt

      return {
        id: chat.id,
        name: otherParticipant?.user.name || 'Unknown User',
        role: otherParticipant?.user.role === 'ALUMNI' 
          ? `${otherParticipant.user.profile?.position || 'Alumni'} at ${otherParticipant.user.profile?.company || 'Company'}`
          : `Student at ${otherParticipant?.user.profile?.university || 'University'}`,
        lastMessage: lastMessage?.content || 'No messages yet',
        timestamp: lastMessage ? new Date(lastMessage.createdAt).toLocaleString() : '',
        unread: unreadCount,
        participantId: otherParticipant?.userId,
        avatar: otherParticipant?.user.image
      }
    })

    return NextResponse.json({ success: true, data: transformedChats })
  } catch (error) {
    console.error('Error fetching chats:', error)
    return NextResponse.json({ error: 'Failed to fetch chats' }, { status: 500 })
  }
}

// POST /api/messages - Send a message
export async function POST(request: NextRequest) {
  try {
    const { senderId, receiverId, content } = await request.json()

    if (!senderId || !receiverId || !content) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Find or create chat between users
    let chat = await prisma.chat.findFirst({
      where: {
        type: 'DIRECT',
        participants: {
          every: {
            userId: {
              in: [senderId, receiverId]
            }
          }
        }
      },
      include: {
        participants: true
      }
    })

    // If no chat exists, create one
    if (!chat) {
      chat = await prisma.chat.create({
        data: {
          type: 'DIRECT',
          participants: {
            create: [
              { userId: senderId },
              { userId: receiverId }
            ]
          }
        },
        include: {
          participants: true
        }
      })
    }

    // Create the message
    const message = await prisma.message.create({
      data: {
        chatId: chat.id,
        senderId: senderId,
        receiverId: receiverId,
        content: content,
        type: 'TEXT'
      },
      include: {
        sender: {
          select: {
            id: true,
            name: true,
            image: true
          }
        },
        receiver: {
          select: {
            id: true,
            name: true,
            image: true
          }
        }
      }
    })

    // Update chat's updatedAt
    await prisma.chat.update({
      where: { id: chat.id },
      data: { updatedAt: new Date() }
    })

    return NextResponse.json({ 
      success: true, 
      data: {
        id: message.id,
        content: message.content,
        senderId: message.senderId,
        senderName: message.sender.name,
        timestamp: message.createdAt,
        isMe: true
      }
    })
  } catch (error) {
    console.error('Error sending message:', error)
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 })
  }
}
