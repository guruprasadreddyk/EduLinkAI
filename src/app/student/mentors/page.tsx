"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Navbar } from "@/components/layout/navbar"
import { 
  Search, 
  Filter, 
  Star, 
  MapPin, 
  Briefcase, 
  Users, 
  Brain,
  Heart,
  MessageSquare,
  Calendar,
  TrendingUp
} from "lucide-react"
import { mockUser } from "@/lib/auth/config"

// Mock mentor data
const mockMentors = [
  {
    id: "1",
    name: "Rajesh Kumar",
    company: "Google",
    position: "Senior Software Engineer",
    location: "Bangalore, India",
    skills: ["React", "Node.js", "System Design", "Leadership"],
    interests: ["Web Development", "Mentoring", "Open Source"],
    matchScore: 95,
    image: "/avatars/rajesh.jpg",
    bio: "Passionate about building scalable web applications and mentoring the next generation of developers.",
    experience: "8+ years",
    mentees: 24,
    rating: 4.9,
    responseTime: "< 2 hours",
    isAvailable: true
  },
  {
    id: "2",
    name: "Priya Singh",
    company: "Microsoft",
    position: "Product Manager",
    location: "Hyderabad, India",
    skills: ["Product Strategy", "Data Analysis", "Leadership", "Agile"],
    interests: ["Product Management", "Analytics", "User Experience"],
    matchScore: 88,
    image: "/avatars/priya.jpg",
    bio: "Helping students transition into product management roles through structured mentorship.",
    experience: "6+ years",
    mentees: 18,
    rating: 4.8,
    responseTime: "< 4 hours",
    isAvailable: true
  },
  {
    id: "3",
    name: "Amit Sharma",
    company: "Amazon",
    position: "ML Engineer",
    location: "Mumbai, India",
    skills: ["Machine Learning", "Python", "AWS", "Deep Learning"],
    interests: ["AI/ML", "Research", "Cloud Computing"],
    matchScore: 82,
    image: "/avatars/amit.jpg",
    bio: "Specializing in machine learning applications and helping students break into AI/ML roles.",
    experience: "5+ years",
    mentees: 15,
    rating: 4.7,
    responseTime: "< 6 hours",
    isAvailable: false
  },
  {
    id: "4",
    name: "Sneha Gupta",
    company: "Flipkart",
    position: "Senior Frontend Developer",
    location: "Bangalore, India",
    skills: ["React", "TypeScript", "UI/UX", "Performance"],
    interests: ["Frontend Development", "Design Systems", "Accessibility"],
    matchScore: 79,
    image: "/avatars/sneha.jpg",
    bio: "Frontend enthusiast with a passion for creating beautiful and accessible user interfaces.",
    experience: "4+ years",
    mentees: 12,
    rating: 4.6,
    responseTime: "< 3 hours",
    isAvailable: true
  }
]

export default function MentorsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedSkill, setSelectedSkill] = useState("")
  const [filteredMentors, setFilteredMentors] = useState(mockMentors)

  const allSkills = Array.from(new Set(mockMentors.flatMap(mentor => mentor.skills)))

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    filterMentors(query, selectedSkill)
  }

  const handleSkillFilter = (skill: string) => {
    setSelectedSkill(skill)
    filterMentors(searchQuery, skill)
  }

  const filterMentors = (query: string, skill: string) => {
    let filtered = mockMentors

    if (query) {
      filtered = filtered.filter(mentor => 
        mentor.name.toLowerCase().includes(query.toLowerCase()) ||
        mentor.company.toLowerCase().includes(query.toLowerCase()) ||
        mentor.position.toLowerCase().includes(query.toLowerCase()) ||
        mentor.skills.some(s => s.toLowerCase().includes(query.toLowerCase()))
      )
    }

    if (skill) {
      filtered = filtered.filter(mentor => mentor.skills.includes(skill))
    }

    setFilteredMentors(filtered)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar user={mockUser} />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Find Your Perfect Mentor</h1>
          <p className="text-muted-foreground">
            Connect with experienced professionals who can guide your career journey
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, company, or skills..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
              />
            </div>
            <Button variant="outline" className="md:w-auto">
              <Filter className="h-4 w-4 mr-2" />
              More Filters
            </Button>
          </div>

          {/* Skill Filter Pills */}
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedSkill === "" ? "default" : "outline"}
              size="sm"
              onClick={() => handleSkillFilter("")}
            >
              All Skills
            </Button>
            {allSkills.slice(0, 8).map((skill) => (
              <Button
                key={skill}
                variant={selectedSkill === skill ? "default" : "outline"}
                size="sm"
                onClick={() => handleSkillFilter(skill)}
              >
                {skill}
              </Button>
            ))}
          </div>
        </div>

        {/* AI Matching Insights */}
        <Card className="mb-8 border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Brain className="h-5 w-5 text-primary" />
              <span>AI Matching Insights</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{filteredMentors.length}</div>
                <div className="text-sm text-muted-foreground">Available Mentors</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">
                  {Math.round(filteredMentors.reduce((acc, m) => acc + m.matchScore, 0) / filteredMentors.length)}%
                </div>
                <div className="text-sm text-muted-foreground">Avg Match Score</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">
                  {filteredMentors.filter(m => m.isAvailable).length}
                </div>
                <div className="text-sm text-muted-foreground">Available Now</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Mentor Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredMentors.map((mentor) => (
            <Card key={mentor.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-4">
                    <Avatar className="h-16 w-16">
                      <AvatarFallback className="bg-primary/10 text-primary font-semibold text-lg">
                        {mentor.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg">{mentor.name}</CardTitle>
                      <CardDescription className="flex items-center space-x-2">
                        <Briefcase className="h-4 w-4" />
                        <span>{mentor.position} at {mentor.company}</span>
                      </CardDescription>
                      <div className="flex items-center space-x-2 mt-1">
                        <MapPin className="h-3 w-3 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">{mentor.location}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-1 mb-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{mentor.matchScore}% match</span>
                    </div>
                    <Badge variant={mentor.isAvailable ? "default" : "secondary"}>
                      {mentor.isAvailable ? "Available" : "Busy"}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{mentor.bio}</p>
                
                {/* Skills */}
                <div>
                  <div className="text-sm font-medium mb-2">Skills</div>
                  <div className="flex flex-wrap gap-1">
                    {mentor.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-4 gap-4 text-center">
                  <div>
                    <div className="text-sm font-medium">{mentor.experience}</div>
                    <div className="text-xs text-muted-foreground">Experience</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium">{mentor.mentees}</div>
                    <div className="text-xs text-muted-foreground">Mentees</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium">{mentor.rating}</div>
                    <div className="text-xs text-muted-foreground">Rating</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium">{mentor.responseTime}</div>
                    <div className="text-xs text-muted-foreground">Response</div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-2 pt-2">
                  <Button className="flex-1" disabled={!mentor.isAvailable}>
                    <Heart className="h-4 w-4 mr-2" />
                    Request Mentorship
                  </Button>
                  <Button variant="outline" size="icon">
                    <MessageSquare className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Calendar className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        {filteredMentors.length > 0 && (
          <div className="text-center mt-8">
            <Button variant="outline">
              Load More Mentors
            </Button>
          </div>
        )}

        {/* No Results */}
        {filteredMentors.length === 0 && (
          <div className="text-center py-12">
            <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No mentors found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search criteria or filters
            </p>
            <Button onClick={() => {
              setSearchQuery("")
              setSelectedSkill("")
              setFilteredMentors(mockMentors)
            }}>
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
