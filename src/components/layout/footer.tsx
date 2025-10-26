import Link from "next/link"
import { GraduationCap, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <GraduationCap className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">EduLinkAI</span>
            </div>
            <p className="text-sm text-muted-foreground">
              AI-powered platform connecting students and alumni for mentorship, 
              referrals, and career growth.
            </p>
            <div className="flex space-x-4">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>contact@edulinkai.com</span>
              </div>
            </div>
          </div>

          {/* For Students */}
          <div className="space-y-4">
            <h3 className="font-semibold">For Students</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/mentors" className="text-muted-foreground hover:text-foreground">
                  Find Mentors
                </Link>
              </li>
              <li>
                <Link href="/referrals" className="text-muted-foreground hover:text-foreground">
                  Job Referrals
                </Link>
              </li>
              <li>
                <Link href="/leaderboard" className="text-muted-foreground hover:text-foreground">
                  Leaderboard
                </Link>
              </li>
              <li>
                <Link href="/chat" className="text-muted-foreground hover:text-foreground">
                  Connect & Chat
                </Link>
              </li>
            </ul>
          </div>

          {/* For Alumni */}
          <div className="space-y-4">
            <h3 className="font-semibold">For Alumni</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/alumni/dashboard" className="text-muted-foreground hover:text-foreground">
                  Alumni Dashboard
                </Link>
              </li>
              <li>
                <Link href="/referrals/manage" className="text-muted-foreground hover:text-foreground">
                  Post Referrals
                </Link>
              </li>
              <li>
                <Link href="/mentorship" className="text-muted-foreground hover:text-foreground">
                  Become a Mentor
                </Link>
              </li>
              <li>
                <Link href="/impact" className="text-muted-foreground hover:text-foreground">
                  Track Impact
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h3 className="font-semibold">Company</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-foreground">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-muted-foreground hover:text-foreground">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-muted-foreground hover:text-foreground">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-foreground">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">
            © 2024 EduLinkAI. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground">
              Privacy
            </Link>
            <Link href="/terms" className="text-sm text-muted-foreground hover:text-foreground">
              Terms
            </Link>
            <Link href="/cookies" className="text-sm text-muted-foreground hover:text-foreground">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
