// app/api/auth/[...nextauth]/route.ts

import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "../lib/prisma";

export const { handlers, signIn, signOut, auth } = NextAuth({
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "er.rajeev.dev@gmail.com",
        },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const { email, password } = credentials as {
          email: string;
          password: string;
        };

        if (!email || !password) {
          return null;
        }

        const existingUser = await prisma.user.findUnique({
          where: {
            workEmail: email,
          },
        });

        if (!existingUser) {
          return null;
        }

        const isMatch = password === existingUser.password;

        if (!isMatch) {
          return null;
        }

        return { name: existingUser.firstName, email: existingUser.workEmail };
      },
    }),
  ],
});
