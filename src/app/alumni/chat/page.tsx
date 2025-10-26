"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Navbar } from "@/components/layout/navbar"
import { Send, MessageSquare, Search, Plus } from "lucide-react"
// Mock alumni user
const mockAlumniUser = {
  id: "2", // Different ID from student
  email: "alumni@demo.com",
  name: "Rajesh Kumar",
  role: "ALUMNI" as const,
  isVerified: true
}

// Mock data for alumni chat
const mockChats = [
  {
    id: "1",
    name: "Priya Sharma",
    role: "Student at IIT Delhi",
    lastMessage: "Thank you for the guidance!",
    timestamp: "5 min ago",
    unread: 1,
    participantId: "1"
  },
  {
    id: "2", 
    name: "Arjun Singh",
    role: "Student at NIT Trichy",
    lastMessage: "Can we schedule a call?",
    timestamp: "2 hours ago",
    unread: 0,
    participantId: "3"
  }
]

const mockMessages = [
  {
    id: "1",
    senderId: "1",
    senderName: "Priya Sharma",
    content: "Hi! I wanted to ask about career opportunities in tech",
    timestamp: "2:30 PM",
    isMe: false
  },
  {
    id: "2",
    senderId: "2",
    senderName: "You",
    content: "Sure! I'd be happy to help. What specific area are you interested in?",
    timestamp: "2:32 PM", 
    isMe: true
  },
  {
    id: "3",
    senderId: "1",
    senderName: "Priya Sharma",
    content: "I'm particularly interested in software engineering roles at big tech companies",
    timestamp: "2:35 PM",
    isMe: false
  }
]

