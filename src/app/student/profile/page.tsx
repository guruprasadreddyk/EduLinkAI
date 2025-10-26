"use client"

import { useState } from "react"
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  Button, 
  Input, 
  Label, 
  Badge, 
  Avatar, 
  AvatarFallback 
} from "@/components/ui"
import { Navbar } from "@/components/layout"
import { User, Mail, MapPin, Calendar, BookOpen, Award } from "lucide-react"
import { mockUser } from "@/lib"

export default function StudentProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [profileData, setProfileData] = useState({
    name: "Demo Student",
    email: "student@demo.com",
    university: "IIT Delhi",
    year: "Final Year",
    degree: "Computer Science",
    location: "Delhi, India",
    bio: "Passionate computer science student interested in software development and AI.",
    skills: ["React", "Node.js", "Python", "JavaScript"],
    interests: ["Web Development", "Machine Learning", "Open Source"]
  })

  const handleSave = () => {
    setIsEditing(false)
    console.log("Profile updated:", profileData)
  }

  const handleInputChange = (field: string, value: string) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <div className="min-h-screen gradient-mesh">
      <Navbar user={mockUser} />
      
      <div className="container mx-auto px-6 py-12">
        <div className="mb-12 animate-fade-in">
          <h1 className="text-5xl font-black mb-4 gradient-text">Profile Settings</h1>
          <p className="text-xl text-muted-foreground font-light">Manage your profile information and preferences</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Profile Overview */}
          <div className="lg:col-span-1 animate-slide-up">
            <div className="glass-strong p-8 rounded-3xl shadow-large text-center">
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <Avatar className="h-32 w-32 ring-4 ring-primary/20 ring-offset-4">
                    <AvatarFallback className="text-4xl gradient-primary text-white font-bold">
                      {profileData.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-2 -right-2 h-8 w-8 bg-green-500 rounded-full flex items-center justify-center shadow-glow">
                    <span className="text-white text-sm font-bold">✓</span>
                  </div>
                </div>
              </div>
              <h2 className="text-2xl font-bold mb-2 gradient-text">{profileData.name}</h2>
              <p className="text-muted-foreground mb-4">{profileData.email}</p>
              <div className="flex justify-center gap-3 mb-6">
                <Badge variant="secondary" className="px-4 py-2 glass border-0">{profileData.year}</Badge>
                <Badge variant="outline" className="px-4 py-2 glass border-primary/30">{profileData.degree}</Badge>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-2">📍 {profileData.location}</p>
                <p className="text-sm text-muted-foreground">🎓 {profileData.university}</p>
              </div>
            </div>
          </div>

          {/* Profile Details */}
          <div className="lg:col-span-2 animate-slide-up" style={{animationDelay: '0.2s'}}>
            <div className="glass-strong p-8 rounded-3xl shadow-large">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-bold gradient-text">Profile Information</h3>
                <Button 
                  variant={isEditing ? "default" : "outline"}
                  onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                  className="magnetic hover-glow"
                >
                  {isEditing ? "💾 Save Changes" : "✏️ Edit Profile"}
                </Button>
              </div>

              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label htmlFor="name" className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Full Name</Label>
                    <Input
                      id="name"
                      value={profileData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      disabled={!isEditing}
                      className="glass border-primary/20 focus:border-primary/40 h-12 text-base"
                    />
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="email" className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Email</Label>
                    <div className="mt-1 text-sm text-muted-foreground">{profileData.email}</div>
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="university" className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">University</Label>
                    <Input
                      id="university"
                      value={profileData.university}
                      onChange={(e) => handleInputChange("university", e.target.value)}
                      disabled={!isEditing}
                      className="glass border-primary/20 focus:border-primary/40 h-12 text-base"
                    />
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="degree" className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Degree</Label>
                    <Input
                      id="degree"
                      value={profileData.degree}
                      onChange={(e) => handleInputChange("degree", e.target.value)}
                      disabled={!isEditing}
                      className="glass border-primary/20 focus:border-primary/40 h-12 text-base"
                    />
                  </div>
                </div>

                <div className="space-y-3 md:col-span-2">
                  <Label htmlFor="bio" className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Bio</Label>
                  <textarea
                    id="bio"
                    value={profileData.bio}
                    onChange={(e) => handleInputChange("bio", e.target.value)}
                    disabled={!isEditing}
                    className="w-full min-h-[120px] px-4 py-3 glass border border-primary/20 focus:border-primary/40 rounded-xl text-base resize-none"
                    placeholder="Tell us about yourself..."
                  />
                </div>

                <div>
                  <Label className="text-lg font-bold mb-4 block gradient-text">Skills</Label>
                  <div className="flex flex-wrap gap-3">
                    {profileData.skills.map((skill, index) => (
                      <Badge key={index} variant="secondary" className="px-4 py-2 text-sm glass border-primary/30 hover-glow magnetic">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="text-lg font-bold mb-4 block gradient-text">Interests</Label>
                  <div className="flex flex-wrap gap-3">
                    {profileData.interests.map((interest, index) => (
                      <Badge key={index} variant="outline" className="px-4 py-2 text-sm glass border-primary/30 hover-glow magnetic">
                        {interest}
                        {isEditing && (
                          <button
                            onClick={() => {
                              const newInterests = profileData.interests.filter((_, i) => i !== index)
                              setProfileData(prev => ({ ...prev, interests: newInterests }))
                            }}
                            className="ml-2 text-sm hover:text-red-500 font-bold"
                          >
                            ×
                          </button>
                        )}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <Card>
            <CardContent className="p-6 text-center">
              <Award className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold">1,250</div>
              <div className="text-sm text-muted-foreground">Total Points</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <User className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold">3</div>
              <div className="text-sm text-muted-foreground">Active Mentorships</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Calendar className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold">8</div>
              <div className="text-sm text-muted-foreground">Sessions Completed</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
