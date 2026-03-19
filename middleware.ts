import { withAuth } from "next-auth/middleware";
import { NextRequest, NextResponse } from "next/server";

export default withAuth(
  function middleware(request: NextRequest) {
    const pathname = request.nextUrl.pathname;

    // Redirect /admin (without lang) to /en/admin
    // Careful to only match /admin exactly or /admin/...
    if (pathname === "/admin" || (pathname.startsWith("/admin/") && !pathname.startsWith("/en/admin") && !pathname.startsWith("/bhs/admin"))) {
      const newPathname = pathname.replace(/^\/admin/, "/en/admin");
      return NextResponse.redirect(new URL(newPathname, request.url));
    }

    return NextResponse.next();
  },
  {
    pages: {
      signIn: "/en/admin/sign-in",
    },
  }
);

export const config = {
  matcher: ["/:lang/admin/:path*", "/admin/:path*"],
};
