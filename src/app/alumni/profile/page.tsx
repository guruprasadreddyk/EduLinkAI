"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Navbar } from "@/components/layout/navbar"
import { User, Mail, MapPin, Briefcase, Award, Users, Calendar } from "lucide-react"

// Mock alumni user
const mockAlumniUser = {
  id: "1",
  email: "alumni@demo.com",
  name: "Rajesh Kumar",
  role: "ALUMNI" as const,
  isVerified: true
}

export default function AlumniProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [profileData, setProfileData] = useState({
    name: "Rajesh Kumar",
    email: "alumni@demo.com",
    company: "Google",
    position: "Senior Software Engineer",
    location: "Bangalore, India",
    university: "IIT Delhi",
    graduationYear: "2018",
    degree: "Computer Science",
    bio: "Experienced software engineer passionate about mentoring the next generation of developers.",
    skills: ["React", "Node.js", "System Design", "Leadership"],
    interests: ["Web Development", "Mentoring", "Open Source"],
    isAvailableForMentorship: true,
    mentorshipCapacity: 5
  })

  const handleSave = () => {
    setIsEditing(false)
    console.log("Profile updated:", profileData)
  }

  const handleInputChange = (field: string, value: string | boolean | number) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar user={mockAlumniUser} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">My Profile</h1>
          <p className="text-muted-foreground">Manage your profile information and mentorship settings</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <Card className="lg:col-span-1">
            <CardHeader className="text-center">
              <Avatar className="h-24 w-24 mx-auto mb-4">
                <AvatarFallback className="bg-primary/10 text-primary font-semibold text-2xl">
                  {profileData.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <CardTitle>{profileData.name}</CardTitle>
              <div className="text-sm text-muted-foreground space-y-1">
                <div className="flex items-center justify-center space-x-1">
                  <Briefcase className="h-4 w-4" />
                  <span>{profileData.position}</span>
                </div>
                <div className="flex items-center justify-center space-x-1">
                  <Mail className="h-4 w-4" />
                  <span>{profileData.email}</span>
                </div>
                <div className="flex items-center justify-center space-x-1">
                  <MapPin className="h-4 w-4" />
                  <span>{profileData.location}</span>
                </div>
              </div>
              <div className="mt-4">
                <Badge variant={profileData.isAvailableForMentorship ? "default" : "secondary"}>
                  {profileData.isAvailableForMentorship ? "Available for Mentorship" : "Not Available"}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="text-center">
              <Button 
                onClick={() => setIsEditing(!isEditing)}
                variant={isEditing ? "outline" : "default"}
                className="w-full"
              >
                {isEditing ? "Cancel" : "Edit Profile"}
              </Button>
            </CardContent>
          </Card>

          {/* Profile Details */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Basic Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  {isEditing ? (
                    <Input
                      id="name"
                      value={profileData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                    />
                  ) : (
                    <div className="mt-1 text-sm">{profileData.name}</div>
                  )}
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <div className="mt-1 text-sm text-muted-foreground">{profileData.email}</div>
                </div>
                <div>
                  <Label htmlFor="company">Company</Label>
                  {isEditing ? (
                    <Input
                      id="company"
                      value={profileData.company}
                      onChange={(e) => handleInputChange("company", e.target.value)}
                    />
                  ) : (
                    <div className="mt-1 text-sm">{profileData.company}</div>
                  )}
                </div>
                <div>
                  <Label htmlFor="position">Position</Label>
                  {isEditing ? (
                    <Input
                      id="position"
                      value={profileData.position}
                      onChange={(e) => handleInputChange("position", e.target.value)}
                    />
                  ) : (
                    <div className="mt-1 text-sm">{profileData.position}</div>
                  )}
                </div>
              </div>

              {/* Education */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="university">University</Label>
                  {isEditing ? (
                    <Input
                      id="university"
                      value={profileData.university}
                      onChange={(e) => handleInputChange("university", e.target.value)}
                    />
                  ) : (
                    <div className="mt-1 text-sm">{profileData.university}</div>
                  )}
                </div>
                <div>
                  <Label htmlFor="graduationYear">Graduation Year</Label>
                  {isEditing ? (
                    <Input
                      id="graduationYear"
                      value={profileData.graduationYear}
                      onChange={(e) => handleInputChange("graduationYear", e.target.value)}
                    />
                  ) : (
                    <div className="mt-1 text-sm">{profileData.graduationYear}</div>
                  )}
                </div>
              </div>

              {/* Bio */}
              <div>
                <Label htmlFor="bio">Bio</Label>
                {isEditing ? (
                  <textarea
                    id="bio"
                    className="w-full mt-1 p-2 border rounded-md"
                    rows={3}
                    value={profileData.bio}
                    onChange={(e) => handleInputChange("bio", e.target.value)}
                  />
                ) : (
                  <div className="mt-1 text-sm">{profileData.bio}</div>
                )}
              </div>

              {/* Mentorship Settings */}
              <div className="border-t pt-4">
                <h3 className="font-semibold mb-4">Mentorship Settings</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="available"
                      checked={profileData.isAvailableForMentorship}
                      onChange={(e) => handleInputChange("isAvailableForMentorship", e.target.checked)}
                      disabled={!isEditing}
                    />
                    <Label htmlFor="available">Available for mentorship</Label>
                  </div>
                  <div>
                    <Label htmlFor="capacity">Mentorship Capacity</Label>
                    {isEditing ? (
                      <Input
                        id="capacity"
                        type="number"
                        value={profileData.mentorshipCapacity}
                        onChange={(e) => handleInputChange("mentorshipCapacity", parseInt(e.target.value))}
                        className="w-20"
                      />
                    ) : (
                      <div className="mt-1 text-sm">{profileData.mentorshipCapacity} mentees</div>
                    )}
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div>
                <Label>Skills</Label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {profileData.skills.map((skill, index) => (
                    <Badge key={index} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              {isEditing && (
                <div className="flex space-x-2 pt-4">
                  <Button onClick={handleSave}>Save Changes</Button>
                  <Button variant="outline" onClick={() => setIsEditing(false)}>
                    Cancel
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Impact Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
          <Card>
            <CardContent className="p-6 text-center">
              <Users className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold">12</div>
              <div className="text-sm text-muted-foreground">Total Mentees</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Calendar className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold">45</div>
              <div className="text-sm text-muted-foreground">Sessions Completed</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Briefcase className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold">8</div>
              <div className="text-sm text-muted-foreground">Referrals Given</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Award className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold">4.8</div>
              <div className="text-sm text-muted-foreground">Average Rating</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
