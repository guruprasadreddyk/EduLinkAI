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
  Brain
} from "lucide-react"
import { mockUser } from "@/lib/auth/config"

// Mock data for the dashboard
const mockData = {
  mentorSuggestions: [
    {
      id: "1",
      name: "Rajesh Kumar",
      company: "Google",
      position: "Senior Software Engineer",
      skills: ["React", "Node.js", "System Design"],
      matchScore: 95,
      image: "/avatars/rajesh.jpg"
    },
    {
      id: "2", 
      name: "Priya Singh",
      company: "Microsoft",
      position: "Product Manager",
      skills: ["Product Strategy", "Data Analysis", "Leadership"],
      matchScore: 88,
      image: "/avatars/priya.jpg"
    },
    {
      id: "3",
      name: "Amit Sharma",
      company: "Amazon",
      position: "ML Engineer",
      skills: ["Machine Learning", "Python", "AWS"],
      matchScore: 82,
      image: "/avatars/amit.jpg"
    }
  ],
  upcomingSessions: [
    {
      id: "1",
      title: "Career Guidance Session",
      mentor: "Rajesh Kumar",
      date: "2024-10-28",
      time: "3:00 PM",
      duration: 60
    },
    {
      id: "2",
      title: "Resume Review",
      mentor: "Priya Singh", 
      date: "2024-10-30",
      time: "2:00 PM",
      duration: 45
    }
  ],
  activeReferrals: [
    {
      id: "1",
      title: "Software Engineer Intern",
      company: "Google",
      status: "pending",
      appliedDate: "2024-10-20"
    },
    {
      id: "2",
      title: "Product Manager Intern",
      company: "Microsoft",
      status: "approved",
      appliedDate: "2024-10-18"
    }
  ],
  recentAchievements: [
    {
      id: "1",
      name: "First Connection",
      description: "Connected with your first mentor",
      icon: "🤝",
      earnedDate: "2024-10-15"
    },
    {
      id: "2",
      name: "Active Learner",
      description: "Completed 5 mentorship sessions",
      icon: "📚",
      earnedDate: "2024-10-22"
    }
  ],
  stats: {
    totalPoints: 1250,
    currentLevel: 3,
    leaderboardRank: 42,
    mentorshipSessions: 8,
    referralsReceived: 3
  }
}