export default function AlumniChatPage() {
  // Using mock data for now - will be replaced with real API calls once database is set up
  const chats = mockChats
  const [messages, setMessages] = useState(mockMessages)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  const [selectedChat, setSelectedChat] = useState<any>(null)
  const [newMessage, setNewMessage] = useState("")
  const [showUserSearch, setShowUserSearch] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [searchLoading, setSearchLoading] = useState(false)

  // Select first chat when chats load
  useEffect(() => {
    if (chats.length > 0 && !selectedChat) {
      setSelectedChat(chats[0])
    }
  }, [chats, selectedChat])

  const handleSelectChat = (chat: any) => {
    setSelectedChat(chat)
    // In a real app, this would fetch messages for the selected chat
  }

  const handleSendMessage = async () => {
    if (newMessage.trim() && selectedChat) {
      // Add the new message to the messages list
      const newMsg = {
        id: Date.now().toString(),
        senderId: mockAlumniUser.id,
        senderName: "You",
        content: newMessage,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isMe: true
      }
      setMessages(prev => [...prev, newMsg])
      setNewMessage("")
      
      // Simulate a response after a delay
      setTimeout(() => {
        const response = {
          id: (Date.now() + 1).toString(),
          senderId: selectedChat.participantId,
          senderName: selectedChat.name,
          content: "Thank you so much for your help! This is really valuable advice.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isMe: false
        }
        setMessages(prev => [...prev, response])
      }, 1000)
    }
  }

  const handleSearchUsers = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([])
      return
    }

    setSearchLoading(true)
    // Mock search results for students
    const mockUsers = [
      { id: "6", name: "Amit Patel", role: "Student at IIT Bombay", bio: "Computer Science student" },
      { id: "7", name: "Sneha Gupta", role: "Student at BITS Pilani", bio: "Electronics engineering student" }
    ].filter(user => user.name.toLowerCase().includes(query.toLowerCase()))
    
    setTimeout(() => {
      setSearchResults(mockUsers)
      setSearchLoading(false)
    }, 500)
  }

  const handleStartChat = async (user: any) => {
    // In a real app, this would create a new chat
    setShowUserSearch(false)
    setSearchQuery("")
    setSearchResults([])
    alert(`Starting chat with ${user.name} - This will be implemented with database integration!`)
  }

  const clearError = () => setError(null)

  return (
    <div className="min-h-screen bg-background">
      <Navbar user={mockAlumniUser} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Messages</h1>
            <p className="text-muted-foreground">Chat with your mentees and students</p>
          </div>
          <Button onClick={() => setShowUserSearch(true)} className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            New Chat
          </Button>
        </div>

        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-md">
            <p className="text-red-800">{error}</p>
            <Button variant="outline" size="sm" onClick={clearError} className="mt-2">
              Dismiss
            </Button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
          {/* Chat List */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Conversations</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {loading && chats.length === 0 ? (
                <div className="p-4 text-center text-muted-foreground">
                  Loading chats...
                </div>
              ) : chats.length === 0 ? (
                <div className="p-4 text-center text-muted-foreground">
                  No conversations yet. Start a new chat!
                </div>
              ) : (
                <div className="space-y-1">
                  {chats.map((chat: any) => (
                    <div
                      key={chat.id}
                      onClick={() => handleSelectChat(chat)}
                      className={`p-4 cursor-pointer hover:bg-muted/50 border-b ${
                        selectedChat?.id === chat.id ? "bg-muted" : ""
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                            {chat.name.split(' ').map((n: any) => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <div className="font-semibold text-sm truncate">{chat.name}</div>
                            <div className="text-xs text-muted-foreground">{chat.timestamp}</div>
                          </div>
                          <div className="text-xs text-muted-foreground truncate">{chat.role}</div>
                          <div className="text-sm text-muted-foreground truncate">{chat.lastMessage}</div>
                        </div>
                        {chat.unread > 0 && (
                          <div className="bg-primary text-primary-foreground rounded-full w-5 h-5 flex items-center justify-center text-xs">
                            {chat.unread}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Chat Messages */}
          <Card className="lg:col-span-2">
            {selectedChat ? (
              <>
                <CardHeader className="border-b">
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                        {selectedChat.name.split(' ').map((n: any) => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg">{selectedChat.name}</CardTitle>
                      <div className="text-sm text-muted-foreground">{selectedChat.role}</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col h-full p-0">
                  {/* Messages */}
                  <div className="flex-1 p-4 space-y-4 overflow-y-auto">
                    {loading && messages.length === 0 ? (
                      <div className="text-center text-muted-foreground">
                        Loading messages...
                      </div>
                    ) : messages.length === 0 ? (
                      <div className="text-center text-muted-foreground">
                        No messages yet. Start the conversation!
                      </div>
                    ) : (
                      messages.map((message: any) => (
                        <div
                          key={message.id}
                          className={`flex ${message.isMe ? "justify-end" : "justify-start"}`}
                        >
                          <div
                            className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                              message.isMe
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted"
                            }`}
                          >
                            <div className="text-sm">{message.content}</div>
                            <div className={`text-xs mt-1 ${
                              message.isMe ? "text-primary-foreground/70" : "text-muted-foreground"
                            }`}>
                              {message.timestamp}
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Message Input */}
                  <div className="border-t p-4">
                    <div className="flex space-x-2">
                      <Input
                        placeholder="Type your message..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                        className="flex-1"
                        disabled={loading}
                      />
                      <Button onClick={handleSendMessage} size="icon" disabled={loading || !newMessage.trim()}>
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </>
            ) : (
              <CardContent className="flex items-center justify-center h-full">
                <div className="text-center text-muted-foreground">
                  <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Select a conversation to start messaging</p>
                </div>
              </CardContent>
            )}
          </Card>
        </div>

        {/* User Search Modal */}
        {showUserSearch && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <Card className="w-full max-w-md mx-4">
              <CardHeader>
                <CardTitle>Start New Chat</CardTitle>
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search students by name, university..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value)
                      handleSearchUsers(e.target.value)
                    }}
                    className="pl-10"
                  />
                </div>
              </CardHeader>
              <CardContent className="max-h-96 overflow-y-auto">
                {searchLoading ? (
                  <div className="text-center py-4 text-muted-foreground">
                    Searching...
                  </div>
                ) : searchResults.length === 0 && searchQuery ? (
                  <div className="text-center py-4 text-muted-foreground">
                    No students found
                  </div>
                ) : (
                  <div className="space-y-2">
                    {searchResults.map((user: any) => (
                      <div
                        key={user.id}
                        onClick={() => handleStartChat(user)}
                        className="p-3 rounded-lg border cursor-pointer hover:bg-muted/50"
                      >
                        <div className="flex items-center space-x-3">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="bg-primary/10 text-primary text-xs">
                              {user.name.split(' ').map((n: any) => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-sm">{user.name}</div>
                            <div className="text-xs text-muted-foreground truncate">{user.role}</div>
                            {user.bio && (
                              <div className="text-xs text-muted-foreground truncate">{user.bio}</div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
              <div className="p-4 border-t">
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setShowUserSearch(false)
                    setSearchQuery("")
                    setSearchResults([])
                  }}
                  className="w-full"
                >
                  Cancel
                </Button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
