// Simplified auth configuration for development
// Will be properly configured once database is set up

export const authConfig = {
  providers: [
    {
      id: "google",
      name: "Google",
      type: "oauth",
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    },
    {
      id: "credentials",
      name: "credentials",
      type: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
    },
  ],
  pages: {
    signIn: "/auth/login",
    signUp: "/auth/signup",
  },
}

// Mock user session for development
export const mockUser = {
  id: "1",
  email: "demo@edulinkai.com",
  name: "Demo User",
  role: "STUDENT" as const,
  isVerified: true,
}
