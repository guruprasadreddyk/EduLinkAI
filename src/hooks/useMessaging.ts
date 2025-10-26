import { useState, useEffect, useCallback } from 'react'

interface Message {
  id: string
  content: string
  senderId: string
  senderName: string
  timestamp: string
  isMe: boolean
}

interface Chat {
  id: string
  name: string
  role: string
  lastMessage: string
  timestamp: string
  unread: number
  participantId: string
  avatar?: string
}

interface User {
  id: string
  name: string
  email: string
  role: string
  bio?: string
  avatar?: string
  userRole: 'STUDENT' | 'ALUMNI'
}

export function useMessaging(currentUserId: string) {
  const [chats, setChats] = useState<Chat[]>([])
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Fetch user's chats
  const fetchChats = useCallback(async () => {
    if (!currentUserId) return

    setLoading(true)
    setError(null)

    try {
      const response = await fetch(`/api/messages?userId=${currentUserId}`)
      const data = await response.json()

      if (data.success) {
        setChats(data.data)
      } else {
        setError(data.error || 'Failed to fetch chats')
      }
    } catch (err) {
      setError('Network error while fetching chats')
      console.error('Error fetching chats:', err)
    } finally {
      setLoading(false)
    }
  }, [currentUserId])

  // Fetch messages for a specific chat
  const fetchMessages = useCallback(async (chatId: string) => {
    if (!currentUserId || !chatId) return

    setLoading(true)
    setError(null)

    try {
      const response = await fetch(`/api/messages/${chatId}?userId=${currentUserId}`)
      const data = await response.json()

      if (data.success) {
        setMessages(data.data)
      } else {
        setError(data.error || 'Failed to fetch messages')
      }
    } catch (err) {
      setError('Network error while fetching messages')
      console.error('Error fetching messages:', err)
    } finally {
      setLoading(false)
    }
  }, [currentUserId])

  // Send a message
  const sendMessage = useCallback(async (receiverId: string, content: string) => {
    if (!currentUserId || !receiverId || !content.trim()) return

    setError(null)

    try {
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          senderId: currentUserId,
          receiverId: receiverId,
          content: content.trim()
        })
      })

      const data = await response.json()

      if (data.success) {
        // Add the new message to the current messages
        setMessages(prev => [...prev, data.data])
        
        // Refresh chats to update last message
        fetchChats()
        
        return true
      } else {
        setError(data.error || 'Failed to send message')
        return false
      }
    } catch (err) {
      setError('Network error while sending message')
      console.error('Error sending message:', err)
      return false
    }
  }, [currentUserId, fetchChats])

  // Search for users
  const searchUsers = useCallback(async (query: string, role?: 'STUDENT' | 'ALUMNI'): Promise<User[]> => {
    if (!currentUserId) return []

    try {
      const params = new URLSearchParams({
        userId: currentUserId,
        q: query
      })

      if (role) {
        params.append('role', role)
      }

      const response = await fetch(`/api/users/search?${params}`)
      const data = await response.json()

      if (data.success) {
        return data.data
      } else {
        console.error('Error searching users:', data.error)
        return []
      }
    } catch (err) {
      console.error('Network error while searching users:', err)
      return []
    }
  }, [currentUserId])

  // Start a new chat with a user
  const startChat = useCallback(async (receiverId: string, initialMessage?: string) => {
    if (!currentUserId || !receiverId) return null

    try {
      // If there's an initial message, send it
      if (initialMessage) {
        const success = await sendMessage(receiverId, initialMessage)
        if (success) {
          // Refresh chats to get the new chat
          await fetchChats()
          
          // Find the chat with this user
          const updatedChats = await new Promise<Chat[]>((resolve) => {
            setTimeout(async () => {
              const response = await fetch(`/api/messages?userId=${currentUserId}`)
              const data = await response.json()
              resolve(data.success ? data.data : [])
            }, 500) // Small delay to ensure chat is created
          })
          
          const newChat = updatedChats.find(chat => chat.participantId === receiverId)
          return newChat || null
        }
      }
      
      return null
    } catch (err) {
      console.error('Error starting chat:', err)
      return null
    }
  }, [currentUserId, sendMessage, fetchChats])

  // Load chats on mount
  useEffect(() => {
    fetchChats()
  }, [fetchChats])

  return {
    chats,
    messages,
    loading,
    error,
    fetchChats,
    fetchMessages,
    sendMessage,
    searchUsers,
    startChat,
    clearError: () => setError(null)
  }
}