export default function StudentDashboard() {
  return (
    <div className="min-h-screen gradient-mesh">
      <Navbar user={mockUser} />
      
      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-16 animate-fade-in">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-5xl lg:text-6xl font-black mb-4 gradient-text">
                Welcome back, {mockUser.name}! 🚀
              </h1>
              <p className="text-2xl text-muted-foreground font-light">Here's what's happening with your mentorship journey</p>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <Badge variant="secondary" className="px-6 py-3 text-base font-bold glass border-0 shadow-soft">
                📚 Student
              </Badge>
              <Badge variant="outline" className="px-6 py-3 text-base font-bold glass border-primary/30 text-primary">
                🔥 Level 2
              </Badge>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="group animate-slide-up">
            <div className="glass-strong p-8 rounded-3xl shadow-large hover-glow magnetic h-full">
              <div className="flex items-center justify-between mb-6">
                <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center shadow-glow">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <div className="text-right">
                  <div className="text-4xl font-black gradient-text mb-1">2</div>
                  <p className="text-sm text-muted-foreground font-semibold">Active</p>
                </div>
              </div>
              <h3 className="text-lg font-bold mb-2">Mentorships</h3>
              <p className="text-sm text-muted-foreground flex items-center">
                <TrendingUp className="h-4 w-4 mr-2 text-green-500" />
                +1 from last month
              </p>
            </div>
          </div>

          <div className="group animate-slide-up" style={{animationDelay: '0.1s'}}>
            <div className="glass-strong p-8 rounded-3xl shadow-large hover-glow magnetic h-full">
              <div className="flex items-center justify-between mb-6">
                <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center shadow-glow">
                  <MessageSquare className="h-8 w-8 text-white" />
                </div>
                <div className="text-right">
                  <div className="text-4xl font-black gradient-text mb-1">12</div>
                  <p className="text-sm text-muted-foreground font-semibold">Total</p>
                </div>
              </div>
              <h3 className="text-lg font-bold mb-2">Messages</h3>
              <p className="text-sm text-muted-foreground flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-2 animate-pulse-glow"></div>
                3 unread messages
              </p>
            </div>
          </div>

          <div className="group animate-slide-up" style={{animationDelay: '0.2s'}}>
            <div className="glass-strong p-8 rounded-3xl shadow-large hover-glow magnetic h-full">
              <div className="flex items-center justify-between mb-6">
                <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center shadow-glow">
                  <Trophy className="h-8 w-8 text-white" />
                </div>
                <div className="text-right">
                  <div className="text-4xl font-black gradient-text mb-1">1250</div>
                  <p className="text-sm text-muted-foreground font-semibold">Points</p>
                </div>
              </div>
              <h3 className="text-lg font-bold mb-2">Achievements</h3>
              <p className="text-sm text-muted-foreground flex items-center">
                <Award className="h-4 w-4 mr-2 text-yellow-500" />
                +150 this week
              </p>
            </div>
          </div>

          <div className="group animate-slide-up" style={{animationDelay: '0.3s'}}>
            <div className="glass-strong p-8 rounded-3xl shadow-large hover-glow magnetic h-full">
              <div className="flex items-center justify-between mb-6">
                <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center shadow-glow">
                  <TrendingUp className="h-8 w-8 text-white" />
                </div>
                <div className="text-right">
                  <div className="text-4xl font-black gradient-text mb-1">#42</div>
                  <p className="text-sm text-muted-foreground font-semibold">Rank</p>
                </div>
              </div>
              <h3 className="text-lg font-bold mb-2">Leaderboard</h3>
              <p className="text-sm text-muted-foreground flex items-center">
                <TrendingUp className="h-4 w-4 mr-2 text-green-500" />
                +5 positions up
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* AI Mentor Suggestions */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center space-x-2">
                      <Brain className="h-5 w-5 text-primary" />
                      <span>AI Mentor Suggestions</span>
                    </CardTitle>
                    <CardDescription>
                      Personalized mentor matches based on your interests and goals
                    </CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    View All
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockData.mentorSuggestions.map((mentor) => (
                  <div key={mentor.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                          {mentor.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-semibold">{mentor.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {mentor.position} at {mentor.company}
                        </div>
                        <div className="flex items-center space-x-2 mt-1">
                          <div className="flex items-center space-x-1">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            <span className="text-xs font-medium">{mentor.matchScore}% match</span>
                          </div>
                          <div className="flex space-x-1">
                            {mentor.skills.slice(0, 2).map((skill) => (
                              <Badge key={skill} variant="secondary" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    <Button size="sm">
                      Request Mentorship
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Upcoming Sessions */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    <span>Upcoming Sessions</span>
                  </CardTitle>
                  <Button variant="outline" size="sm">
                    Schedule New
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockData.upcomingSessions.map((session) => (
                  <div key={session.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Clock className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <div className="font-semibold">{session.title}</div>
                        <div className="text-sm text-muted-foreground">
                          with {session.mentor}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {session.date} at {session.time} • {session.duration} min
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      Join
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Referral Tracker */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Briefcase className="h-5 w-5 text-primary" />
                  <span>Referral Tracker</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockData.activeReferrals.map((referral) => (
                  <div key={referral.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="font-medium text-sm">{referral.title}</div>
                      <Badge variant={referral.status === "approved" ? "default" : "secondary"}>
                        {referral.status}
                      </Badge>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {referral.company} • Applied {referral.appliedDate}
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full mt-4">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  View All Referrals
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
                <Button variant="outline" className="w-full mt-4">
                  <Trophy className="h-4 w-4 mr-2" />
                  View Leaderboard
                </Button>
              </CardContent>
            </Card>

            {/* AI Assistant */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Brain className="h-5 w-5 text-primary" />
                  <span>AI Career Assistant</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-muted rounded-lg">
                    <div className="text-sm">
                      💡 <strong>Tip:</strong> Update your skills to get better mentor matches!
                    </div>
                  </div>
                  <div className="p-3 bg-muted rounded-lg">
                    <div className="text-sm">
                      📝 <strong>Suggestion:</strong> Schedule a resume review session this week.
                    </div>
                  </div>
                  <Button variant="outline" className="w-full">
                    Ask AI Assistant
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
