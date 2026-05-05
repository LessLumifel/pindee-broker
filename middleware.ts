import { withAuth } from "next-auth/middleware";

export default withAuth({
  callbacks: {
    authorized: ({ req, token }) => {
      const pathname = req.nextUrl.pathname;

      if (pathname === "/admin/login" || pathname === "/member/login") {
        return true;
      }

      if (pathname.startsWith("/admin")) {
        return token?.role === "admin" || token?.role === "super_admin";
      }

      if (pathname.startsWith("/member")) {
        return (
          token?.role === "member" ||
          token?.role === "admin" ||
          token?.role === "super_admin"
        );
      }

      return true;
    },
  },
  pages: {
    signIn: "/member/login",
  },
});

export const config = {
  matcher: [
    "/admin/:path*",
    "/member/dashboard/:path*",
    "/member/profile/:path*",
    "/member/quotes/:path*",
    "/member/media/:path*",
    "/member/training/:path*",
    "/member/postal-tracking/:path*",
    "/member/contact/:path*",
  ],
};
