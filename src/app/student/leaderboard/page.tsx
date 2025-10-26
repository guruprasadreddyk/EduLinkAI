"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Navbar } from "@/components/layout/navbar"
import { 
  Trophy, 
  Medal, 
  Crown, 
  Star, 
  TrendingUp, 
  Users, 
  Calendar,
  Award,
  Target,
  Zap,
  CheckCircle
} from "lucide-react"
import { mockUser } from "@/lib/auth/config"

// Mock leaderboard data
const mockLeaderboard = [
  {
    id: "1",
    rank: 1,
    name: "Priya Sharma",
    university: "IIT Delhi",
    year: "Final Year",
    image: "/avatars/priya.jpg",
    points: 3250,
    level: 7,
    badges: ["🏆", "🌟", "💬", "🚀", "📚"],
    weeklyGain: 450,
    achievements: {
      mentorships: 12,
      referrals: 8,
      sessions: 25
    }
  },
  {
    id: "2",
    rank: 2,
    name: "Arjun Singh",
    university: "NIT Trichy",
    year: "3rd Year",
    image: "/avatars/arjun.jpg",
    points: 2980,
    level: 6,
    badges: ["🥈", "💬", "🚀", "📚"],
    weeklyGain: 320,
    achievements: {
      mentorships: 10,
      referrals: 6,
      sessions: 22
    }
  },
  {
    id: "3",
    rank: 3,
    name: "Sneha Gupta",
    university: "IIM Bangalore",
    year: "2nd Year MBA",
    image: "/avatars/sneha.jpg",
    points: 2750,
    level: 6,
    badges: ["🥉", "🌟", "💬", "📚"],
    weeklyGain: 280,
    achievements: {
      mentorships: 9,
      referrals: 5,
      sessions: 20
    }
  },
  {
    id: "4",
    rank: 4,
    name: "Karan Mehta",
    university: "BITS Pilani",
    year: "Final Year",
    image: "/avatars/karan.jpg",
    points: 2500,
    level: 5,
    badges: ["💬", "🚀", "📚"],
    weeklyGain: 200,
    achievements: {
      mentorships: 8,
      referrals: 4,
      sessions: 18
    }
  },
  {
    id: "5",
    rank: 5,
    name: "Ananya Patel",
    university: "IIT Bombay",
    year: "3rd Year",
    image: "/avatars/ananya.jpg",
    points: 2350,
    level: 5,
    badges: ["🌟", "💬", "📚"],
    weeklyGain: 180,
    achievements: {
      mentorships: 7,
      referrals: 3,
      sessions: 16
    }
  }
]

// Mock current user stats
const currentUserStats = {
  rank: 42,
  points: 1250,
  level: 3,
  weeklyGain: 150,
  badges: ["💬", "📚"],
  achievements: {
    mentorships: 3,
    referrals: 1,
    sessions: 8
  }
}

// Mock achievements data
const availableAchievements = [
  {
    id: "1",
    name: "First Connection",
    description: "Connect with your first mentor",
    icon: "🤝",
    points: 50,
    unlocked: true
  },
  {
    id: "2",
    name: "Active Learner",
    description: "Complete 5 mentorship sessions",
    icon: "📚",
    points: 100,
    unlocked: true
  },
  {
    id: "3",
    name: "Conversation Starter",
    description: "Send 20 messages in chat",
    icon: "💬",
    points: 75,
    unlocked: true
  },
  {
    id: "4",
    name: "Rising Star",
    description: "Reach level 5",
    icon: "🌟",
    points: 200,
    unlocked: false
  },
  {
    id: "5",
    name: "Top Performer",
    description: "Reach top 10 on leaderboard",
    icon: "🏆",
    points: 500,
    unlocked: false
  },
  {
    id: "6",
    name: "Networking Pro",
    description: "Connect with 10 mentors",
    icon: "🚀",
    points: 300,
    unlocked: false
  }
]

