import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";

export async function getCurrentSession() {
  return getServerSession(authOptions);
}

export async function requireAuthenticatedUser(redirectTo = "/member/login") {
  const session = await getCurrentSession();

  if (!session?.user) {
    redirect(redirectTo);
  }

  return session;
}

export async function requireAdminUser() {
  const session = await requireAuthenticatedUser("/admin/login");
  const isAdmin =
    session.user.role === "admin" || session.user.role === "super_admin";

  if (!isAdmin) {
    redirect("/member/dashboard");
  }

  return session;
}

export async function requireMemberUser() {
  const session = await requireAuthenticatedUser("/member/login");
  const isMember =
    session.user.role === "member" ||
    session.user.role === "admin" ||
    session.user.role === "super_admin";

  if (!isMember) {
    redirect("/member/login");
  }

  return session;
}
