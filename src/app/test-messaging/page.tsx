"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function TestMessagingPage() {
  const [seeding, setSeeding] = useState(false)
  const [seedResult, setSeedResult] = useState<string | null>(null)

  const handleSeedDatabase = async () => {
    setSeeding(true)
    setSeedResult(null)

    try {
      const response = await fetch('/api/seed', {
        method: 'POST'
      })
      const data = await response.json()

      if (data.success) {
        setSeedResult('✅ Database seeded successfully! You can now test messaging.')
      } else {
        setSeedResult('❌ Failed to seed database: ' + data.error)
      }
    } catch (error) {
      setSeedResult('❌ Network error: ' + error)
    } finally {
      setSeeding(false)
    }
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="container mx-auto max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">Test Messaging System</h1>
          <p className="text-muted-foreground">
            This page helps you test the messaging functionality between students and alumni.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Setup Card */}
          <Card>
            <CardHeader>
              <CardTitle>1. Setup Test Data</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                First, seed the database with sample users to test messaging.
              </p>
              <Button 
                onClick={handleSeedDatabase} 
                disabled={seeding}
                className="w-full"
              >
                {seeding ? 'Seeding Database...' : 'Seed Database'}
              </Button>
              {seedResult && (
                <div className="p-3 rounded-md bg-muted text-sm">
                  {seedResult}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Test Accounts Card */}
          <Card>
            <CardHeader>
              <CardTitle>2. Test Accounts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <h4 className="font-semibold text-sm">Student Account:</h4>
                <p className="text-sm text-muted-foreground">
                  Name: Demo Student<br/>
                  Email: student@demo.com<br/>
                  University: IIT Delhi
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-sm">Alumni Account:</h4>
                <p className="text-sm text-muted-foreground">
                  Name: Rajesh Kumar<br/>
                  Email: alumni@demo.com<br/>
                  Company: Google
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Student Chat Card */}
          <Card>
            <CardHeader>
              <CardTitle>3. Test Student Chat</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Access the student chat interface to send messages to alumni.
              </p>
              <Link href="/student/chat">
                <Button className="w-full">
                  Open Student Chat
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Alumni Chat Card */}
          <Card>
            <CardHeader>
              <CardTitle>4. Test Alumni Chat</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Access the alumni chat interface to respond to student messages.
              </p>
              <Link href="/alumni/chat">
                <Button className="w-full">
                  Open Alumni Chat
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>How to Test Messaging</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal list-inside space-y-2 text-sm">
              <li>Click "Seed Database" to create sample users</li>
              <li>Open "Student Chat" in one browser tab/window</li>
              <li>Click "New Chat" and search for "Rajesh" or "Google"</li>
              <li>Start a conversation by clicking on the alumni profile</li>
              <li>Open "Alumni Chat" in another tab/window</li>
              <li>You should see the conversation from the student</li>
              <li>Reply from the alumni account</li>
              <li>Switch back to student chat to see the reply</li>
            </ol>
            <div className="mt-4 p-3 bg-blue-50 rounded-md">
              <p className="text-sm text-blue-800">
                <strong>Note:</strong> In a real application, you would have proper authentication. 
                For testing, we're using mock user IDs to simulate different accounts.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
