"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Navbar } from "@/components/layout/navbar"
import { Briefcase, MapPin, Clock, ExternalLink } from "lucide-react"
import { mockUser } from "@/lib/auth/config"

const mockReferrals = [
  {
    id: "1",
    title: "Software Engineer Intern",
    company: "Google",
    location: "Bangalore, India",
    postedBy: "Rajesh Kumar",
    postedDate: "2024-10-20",
    status: "pending",
    description: "Looking for talented interns to join our engineering team."
  },
  {
    id: "2",
    title: "Product Manager Intern",
    company: "Microsoft",
    location: "Hyderabad, India", 
    postedBy: "Priya Singh",
    postedDate: "2024-10-18",
    status: "approved",
    description: "Join our product team to work on cutting-edge consumer products."
  },
  {
    id: "3",
    title: "Data Scientist",
    company: "Amazon",
    location: "Mumbai, India",
    postedBy: "Amit Sharma", 
    postedDate: "2024-10-15",
    status: "rejected",
    description: "Work on machine learning models for recommendation systems."
  }
]

export default function StudentReferralsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar user={mockUser} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Job Referrals</h1>
          <p className="text-muted-foreground">Track your referral requests and applications</p>
        </div>

        <div className="space-y-6">
          {mockReferrals.map((referral) => (
            <Card key={referral.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center space-x-2">
                      <span>{referral.title}</span>
                      <Badge variant={
                        referral.status === "approved" ? "default" : 
                        referral.status === "pending" ? "secondary" : "destructive"
                      }>
                        {referral.status}
                      </Badge>
                    </CardTitle>
                    <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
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
                        <span>Posted {referral.postedDate}</span>
                      </span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View Details
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">{referral.description}</p>
                <div className="text-sm">
                  <strong>Referred by:</strong> {referral.postedBy}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
