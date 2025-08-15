import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import { compare } from "bcryptjs";

export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: PrismaAdapter(prisma),

  // make the session cookie a JWT
  session: { strategy: "jwt" },

  secret: process.env.AUTH_SECRET,
  trustHost: true,
  pages: { signIn: "/signin" },

  providers: [
    GitHub({ clientId: process.env.AUTH_GITHUB_ID!, clientSecret: process.env.AUTH_GITHUB_SECRET! }),
    Google({ clientId: process.env.AUTH_GOOGLE_ID!, clientSecret: process.env.AUTH_GOOGLE_SECRET! }),
    Credentials({
      name: "Email & Password",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (creds) => {
        if (typeof creds?.email !== "string" || typeof creds?.password !== "string") return null;

        const email = creds.email.trim().toLowerCase();
        const user = await prisma.user.findUnique({
          where: { email },
          select: { id: true, name: true, email: true, image: true, passwordHash: true },
        });
        if (!user?.passwordHash) return null;

        const ok = await compare(creds.password, user.passwordHash);
        if (!ok) return null;

        return { id: user.id, name: user.name, email: user.email, image: user.image ?? undefined };
      },
    }),
  ],

  callbacks: {
    // persist id/name/email/picture in the JWT
    async jwt({ token, user }) {
      if (user) {
        token.sub = (user as any).id ?? token.sub;
        token.name = user.name ?? token.name;
        token.email = user.email ?? token.email;
        // @ts-ignore
        token.picture = user.image ?? token.picture;
      }
      return token;
    },
    // expose the id on session.user.id
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id = token.sub;
        session.user.name = token.name ?? session.user.name ?? null;
        session.user.email = token.email ?? session.user.email ?? null;
        // @ts-ignore
        session.user.image = token.picture ?? session.user.image ?? null;
      }
      return session;
    },
  },
});
