// Base types - will be replaced with Prisma generated types once DB is set up
export interface User {
  id: string
  email: string
  name: string | null
  image: string | null
  role: UserRole
  isVerified: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Profile {
  id: string
  userId: string
  bio: string | null
  company: string | null
  position: string | null
  location: string | null
  website: string | null
  linkedin: string | null
  github: string | null
  skills: string[]
  interests: string[]
  graduationYear: number | null
  degree: string | null
  university: string | null
  isAvailableForMentorship: boolean
  mentorshipCapacity: number
  createdAt: Date
  updatedAt: Date
}

export interface Mentorship {
  id: string
  mentorId: string
  menteeId: string
  status: MentorshipStatus
  matchScore: number | null
  matchReason: string | null
  createdAt: Date
  updatedAt: Date
}

export interface MentorshipSession {
  id: string
  mentorshipId: string
  title: string
  description: string | null
  scheduledAt: Date
  duration: number
  status: SessionStatus
  meetingLink: string | null
  notes: string | null
  mentorFeedback: string | null
  menteeFeedback: string | null
  mentorRating: number | null
  menteeRating: number | null
  createdAt: Date
  updatedAt: Date
}

export interface Referral {
  id: string
  posterId: string
  title: string
  company: string
  description: string
  location: string | null
  jobType: JobType
  experience: string | null
  skills: string[]
  isActive: boolean
  expiresAt: Date | null
  createdAt: Date
  updatedAt: Date
}

export interface ReferralRequest {
  id: string
  referralId: string
  requesterId: string
  message: string | null
  status: ReferralStatus
  response: string | null
  respondedAt: Date | null
  createdAt: Date
  updatedAt: Date
}

export interface UserPoints {
  id: string
  userId: string
  totalPoints: number
  currentLevel: number
  mentorshipPoints: number
  referralPoints: number
  engagementPoints: number
  updatedAt: Date
}

export interface Achievement {
  id: string
  name: string
  description: string
  icon: string
  category: AchievementCategory
  pointsRequired: number | null
  actionsRequired: number | null
  createdAt: Date
}

export interface UserAchievement {
  id: string
  userId: string
  achievementId: string
  earnedAt: Date
}

// Extended User Types
export type UserWithProfile = User & {
  profile: Profile | null
}

export type UserWithPoints = User & {
  points: UserPoints | null
  achievements: (UserAchievement & { achievement: Achievement })[]
}

// Mentorship Types
export type MentorshipWithUsers = Mentorship & {
  mentor: UserWithProfile
  mentee: UserWithProfile
  sessions: MentorshipSession[]
}

export type MentorshipSessionWithMentorship = MentorshipSession & {
  mentorship: MentorshipWithUsers
}

// Referral Types
export type ReferralWithPoster = Referral & {
  poster: UserWithProfile
  requests: ReferralRequest[]
}

export type ReferralRequestWithDetails = ReferralRequest & {
  referral: ReferralWithPoster
  requester: UserWithProfile
}

// Chat Types
export interface ChatMessage {
  id: string
  content: string
  senderId: string
  senderName: string
  senderImage?: string
  timestamp: Date
  isRead: boolean
}

export interface ChatRoom {
  id: string
  name?: string
  participants: {
    id: string
    name: string
    image?: string
    isOnline: boolean
  }[]
  lastMessage?: ChatMessage
  unreadCount: number
}

// AI Matching Types
export interface MentorMatch {
  mentor: UserWithProfile
  matchScore: number
  matchReasons: string[]
  commonSkills: string[]
  commonInterests: string[]
}

export interface AIMatchingCriteria {
  skills: string[]
  interests: string[]
  careerGoals?: string[]
  preferredIndustries?: string[]
}

// Dashboard Types
export interface StudentDashboardData {
  user: UserWithPoints
  mentorSuggestions: MentorMatch[]
  upcomingSessions: MentorshipSessionWithMentorship[]
  activeReferrals: ReferralRequestWithDetails[]
  recentAchievements: (UserAchievement & { achievement: Achievement })[]
  leaderboardRank: number
}

export interface AlumniDashboardData {
  user: UserWithPoints
  activeMentorships: MentorshipWithUsers[]
  pendingReferralRequests: ReferralRequestWithDetails[]
  upcomingSessions: MentorshipSessionWithMentorship[]
  impactStats: {
    totalMentorships: number
    totalReferrals: number
    totalSessions: number
    averageRating: number
  }
}

export interface AdminDashboardData {
  totalUsers: number
  totalMentorships: number
  totalReferrals: number
  pendingVerifications: number
  engagementStats: {
    dailyActiveUsers: number
    weeklyActiveUsers: number
    monthlyActiveUsers: number
  }
  topMentors: UserWithPoints[]
  recentActivity: ActivityLog[]
}

// Activity & Analytics Types
export interface ActivityLog {
  id: string
  type: 'mentorship_created' | 'referral_posted' | 'session_completed' | 'user_verified'
  userId: string
  userName: string
  description: string
  timestamp: Date
}

export interface AnalyticsData {
  userGrowth: { date: string; count: number }[]
  mentorshipTrends: { date: string; count: number }[]
  skillDistribution: { skill: string; count: number }[]
  engagementMetrics: {
    averageSessionDuration: number
    completionRate: number
    satisfactionScore: number
  }
}

// Form Types
export interface LoginFormData {
  email: string
  password: string
  role?: 'STUDENT' | 'ALUMNI'
}

export interface SignupFormData {
  name: string
  email: string
  password: string
  role: 'STUDENT' | 'ALUMNI'
  university?: string
  graduationYear?: number
}

export interface ProfileFormData {
  name: string
  bio?: string
  company?: string
  position?: string
  location?: string
  website?: string
  linkedin?: string
  github?: string
  skills: string[]
  interests: string[]
  graduationYear?: number
  degree?: string
  university?: string
  isAvailableForMentorship?: boolean
  mentorshipCapacity?: number
}

export interface ReferralFormData {
  title: string
  company: string
  description: string
  location?: string
  jobType: 'FULL_TIME' | 'PART_TIME' | 'INTERNSHIP' | 'CONTRACT' | 'FREELANCE'
  experience?: string
  skills: string[]
  expiresAt?: Date
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

// Socket.io Event Types
export interface ServerToClientEvents {
  message: (message: ChatMessage) => void
  userOnline: (userId: string) => void
  userOffline: (userId: string) => void
  mentorshipUpdate: (mentorship: MentorshipWithUsers) => void
  referralUpdate: (referral: ReferralWithPoster) => void
  notification: (notification: Notification) => void
}

export interface ClientToServerEvents {
  sendMessage: (data: { chatId: string; content: string; receiverId?: string }) => void
  joinRoom: (roomId: string) => void
  leaveRoom: (roomId: string) => void
  typing: (data: { chatId: string; isTyping: boolean }) => void
}

// Notification Types
export interface Notification {
  id: string
  type: 'mentorship_request' | 'referral_request' | 'session_reminder' | 'achievement_earned'
  title: string
  message: string
  userId: string
  isRead: boolean
  createdAt: Date
  actionUrl?: string
}

// Component Props Types
export interface MentorCardProps {
  mentor: UserWithProfile
  matchScore?: number
  onRequestMentorship: (mentorId: string) => void
}

export interface ReferralCardProps {
  referral: ReferralWithPoster
  onRequestReferral: (referralId: string) => void
  showActions?: boolean
}

export interface ChatComponentProps {
  currentUserId: string
  chatRooms: ChatRoom[]
  activeChat?: ChatRoom
  onSelectChat: (chatId: string) => void
  onSendMessage: (content: string) => void
}

// Utility Types
export type UserRole = 'STUDENT' | 'ALUMNI' | 'ADMIN'
export type MentorshipStatus = 'PENDING' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED'
export type ReferralStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'EXPIRED'
export type SessionStatus = 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED' | 'NO_SHOW'
export type JobType = 'FULL_TIME' | 'PART_TIME' | 'INTERNSHIP' | 'CONTRACT' | 'FREELANCE'
export type AchievementCategory = 'MENTORSHIP' | 'REFERRALS' | 'ENGAGEMENT' | 'MILESTONE'
