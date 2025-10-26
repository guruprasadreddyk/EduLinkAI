"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Navbar } from "@/components/layout/navbar"
import { 
  Users, 
  MessageSquare, 
  Briefcase, 
  Trophy, 
  Calendar,
  Star,
  ArrowRight,
  TrendingUp,
  Target,
  Clock,
  CheckCircle,
  Award,
  Heart,
  Plus,
  BarChart3
} from "lucide-react"

// Mock alumni user
const mockAlumniUser = {
  id: "1",
  email: "alumni@demo.com",
  name: "Rajesh Kumar",
  role: "ALUMNI" as const,
  isVerified: true,
  image: "/avatars/rajesh.jpg"
}

// Mock data for alumni dashboard
const mockData = {
  activeMentorships: [
    {
      id: "1",
      mentee: {
        name: "Priya Sharma",
        university: "IIT Delhi",
        year: "Final Year",
        image: "/avatars/priya.jpg"
      },
      startDate: "2024-09-15",
      sessionsCompleted: 4,
      nextSession: "2024-10-28T15:00:00Z",
      status: "active"
    },
    {
      id: "2",
      mentee: {
        name: "Arjun Singh",
        university: "NIT Trichy",
        year: "3rd Year",
        image: "/avatars/arjun.jpg"
      },
      startDate: "2024-10-01",
      sessionsCompleted: 2,
      nextSession: "2024-10-30T14:00:00Z",
      status: "active"
    }
  ],
  pendingReferralRequests: [
    {
      id: "1",
      student: {
        name: "Sneha Gupta",
        university: "IIM Bangalore",
        image: "/avatars/sneha.jpg"
      },
      referral: {
        title: "Software Engineer Intern",
        company: "Google"
      },
      requestDate: "2024-10-25",
      message: "I'm very interested in this role and would love your referral. I have strong experience in React and Node.js."
    },
    {
      id: "2",
      student: {
        name: "Karan Mehta",
        university: "BITS Pilani",
        image: "/avatars/karan.jpg"
      },
      referral: {
        title: "Product Manager Intern",
        company: "Microsoft"
      },
      requestDate: "2024-10-24",
      message: "I've been following your career journey and would appreciate your guidance and referral for this PM role."
    }
  ],
  upcomingSessions: [
    {
      id: "1",
      title: "Career Guidance Session",
      mentee: "Priya Sharma",
      date: "2024-10-28",
      time: "3:00 PM",
      duration: 60,
      type: "video_call"
    },
    {
      id: "2",
      title: "Resume Review",
      mentee: "Arjun Singh",
      date: "2024-10-30",
      time: "2:00 PM",
      duration: 45,
      type: "video_call"
    }
  ],
  impactStats: {
    totalMentorships: 12,
    totalReferrals: 8,
    totalSessions: 45,
    averageRating: 4.8,
    successfulPlacements: 6,
    totalPoints: 2850,
    currentLevel: 5,
    leaderboardRank: 15
  },
  recentAchievements: [
    {
      id: "1",
      name: "Top Mentor",
      description: "Rated 5 stars by 10+ mentees",
      icon: "🌟",
      earnedDate: "2024-10-20"
    },
    {
      id: "2",
      name: "Career Catalyst",
      description: "Helped 5 students get job offers",
      icon: "🚀",
      earnedDate: "2024-10-15"
    }
  ]
}

