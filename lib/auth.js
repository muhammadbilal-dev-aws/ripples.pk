import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "./prisma";

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Admin Login",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const adminUser = process.env.ADMIN_USER || "admin";
        let adminPassword = process.env.ADMIN_PASS;

        try {
          const settings = await prisma.storeSettings.findUnique({
            where: { id: 1 },
            select: { adminPassword: true },
          });
          if (settings?.adminPassword) {
            adminPassword = settings.adminPassword;
          }
        } catch (dbErr) {
          console.warn("[Auth] Could not read adminPassword from DB:", dbErr.message);
        }

        if (
          !credentials?.username ||
          !credentials?.password ||
          !adminPassword
        ) {
          return null;
        }

        if (
          credentials.username !== adminUser ||
          credentials.password !== adminPassword
        ) {
          return null;
        }

        return {
          id: "admin",
          name: "Eminabadi Admin",
          role: "admin",
        };
      },
    }),
  ],
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.role = user.role;
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub;
        session.user.role = token.role;
      }
      return session;
    },
  },
};