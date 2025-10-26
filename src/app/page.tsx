import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { 
  GraduationCap, 
  Users, 
  MessageSquare, 
  Briefcase, 
  Trophy, 
  Brain,
  Star,
  ArrowRight,
  CheckCircle,
  Zap,
  Shield,
  Target
} from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Advanced Background */}
        <div className="absolute inset-0 gradient-mesh" />
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-primary/30 to-primary-light/30 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-primary-dark/30 to-primary/30 rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}} />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-primary-light/20 to-primary-dark/20 rounded-full blur-2xl animate-pulse-glow" />
        </div>
        
        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `url("data:image/svg+xml,%3csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3e%3cg fill='none' fill-rule='evenodd'%3e%3cg fill='%23000' fill-opacity='1'%3e%3ccircle cx='7' cy='7' r='1'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e")`
        }} />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-6xl mx-auto">
            <div className="animate-bounce-gentle">
              <Badge variant="secondary" className="mb-8 px-6 py-3 text-sm font-semibold glass border-0 shadow-soft">
                ✨ AI-Powered Networking Platform
              </Badge>
            </div>
            
            <h1 className="text-6xl lg:text-8xl font-black tracking-tight mb-8 leading-[0.9] animate-fade-in">
              <span className="gradient-text">
                Connect.
              </span>
              <br />
              <span className="gradient-text" style={{animationDelay: '0.2s'}}>
                Learn.
              </span>
              <br />
              <span className="gradient-text" style={{animationDelay: '0.4s'}}>
                Grow.
              </span>
            </h1>
            
            <div className="animate-slide-up" style={{animationDelay: '0.6s'}}>
              <p className="text-2xl lg:text-3xl text-muted-foreground mb-12 max-w-4xl mx-auto leading-relaxed font-light">
                Bridge the gap between <span className="text-primary font-semibold">students</span> and <span className="text-primary font-semibold">alumni</span> with AI-powered mentorship matching, job referrals, and meaningful connections.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-8 justify-center items-center mb-20 animate-scale-in" style={{animationDelay: '0.8s'}}>
              <Button size="xl" asChild className="gradient-primary text-white text-xl px-12 py-6 h-auto shadow-large hover-glow magnetic">
                <Link href="/auth/signup?role=student">
                  🎓 Start as Student
                  <ArrowRight className="ml-4 h-6 w-6" />
                </Link>
              </Button>
              <Button size="xl" variant="outline" asChild className="text-xl px-12 py-6 h-auto glass border-2 border-primary/30 hover-glow magnetic">
                <Link href="/auth/signup?role=alumni">
                  👨‍🎓 Join as Alumni
                  <Users className="ml-4 h-6 w-6" />
                </Link>
              </Button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 max-w-4xl mx-auto animate-fade-in" style={{animationDelay: '1s'}}>
              <div className="text-center group">
                <div className="glass p-6 rounded-2xl shadow-medium hover-glow magnetic mb-4">
                  <div className="text-4xl lg:text-5xl font-black gradient-text mb-2">10K+</div>
                  <div className="text-sm font-medium text-muted-foreground">Active Students</div>
                </div>
              </div>
              <div className="text-center group" style={{animationDelay: '1.1s'}}>
                <div className="glass p-6 rounded-2xl shadow-medium hover-glow magnetic mb-4">
                  <div className="text-4xl lg:text-5xl font-black gradient-text mb-2">5K+</div>
                  <div className="text-sm font-medium text-muted-foreground">Alumni Mentors</div>
                </div>
              </div>
              <div className="text-center group" style={{animationDelay: '1.2s'}}>
                <div className="glass p-6 rounded-2xl shadow-medium hover-glow magnetic mb-4">
                  <div className="text-4xl lg:text-5xl font-black gradient-text mb-2">15K+</div>
                  <div className="text-sm font-medium text-muted-foreground">Connections Made</div>
                </div>
              </div>
              <div className="text-center group" style={{animationDelay: '1.3s'}}>
                <div className="glass p-6 rounded-2xl shadow-medium hover-glow magnetic mb-4">
                  <div className="text-4xl lg:text-5xl font-black gradient-text mb-2">95%</div>
                  <div className="text-sm font-medium text-muted-foreground">Success Rate</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 gradient-mesh opacity-50" />
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-primary-light/10 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}} />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-24 animate-fade-in">
            <Badge variant="outline" className="mb-6 px-6 py-3 glass border-primary/20 text-primary font-semibold">
              ⚡ Platform Features
            </Badge>
            <h2 className="text-5xl lg:text-6xl font-black mb-8 gradient-text">
              Everything You Need<br />to Succeed
            </h2>
            <p className="text-xl lg:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed font-light">
              Comprehensive platform designed to foster meaningful connections and accelerate career growth through cutting-edge technology
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* AI Matching Card */}
            <div className="group animate-slide-up">
              <div className="glass-strong p-8 rounded-3xl shadow-large hover-glow magnetic h-full">
                <div className="relative mb-8">
                  <div className="w-20 h-20 gradient-primary rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-300 shadow-glow">
                    <Brain className="h-10 w-10 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-green-400 to-green-600 rounded-full flex items-center justify-center animate-pulse-glow">
                    <Zap className="h-4 w-4 text-white" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 gradient-text">🤖 AI-Powered Matching</h3>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Advanced machine learning algorithms analyze your profile, skills, interests, and career goals to connect you with the perfect mentors and opportunities.
                </p>
                <div className="flex items-center text-primary font-semibold">
                  <span>Learn more</span>
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>

            {/* Real-time Chat Card */}
            <div className="group animate-slide-up" style={{animationDelay: '0.2s'}}>
              <div className="glass-strong p-8 rounded-3xl shadow-large hover-glow magnetic h-full">
                <div className="relative mb-8">
                  <div className="w-20 h-20 gradient-primary rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-300 shadow-glow">
                    <MessageSquare className="h-10 w-10 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full flex items-center justify-center animate-pulse-glow">
                    <CheckCircle className="h-4 w-4 text-white" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 gradient-text">💬 Real-time Communication</h3>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Connect instantly with mentors and peers through our secure messaging system featuring file sharing, video calls, and collaborative tools.
                </p>
                <div className="flex items-center text-primary font-semibold">
                  <span>Start chatting</span>
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>

            {/* Job Referrals Card */}
            <div className="group animate-slide-up" style={{animationDelay: '0.4s'}}>
              <div className="glass-strong p-8 rounded-3xl shadow-large hover-glow magnetic h-full">
                <div className="relative mb-8">
                  <div className="w-20 h-20 gradient-primary rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-300 shadow-glow">
                    <Briefcase className="h-10 w-10 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-purple-400 to-purple-600 rounded-full flex items-center justify-center animate-pulse-glow">
                    <Target className="h-4 w-4 text-white" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 gradient-text">💼 Exclusive Opportunities</h3>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Access exclusive job opportunities and get referred by alumni working at top companies like Google, Microsoft, Apple, and many more.
                </p>
                <div className="flex items-center text-primary font-semibold">
                  <span>Browse jobs</span>
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              What Our Community Says
            </h2>
            <p className="text-xl text-muted-foreground">
              Real stories from students and alumni who found success through EduLinkAI
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <Avatar>
                    <AvatarImage src="/avatars/priya.jpg" />
                    <AvatarFallback>PS</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold">Priya Sharma</div>
                    <div className="text-sm text-muted-foreground">CS Student, IIT Delhi</div>
                  </div>
                </div>
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  "Found my mentor through EduLinkAI and landed my dream job at Google! 
                  The AI matching was spot-on and the referral system is incredible."
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <Avatar>
                    <AvatarImage src="/avatars/arjun.jpg" />
                    <AvatarFallback>AK</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold">Arjun Kumar</div>
                    <div className="text-sm text-muted-foreground">Software Engineer, Microsoft</div>
                  </div>
                </div>
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  "As an alumni, I love giving back to the community. EduLinkAI makes it 
                  easy to connect with students and share opportunities."
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <Avatar>
                    <AvatarImage src="/avatars/sneha.jpg" />
                    <AvatarFallback>SG</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold">Sneha Gupta</div>
                    <div className="text-sm text-muted-foreground">MBA Student, IIM Bangalore</div>
                  </div>
                </div>
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  "The gamification aspect keeps me engaged! I've earned 15 badges and 
                  I'm in the top 10 on the leaderboard. Great motivation to network more."
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to Transform Your Career?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of students and alumni who are already building meaningful 
            connections and accelerating their career growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild className="text-lg px-8 py-6">
              <Link href="/auth/signup">
                Get Started Free
                <Zap className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-lg px-8 py-6 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              <Link href="/demo">
                Watch Demo
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
