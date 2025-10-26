"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Navbar } from "@/components/layout/navbar"
import { Trophy, Medal, Crown, Star, Users, Briefcase, Award } from "lucide-react"

// Mock alumni user
const mockAlumniUser = {
  id: "1",
  email: "alumni@demo.com",
  name: "Rajesh Kumar",
  role: "ALUMNI" as const,
  isVerified: true
}

// Mock alumni leaderboard data
const mockAlumniLeaderboard = [
  {
    id: "1",
    rank: 1,
    name: "Rajesh Kumar",
    company: "Google",
    position: "Senior Software Engineer",
    points: 4250,
    level: 8,
    mentees: 15,
    referrals: 12,
    rating: 4.9
  },
  {
    id: "2",
    rank: 2,
    name: "Priya Singh",
    company: "Microsoft",
    position: "Product Manager",
    points: 3980,
    level: 7,
    mentees: 12,
    referrals: 10,
    rating: 4.8
  },
  {
    id: "3",
    rank: 3,
    name: "Amit Sharma",
    company: "Amazon",
    position: "ML Engineer",
    points: 3750,
    level: 7,
    mentees: 10,
    referrals: 8,
    rating: 4.7
  },
  {
    id: "4",
    rank: 4,
    name: "Sneha Gupta",
    company: "Flipkart",
    position: "Senior Frontend Developer",
    points: 3500,
    level: 6,
    mentees: 8,
    referrals: 6,
    rating: 4.6
  }
]

export default function AlumniLeaderboardPage() {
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

  return (
    <div className="min-h-screen bg-background">
      <Navbar user={mockAlumniUser} />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Alumni Leaderboard</h1>
          <p className="text-muted-foreground">
            Top performing alumni based on mentorship impact and contributions
          </p>
        </div>

        {/* Current User Stats */}
        <Card className="mb-8 border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Trophy className="h-5 w-5 text-primary" />
              <span>Your Impact Stats</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">#1</div>
                <div className="text-sm text-muted-foreground">Current Rank</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">4,250</div>
                <div className="text-sm text-muted-foreground">Total Points</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">15</div>
                <div className="text-sm text-muted-foreground">Mentees Helped</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">12</div>
                <div className="text-sm text-muted-foreground">Referrals Given</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">4.9</div>
                <div className="text-sm text-muted-foreground">Avg Rating</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Top 3 Podium */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {mockAlumniLeaderboard.slice(0, 3).map((alumni, index) => (
            <Card key={alumni.id} className={`${index === 0 ? 'border-yellow-500/50 bg-yellow-50/50' : index === 1 ? 'border-gray-400/50 bg-gray-50/50' : 'border-amber-600/50 bg-amber-50/50'}`}>
              <CardHeader className="text-center pb-2">
                <div className="mx-auto mb-2">
                  {getRankIcon(alumni.rank)}
                </div>
                <Avatar className="h-16 w-16 mx-auto mb-2">
                  <AvatarFallback className="bg-primary/10 text-primary font-semibold text-xl">
                    {alumni.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <CardTitle className="text-lg">{alumni.name}</CardTitle>
                <CardDescription>
                  {alumni.position} at {alumni.company}
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center space-y-2">
                <div className="text-2xl font-bold text-primary">{alumni.points}</div>
                <div className="text-sm text-muted-foreground">points</div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <div className="font-bold">{alumni.mentees}</div>
                    <div className="text-muted-foreground">Mentees</div>
                  </div>
                  <div>
                    <div className="font-bold">{alumni.referrals}</div>
                    <div className="text-muted-foreground">Referrals</div>
                  </div>
                </div>
                <div className="flex items-center justify-center space-x-1">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{alumni.rating}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Full Rankings */}
        <Card>
          <CardHeader>
            <CardTitle>Full Alumni Rankings</CardTitle>
            <CardDescription>Based on mentorship impact, referrals, and community contributions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockAlumniLeaderboard.map((alumni) => (
                <div key={alumni.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className="w-8 text-center">
                      {getRankIcon(alumni.rank)}
                    </div>
                    <Avatar className="h-12 w-12">
                      <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                        {alumni.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold">{alumni.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {alumni.position} at {alumni.company}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-6">
                    <div className="text-center">
                      <div className="font-bold">{alumni.points}</div>
                      <div className="text-xs text-muted-foreground">points</div>
                    </div>
                    <div className="text-center">
                      <div className="font-bold">Lv.{alumni.level}</div>
                      <div className="text-xs text-muted-foreground">level</div>
                    </div>
                    <div className="text-center">
                      <div className="font-bold">{alumni.mentees}</div>
                      <div className="text-xs text-muted-foreground">mentees</div>
                    </div>
                    <div className="text-center">
                      <div className="font-bold">{alumni.referrals}</div>
                      <div className="text-xs text-muted-foreground">referrals</div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{alumni.rating}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Impact Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-primary" />
                <span>Top Mentors</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {mockAlumniLeaderboard.slice(0, 3).map((alumni, index) => (
                  <div key={alumni.id} className="flex items-center justify-between">
                    <span className="text-sm">{alumni.name}</span>
                    <Badge variant="secondary">{alumni.mentees} mentees</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Briefcase className="h-5 w-5 text-primary" />
                <span>Top Referrers</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {mockAlumniLeaderboard.slice(0, 3).map((alumni, index) => (
                  <div key={alumni.id} className="flex items-center justify-between">
                    <span className="text-sm">{alumni.name}</span>
                    <Badge variant="secondary">{alumni.referrals} referrals</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Award className="h-5 w-5 text-primary" />
                <span>Highest Rated</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {mockAlumniLeaderboard.slice(0, 3).map((alumni, index) => (
                  <div key={alumni.id} className="flex items-center justify-between">
                    <span className="text-sm">{alumni.name}</span>
                    <div className="flex items-center space-x-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">{alumni.rating}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