export default function AlumniDashboard() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar user={mockAlumniUser} />
      
      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Welcome back, {mockAlumniUser.name}! 👋</h1>
              <p className="text-muted-foreground mt-1">
                You have 2 pending referral requests and 2 upcoming sessions
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="px-3 py-1">
                Level {mockData.impactStats.currentLevel}
              </Badge>
              <div className="text-right">
                <div className="text-sm font-medium">{mockData.impactStats.totalPoints} points</div>
                <div className="text-xs text-muted-foreground">
                  Rank #{mockData.impactStats.leaderboardRank}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Impact Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Mentorships</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockData.activeMentorships.length}</div>
              <p className="text-xs text-muted-foreground">
                {mockData.impactStats.totalMentorships} total mentorships
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Successful Referrals</CardTitle>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockData.impactStats.successfulPlacements}</div>
              <p className="text-xs text-muted-foreground">
                {mockData.impactStats.totalReferrals} total referrals given
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Sessions Completed</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockData.impactStats.totalSessions}</div>
              <p className="text-xs text-muted-foreground">
                Avg rating: {mockData.impactStats.averageRating}/5.0
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Impact Points</CardTitle>
              <Trophy className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockData.impactStats.totalPoints}</div>
              <p className="text-xs text-muted-foreground">
                +250 this month
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Pending Referral Requests */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center space-x-2">
                      <Briefcase className="h-5 w-5 text-primary" />
                      <span>Pending Referral Requests</span>
                    </CardTitle>
                    <CardDescription>
                      Students requesting your referral for job opportunities
                    </CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Post New Job
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockData.pendingReferralRequests.map((request) => (
                  <div key={request.id} className="p-4 border rounded-lg space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                            {request.student.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-semibold">{request.student.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {request.student.university}
                          </div>
                        </div>
                      </div>
                      <Badge variant="outline">
                        {request.requestDate}
                      </Badge>
                    </div>
                    <div className="bg-muted/50 p-3 rounded">
                      <div className="font-medium text-sm mb-1">
                        {request.referral.title} at {request.referral.company}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {request.message}
                      </p>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" className="flex-1">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Approve
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1">
                        Message
                      </Button>
                      <Button size="sm" variant="outline">
                        Decline
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Active Mentorships */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <Users className="h-5 w-5 text-primary" />
                    <span>Active Mentorships</span>
                  </CardTitle>
                  <Button variant="outline" size="sm">
                    View All
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockData.activeMentorships.map((mentorship) => (
                  <div key={mentorship.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                          {mentorship.mentee.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-semibold">{mentorship.mentee.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {mentorship.mentee.year} • {mentorship.mentee.university}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {mentorship.sessionsCompleted} sessions completed
                        </div>
                      </div>
                    </div>
                    <div className="text-right space-y-2">
                      <Badge variant="default">Active</Badge>
                      <div className="text-xs text-muted-foreground">
                        Next: {new Date(mentorship.nextSession).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Upcoming Sessions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  <span>Upcoming Sessions</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockData.upcomingSessions.map((session) => (
                  <div key={session.id} className="space-y-2 p-3 border rounded-lg">
                    <div className="font-medium text-sm">{session.title}</div>
                    <div className="text-sm text-muted-foreground">
                      with {session.mentee}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {session.date} at {session.time}
                    </div>
                    <Button size="sm" className="w-full">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Join Session
                    </Button>
                  </div>
                ))}
                <Button variant="outline" className="w-full">
                  <Calendar className="h-4 w-4 mr-2" />
                  View Calendar
                </Button>
              </CardContent>
            </Card>

            {/* Recent Achievements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Award className="h-5 w-5 text-primary" />
                  <span>Recent Achievements</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockData.recentAchievements.map((achievement) => (
                  <div key={achievement.id} className="flex items-center space-x-3">
                    <div className="text-2xl">{achievement.icon}</div>
                    <div>
                      <div className="font-medium text-sm">{achievement.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {achievement.description}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Earned {achievement.earnedDate}
                      </div>
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full">
                  <Trophy className="h-4 w-4 mr-2" />
                  View All Achievements
                </Button>
              </CardContent>
            </Card>

            {/* Impact Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  <span>Your Impact</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center p-4 bg-primary/5 rounded-lg">
                    <div className="text-2xl font-bold text-primary">
                      {mockData.impactStats.successfulPlacements}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Students placed through your referrals
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-lg font-bold">{mockData.impactStats.averageRating}</div>
                      <div className="text-xs text-muted-foreground">Avg Rating</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold">{mockData.impactStats.totalSessions}</div>
                      <div className="text-xs text-muted-foreground">Sessions</div>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    View Analytics
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
