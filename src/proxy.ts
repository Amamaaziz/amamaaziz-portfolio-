import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

function redirectTo(request: NextRequest, response: NextResponse, pathname: string, search = "") {
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  url.search = search;
  const redirect = NextResponse.redirect(url);
  // keep any refreshed session cookies on the redirect
  response.cookies.getAll().forEach((c) => redirect.cookies.set(c));
  return redirect;
}

export async function proxy(request: NextRequest) {
  const { response, user } = await updateSession(request);
  const { pathname, search } = request.nextUrl;
  const isLogin = pathname === "/admin/login";

  if (!user && !isLogin) {
    return redirectTo(request, response, "/admin/login", `?next=${encodeURIComponent(pathname + search)}`);
  }
  if (user && isLogin) {
    return redirectTo(request, response, "/admin");
  }
  return response;
}

// Only admin routes need a session check. Public pages are untouched.
export const config = { matcher: ["/admin/:path*"] };