import { compare } from "bcryptjs";
import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";

export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/member/login",
  },
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) {
          throw new Error("กรุณากรอกอีเมลและรหัสผ่าน");
        }

        const user = await prisma.user.findUnique({
          where: { email: credentials.email.toLowerCase().trim() },
          include: { memberProfile: true },
        });

        if (!user) {
          throw new Error("ไม่พบบัญชีผู้ใช้งาน");
        }

        const passwordMatches = await compare(credentials.password, user.passwordHash);
        if (!passwordMatches) {
          throw new Error("อีเมลหรือรหัสผ่านไม่ถูกต้อง");
        }

        if (user.status !== "active") {
          throw new Error("บัญชีนี้ยังไม่พร้อมใช้งานหรือถูกระงับ");
        }

        if (user.role === "member" && user.memberProfile?.status !== "approved") {
          throw new Error("สมาชิกยังไม่ได้รับการอนุมัติจากผู้ดูแลระบบ");
        }

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
          status: user.status,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        const authUser = user as typeof user & {
          id: string;
          role: "guest" | "customer" | "member" | "admin" | "super_admin";
          status: "pending" | "active" | "suspended" | "disabled";
          phone?: string | null;
        };

        token.id = authUser.id;
        token.role = authUser.role;
        token.status = authUser.status;
        token.phone = authUser.phone;
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id ?? "";
        session.user.role = token.role ?? "guest";
        session.user.status = token.status ?? "pending";
        session.user.phone = token.phone ?? null;
      }

      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};
