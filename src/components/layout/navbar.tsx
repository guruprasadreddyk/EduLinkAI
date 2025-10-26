"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { 
  GraduationCap, 
  Users, 
  MessageSquare, 
  Briefcase, 
  Trophy, 
  Settings,
  Bell,
  Menu,
  X,
  LogOut,
  User,
  CreditCard,
  LifeBuoy,
  Cloud,
  Keyboard,
  Github,
  UserPlus,
  Mail,
  MessageSquareText,
  PlusCircle,
  UserCheck,
  Calendar
} from "lucide-react"
import { UserRole } from "@/types"

interface NavbarProps {
  user?: {
    id: string
    name: string
    email: string
    image?: string
    role: UserRole
    isVerified: boolean
  }
}

export function Navbar({ user }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleLogout = async () => {
    if (confirm('Are you sure you want to log out?')) {
      try {
        // Call logout API
        await fetch('/api/auth/logout', {
          method: 'POST',
          credentials: 'include'
        })
        
        // Clear any stored user data
        localStorage.removeItem('user')
        
        // Redirect to home page
        window.location.href = '/'
      } catch (error) {
        console.error('Logout error:', error)
        // Still clear local data and redirect even if API fails
        localStorage.removeItem('user')
        window.location.href = '/'
      }
    }
  }

  const getNavigationItems = (role: UserRole) => {
    if (role === "STUDENT") {
      return [
        { href: "/student/dashboard", label: "Dashboard", icon: GraduationCap },
        { href: "/student/mentors", label: "Find Mentors", icon: Users },
        { href: "/student/referrals", label: "Referrals", icon: Briefcase },
        { href: "/student/chat", label: "Chat", icon: MessageSquare },
        { href: "/student/leaderboard", label: "Leaderboard", icon: Trophy },
        { href: "/student/profile", label: "Profile", icon: Settings },
      ]
    }

    if (role === "ALUMNI") {
      return [
        { href: "/alumni/dashboard", label: "Dashboard", icon: GraduationCap },
        { href: "/alumni/referrals/manage", label: "Manage Referrals", icon: Briefcase },
        { href: "/alumni/chat", label: "Chat", icon: MessageSquare },
        { href: "/alumni/leaderboard", label: "Leaderboard", icon: Trophy },
        { href: "/alumni/profile", label: "Profile", icon: Settings },
      ]
    }

    if (role === "ADMIN") {
      return [
        { href: "/admin/dashboard", label: "Admin Dashboard", icon: GraduationCap },
        { href: "/admin/verify", label: "Verify Users", icon: Users },
        { href: "/admin/analytics", label: "Analytics", icon: Trophy },
        { href: "/admin/reports", label: "Reports", icon: Settings },
      ]
    }

    return [
      { href: "/dashboard", label: "Dashboard", icon: GraduationCap },
      { href: "/chat", label: "Chat", icon: MessageSquare },
      { href: "/leaderboard", label: "Leaderboard", icon: Trophy },
      { href: "/profile", label: "Profile", icon: Settings },
    ]
  }

  const navigationItems = user ? getNavigationItems(user.role) : []

  return (
    <nav className="sticky top-0 z-50 glass-strong border-b-0 shadow-medium">
      <div className="container mx-auto px-6">
        <div className="flex h-24 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-4 magnetic group">
            <div className="relative">
              <div className="absolute inset-0 gradient-primary rounded-2xl blur-md opacity-40 group-hover:opacity-60 transition-opacity"></div>
              <div className="relative gradient-primary p-3 rounded-2xl shadow-glow">
                <GraduationCap className="h-8 w-8 text-white" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black gradient-text">EduLinkAI</span>
              <span className="text-xs text-muted-foreground font-semibold tracking-wider uppercase">Connect • Learn • Grow</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          {user && (
            <div className="hidden lg:flex items-center space-x-2">
              {navigationItems.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center space-x-3 px-6 py-3 text-sm font-semibold text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-2xl transition-all duration-300 group magnetic"
                  >
                    <Icon className="h-5 w-5 group-hover:scale-110 transition-all duration-300" />
                    <span>{item.label}</span>
                  </Link>
                )
              })}
            </div>
          )}

          {/* Right side */}
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                {/* Notifications */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="relative magnetic hover-glow">
                      <Bell className="h-6 w-6" />
                      <span className="absolute -top-2 -right-2 h-6 w-6 gradient-primary text-white text-xs rounded-full flex items-center justify-center font-bold shadow-large animate-pulse-glow">
                        3
                      </span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-80" align="end" forceMount>
                    <DropdownMenuLabel className="font-bold text-base gradient-text">
                      🔔 Notifications
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="p-4 cursor-pointer">
                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 animate-pulse-glow"></div>
                        <div className="flex-1">
                          <p className="font-semibold text-sm">New message from Rajesh Kumar</p>
                          <p className="text-xs text-muted-foreground mt-1">"I'd be happy to help with your interview preparation..."</p>
                          <p className="text-xs text-muted-foreground mt-1">2 minutes ago</p>
                        </div>
                      </div>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="p-4 cursor-pointer">
                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2 animate-pulse-glow"></div>
                        <div className="flex-1">
                          <p className="font-semibold text-sm">Mentorship request approved</p>
                          <p className="text-xs text-muted-foreground mt-1">Your request to connect with Sarah Chen has been approved</p>
                          <p className="text-xs text-muted-foreground mt-1">1 hour ago</p>
                        </div>
                      </div>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="p-4 cursor-pointer">
                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                        <div className="flex-1">
                          <p className="font-semibold text-sm">New job referral posted</p>
                          <p className="text-xs text-muted-foreground mt-1">Software Engineer position at Google - Apply now!</p>
                          <p className="text-xs text-muted-foreground mt-1">3 hours ago</p>
                        </div>
                      </div>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-center justify-center text-primary font-semibold">
                      View all notifications
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                {/* User Avatar */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <div className="flex items-center space-x-4 magnetic cursor-pointer group">
                      <div className="relative">
                        <Avatar className="h-12 w-12 ring-2 ring-primary/30 ring-offset-2 ring-offset-background shadow-medium">
                          <AvatarImage src={user.image} alt={user.name} />
                          <AvatarFallback className="gradient-primary text-white font-bold text-lg">
                            {user.name?.charAt(0).toUpperCase() || "U"}
                          </AvatarFallback>
                        </Avatar>
                        {user.isVerified && (
                          <div className="absolute -bottom-1 -right-1 h-5 w-5 bg-gradient-to-r from-green-400 to-green-600 rounded-full flex items-center justify-center shadow-glow">
                            <span className="text-white text-xs font-bold">✓</span>
                          </div>
                        )}
                      </div>
                      <div className="hidden sm:block">
                        <div className="flex items-center space-x-3 mb-1">
                          <span className="text-base font-bold">{user.name}</span>
                          <Badge 
                            variant={user.role === 'ALUMNI' ? 'default' : 'secondary'} 
                            className="text-xs font-bold px-3 py-1 rounded-full"
                          >
                            {user.role === 'ALUMNI' ? '🎓 Alumni' : user.role === 'STUDENT' ? '📚 Student' : '👑 Admin'}
                          </Badge>
                        </div>
                        <div className="text-xs text-muted-foreground font-medium">
                          {user.email}
                        </div>
                      </div>
                    </div>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-64" align="end" forceMount>
                    <DropdownMenuLabel className="font-normal">
                      <div className="flex flex-col space-y-2">
                        <p className="text-sm font-bold gradient-text">{user.name}</p>
                        <p className="text-xs text-muted-foreground">{user.email}</p>
                        <Badge 
                          variant={user.role === 'ALUMNI' ? 'default' : 'secondary'} 
                          className="text-xs font-bold px-3 py-1 rounded-full w-fit"
                        >
                          {user.role === 'ALUMNI' ? '🎓 Alumni' : user.role === 'STUDENT' ? '📚 Student' : '👑 Admin'}
                        </Badge>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="cursor-pointer" asChild>
                      <Link href={user.role === 'STUDENT' ? '/student/profile' : '/alumni/profile'}>
                        <User className="mr-3 h-4 w-4" />
                        <span>Profile Settings</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer" asChild>
                      <Link href={user.role === 'STUDENT' ? '/student/chat' : '/alumni/chat'}>
                        <MessageSquareText className="mr-3 h-4 w-4" />
                        <span>Messages</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer">
                      <Calendar className="mr-3 h-4 w-4" />
                      <span>Schedule</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer">
                      <Settings className="mr-3 h-4 w-4" />
                      <span>Settings</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="cursor-pointer">
                      <LifeBuoy className="mr-3 h-4 w-4" />
                      <span>Support</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer">
                      <Github className="mr-3 h-4 w-4" />
                      <span>GitHub</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem 
                      className="cursor-pointer text-red-600 focus:text-red-600 focus:bg-red-50"
                      onClick={handleLogout}
                    >
                      <LogOut className="mr-3 h-4 w-4" />
                      <span>Log out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                {/* Mobile menu button */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden hover-lift"
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                  {isMobileMenuOpen ? (
                    <X className="h-5 w-5" />
                  ) : (
                    <Menu className="h-5 w-5" />
                  )}
                </Button>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Button variant="ghost" asChild className="magnetic text-base font-semibold">
                  <Link href="/auth/login">Login</Link>
                </Button>
                <Button asChild className="gradient-primary text-white hover-glow shadow-large text-base font-bold px-8 py-3">
                  <Link href="/auth/signup">Get Started</Link>
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        {user && isMobileMenuOpen && (
          <div className="lg:hidden border-t bg-gradient-secondary animate-slide-up">
            <div className="py-6 px-2">
              <div className="grid grid-cols-2 gap-3">
                {navigationItems.map((item) => {
                  const Icon = item.icon
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="flex flex-col items-center space-y-2 p-4 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-white/50 rounded-xl transition-all duration-200 hover-lift group"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                        <Icon className="h-5 w-5 group-hover:scale-110 transition-transform" />
                      </div>
                      <span className="text-center">{item.label}</span>
                    </Link>
                  )
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
