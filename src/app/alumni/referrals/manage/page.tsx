"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Navbar } from "@/components/layout/navbar"
import { 
  Plus, 
  Briefcase, 
  MapPin, 
  Clock, 
  Users, 
  CheckCircle,
  X,
  MessageSquare,
  Calendar,
  Eye,
  Edit,
  Trash2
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

// Mock referral data
const mockReferrals = [
  {
    id: "1",
    title: "Software Engineer Intern",
    company: "Google",
    location: "Bangalore, India",
    jobType: "INTERNSHIP" as const,
    description: "Looking for talented interns to join our engineering team. Experience with React, Node.js preferred.",
    skills: ["React", "Node.js", "JavaScript", "System Design"],
    experience: "0-1 years",
    isActive: true,
    postedDate: "2024-10-20",
    expiresAt: "2024-11-20",
    applicants: 12,
    approved: 3,
    pending: 5
  },
  {
    id: "2",
    title: "Product Manager Intern",
    company: "Microsoft",
    location: "Hyderabad, India",
    jobType: "INTERNSHIP" as const,
    description: "Join our product team to work on cutting-edge consumer products. Strong analytical skills required.",
    skills: ["Product Strategy", "Data Analysis", "SQL", "User Research"],
    experience: "0-2 years",
    isActive: true,
    postedDate: "2024-10-18",
    expiresAt: "2024-11-18",
    applicants: 8,
    approved: 2,
    pending: 3
  },
  {
    id: "3",
    title: "Data Scientist",
    company: "Amazon",
    location: "Mumbai, India",
    jobType: "FULL_TIME" as const,
    description: "Work on machine learning models for recommendation systems. PhD or Masters preferred.",
    skills: ["Python", "Machine Learning", "SQL", "AWS"],
    experience: "2-4 years",
    isActive: false,
    postedDate: "2024-09-15",
    expiresAt: "2024-10-15",
    applicants: 15,
    approved: 4,
    pending: 0
  }
]

const mockRequests = [
  {
    id: "1",
    referralId: "1",
    student: {
      name: "Priya Sharma",
      university: "IIT Delhi",
      year: "Final Year",
      image: "/avatars/priya.jpg"
    },
    message: "I have strong experience in React and Node.js, and I'm very passionate about working at Google.",
    requestDate: "2024-10-25",
    status: "pending" as const
  },
  {
    id: "2",
    referralId: "1",
    student: {
      name: "Arjun Singh",
      university: "NIT Trichy",
      year: "3rd Year",
      image: "/avatars/arjun.jpg"
    },
    message: "I've been working on several React projects and would love the opportunity to intern at Google.",
    requestDate: "2024-10-24",
    status: "pending" as const
  },
  {
    id: "3",
    referralId: "2",
    student: {
      name: "Sneha Gupta",
      university: "IIM Bangalore",
      year: "2nd Year MBA",
      image: "/avatars/sneha.jpg"
    },
    message: "I have experience in product analytics and user research. Very interested in Microsoft's PM role.",
    requestDate: "2024-10-23",
    status: "approved" as const
  }
]

export default function ManageReferralsPage() {
  const [activeTab, setActiveTab] = useState<"posted" | "requests">("posted")
  const [showNewReferralForm, setShowNewReferralForm] = useState(false)

  const handleApproveRequest = (requestId: string) => {
    console.log("Approving request:", requestId)
    // In a real app, this would update the database
  }

  const handleRejectRequest = (requestId: string) => {
    console.log("Rejecting request:", requestId)
    // In a real app, this would update the database
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar user={mockAlumniUser} />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Manage Referrals</h1>
              <p className="text-muted-foreground mt-1">
                Post job opportunities and manage referral requests
              </p>
            </div>
            <Button onClick={() => setShowNewReferralForm(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Post New Job
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Jobs</CardTitle>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {mockReferrals.filter(r => r.isActive).length}
              </div>
              <p className="text-xs text-muted-foreground">
                {mockReferrals.length} total posted
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Applicants</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {mockReferrals.reduce((acc, r) => acc + r.applicants, 0)}
              </div>
              <p className="text-xs text-muted-foreground">
                Across all jobs
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {mockRequests.filter(r => r.status === "pending").length}
              </div>
              <p className="text-xs text-muted-foreground">
                Need your review
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Approved Referrals</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {mockReferrals.reduce((acc, r) => acc + r.approved, 0)}
              </div>
              <p className="text-xs text-muted-foreground">
                This month
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="flex space-x-1 bg-muted p-1 rounded-lg w-fit">
            <button
              onClick={() => setActiveTab("posted")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === "posted"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Posted Jobs ({mockReferrals.length})
            </button>
            <button
              onClick={() => setActiveTab("requests")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === "requests"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Requests ({mockRequests.filter(r => r.status === "pending").length})
            </button>
          </div>
        </div>

        {/* Posted Jobs Tab */}
        {activeTab === "posted" && (
          <div className="space-y-6">
            {mockReferrals.map((referral) => (
              <Card key={referral.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center space-x-2">
                        <span>{referral.title}</span>
                        <Badge variant={referral.isActive ? "default" : "secondary"}>
                          {referral.isActive ? "Active" : "Expired"}
                        </Badge>
                      </CardTitle>
                      <CardDescription className="flex items-center space-x-4 mt-2">
                        <span className="flex items-center space-x-1">
                          <Briefcase className="h-4 w-4" />
                          <span>{referral.company}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <MapPin className="h-4 w-4" />
                          <span>{referral.location}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>Expires {referral.expiresAt}</span>
                        </span>
                      </CardDescription>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        View
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </Button>
                      <Button variant="outline" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    {referral.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {referral.skills.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>

                  <div className="grid grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-lg font-semibold">{referral.applicants}</div>
                      <div className="text-xs text-muted-foreground">Total Applicants</div>
                    </div>
                    <div>
                      <div className="text-lg font-semibold text-green-600">{referral.approved}</div>
                      <div className="text-xs text-muted-foreground">Approved</div>
                    </div>
                    <div>
                      <div className="text-lg font-semibold text-yellow-600">{referral.pending}</div>
                      <div className="text-xs text-muted-foreground">Pending</div>
                    </div>
                    <div>
                      <div className="text-lg font-semibold text-red-600">
                        {referral.applicants - referral.approved - referral.pending}
                      </div>
                      <div className="text-xs text-muted-foreground">Rejected</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Requests Tab */}
        {activeTab === "requests" && (
          <div className="space-y-6">
            {mockRequests.map((request) => {
              const referral = mockReferrals.find(r => r.id === request.referralId)
              return (
                <Card key={request.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-4">
                        <Avatar className="h-12 w-12">
                          <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                            {request.student.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <CardTitle>{request.student.name}</CardTitle>
                          <CardDescription>
                            {request.student.year} • {request.student.university}
                          </CardDescription>
                          <div className="text-sm text-muted-foreground mt-1">
                            Applied for: <strong>{referral?.title}</strong> at <strong>{referral?.company}</strong>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={request.status === "approved" ? "default" : "secondary"}>
                          {request.status}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          {request.requestDate}
                        </span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <div className="text-sm font-medium mb-2">Student's Message:</div>
                      <p className="text-sm text-muted-foreground">
                        {request.message}
                      </p>
                    </div>
                    
                    {request.status === "pending" && (
                      <div className="flex space-x-2">
                        <Button 
                          onClick={() => handleApproveRequest(request.id)}
                          className="flex-1"
                        >
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Approve Referral
                        </Button>
                        <Button 
                          variant="outline" 
                          onClick={() => handleRejectRequest(request.id)}
                          className="flex-1"
                        >
                          <X className="h-4 w-4 mr-2" />
                          Decline
                        </Button>
                        <Button variant="outline" size="icon">
                          <MessageSquare className="h-4 w-4" />
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