export default function LeaderboardPage() {
  const [activeTab, setActiveTab] = useState<"leaderboard" | "achievements">("leaderboard")

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="h-6 w-6 text-yellow-500" />
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />
      case 3:
        return <Medal className="h-6 w-6 text-amber-600" />
      default:
        return <span className="text-lg font-bold text-muted-foreground">#{rank}</span>
    }
  }

  const getRankBadge = (rank: number) => {
    if (rank === 1) return "🏆"
    if (rank === 2) return "🥈"
    if (rank === 3) return "🥉"
    return ""
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar user={mockUser} />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Leaderboard</h1>
          <p className="text-muted-foreground">
            See how you rank among your peers and unlock new achievements
          </p>
        </div>

        {/* Current User Stats */}
        <Card className="mb-8 border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Trophy className="h-5 w-5 text-primary" />
              <span>Your Stats</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">#{currentUserStats.rank}</div>
                <div className="text-sm text-muted-foreground">Current Rank</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{currentUserStats.points}</div>
                <div className="text-sm text-muted-foreground">Total Points</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{currentUserStats.level}</div>
                <div className="text-sm text-muted-foreground">Current Level</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">+{currentUserStats.weeklyGain}</div>
                <div className="text-sm text-muted-foreground">This Week</div>
              </div>
              <div className="text-center">
                <div className="text-2xl">{currentUserStats.badges.join(" ")}</div>
                <div className="text-sm text-muted-foreground">Badges Earned</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <div className="mb-6">
          <div className="flex space-x-1 bg-muted p-1 rounded-lg w-fit">
            <button
              onClick={() => setActiveTab("leaderboard")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === "leaderboard"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Trophy className="h-4 w-4 mr-2 inline" />
              Leaderboard
            </button>
            <button
              onClick={() => setActiveTab("achievements")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === "achievements"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Award className="h-4 w-4 mr-2 inline" />
              Achievements
            </button>
          </div>
        </div>

        {/* Leaderboard Tab */}
        {activeTab === "leaderboard" && (
          <div className="space-y-4">
            {/* Top 3 Podium */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {mockLeaderboard.slice(0, 3).map((user, index) => (
                <Card key={user.id} className={`${index === 0 ? 'border-yellow-500/50 bg-yellow-50/50' : index === 1 ? 'border-gray-400/50 bg-gray-50/50' : 'border-amber-600/50 bg-amber-50/50'}`}>
                  <CardHeader className="text-center pb-2">
                    <div className="mx-auto mb-2">
                      {getRankIcon(user.rank)}
                    </div>
                    <Avatar className="h-16 w-16 mx-auto mb-2">
                      <AvatarFallback className="bg-primary/10 text-primary font-semibold text-xl">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <CardTitle className="text-lg">{user.name}</CardTitle>
                    <CardDescription>
                      {user.year} • {user.university}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-center space-y-2">
                    <div className="text-2xl font-bold text-primary">{user.points}</div>
                    <div className="text-sm text-muted-foreground">points</div>
                    <div className="flex justify-center space-x-1">
                      {user.badges.slice(0, 4).map((badge, i) => (
                        <span key={i} className="text-lg">{badge}</span>
                      ))}
                    </div>
                    <div className="text-xs text-green-600">
                      +{user.weeklyGain} this week
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Rest of Leaderboard */}
            <Card>
              <CardHeader>
                <CardTitle>Full Rankings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockLeaderboard.slice(3).map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className="w-8 text-center">
                          {getRankIcon(user.rank)}
                        </div>
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                            {user.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-semibold">{user.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {user.year} • {user.university}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-6">
                        <div className="text-center">
                          <div className="font-bold">{user.points}</div>
                          <div className="text-xs text-muted-foreground">points</div>
                        </div>
                        <div className="text-center">
                          <div className="font-bold">Lv.{user.level}</div>
                          <div className="text-xs text-muted-foreground">level</div>
                        </div>
                        <div className="flex space-x-1">
                          {user.badges.slice(0, 3).map((badge, i) => (
                            <span key={i} className="text-sm">{badge}</span>
                          ))}
                        </div>
                        <div className="text-sm text-green-600">
                          +{user.weeklyGain}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Achievements Tab */}
        {activeTab === "achievements" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableAchievements.map((achievement) => (
              <Card key={achievement.id} className={`${achievement.unlocked ? 'border-green-500/50 bg-green-50/50' : 'border-muted-foreground/20'}`}>
                <CardHeader className="text-center">
                  <div className="text-4xl mb-2">{achievement.icon}</div>
                  <CardTitle className={`${achievement.unlocked ? 'text-green-700' : 'text-muted-foreground'}`}>
                    {achievement.name}
                  </CardTitle>
                  <CardDescription>
                    {achievement.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span className="font-bold">{achievement.points} points</span>
                  </div>
                  {achievement.unlocked ? (
                    <Badge variant="default" className="bg-green-600">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Unlocked
                    </Badge>
                  ) : (
                    <Badge variant="outline">
                      <Target className="h-3 w-3 mr-1" />
                      Locked
                    </Badge>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Weekly Challenge */}
        <Card className="mt-8 border-purple-500/50 bg-purple-50/50">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Zap className="h-5 w-5 text-purple-600" />
              <span>Weekly Challenge</span>
            </CardTitle>
            <CardDescription>
              Complete this week's challenge to earn bonus points!
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold mb-1">Connect with 3 new mentors</div>
                <div className="text-sm text-muted-foreground">
                  Progress: 1/3 mentors connected
                </div>
                <div className="w-full bg-muted rounded-full h-2 mt-2">
                  <div className="bg-purple-600 h-2 rounded-full" style={{ width: '33%' }}></div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-purple-600">+500</div>
                <div className="text-sm text-muted-foreground">bonus points</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
