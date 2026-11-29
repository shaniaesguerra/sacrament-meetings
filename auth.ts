import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsed = z
          .object({ email: z.email(), password: z.string().min(1) })
          .safeParse(credentials);

        if (!parsed.success) return null;

        const emailMatches =
          parsed.data.email.toLowerCase() ===
          (process.env.AUTH_DEMO_EMAIL ?? "demo@example.com").toLowerCase();
        const passwordMatches =
          parsed.data.password ===
          (process.env.AUTH_DEMO_PASSWORD ?? "password123");

        if (!emailMatches || !passwordMatches) {
          return null;
        }

        return {
          id: "demo-planner",
          name: "Sacrament Meeting Planner",
          email: parsed.data.email,
        };
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
});
