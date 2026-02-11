import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
 
export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        // This is a mock authorize function. 
        // In a real app, you would check the database here.
        if (credentials?.email === "admin@complainthub.com" && credentials?.password === "admin123") {
          return { id: "1", name: "Admin User", email: "admin@complainthub.com", role: "admin" }
        }
        if (credentials?.email === "reporter@complainthub.com" && credentials?.password === "reporter123") {
          return { id: "2", name: "General User", email: "reporter@complainthub.com", role: "reporter" }
        }
        return null
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }: any) {
      if (user) {
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }: any) {
      if (session.user) {
        session.user.role = token.role;
      }
      return session;
    }
  },
  pages: {
    signIn: "/login",
  },
})
