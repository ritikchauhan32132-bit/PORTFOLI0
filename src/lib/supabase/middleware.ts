import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export const ADMIN_EMAIL = "ritikchauhan32132@gmail.com";

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (
    !supabaseUrl ||
    !supabaseKey ||
    !supabaseUrl.startsWith("http") ||
    supabaseUrl.includes("your-supabase-project-id") ||
    supabaseKey.includes("your-anon-key-here")
  ) {
    // If Supabase is not configured yet, block /admin & /api/admin unless on login page
    const pathname = request.nextUrl.pathname;
    if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      url.searchParams.set("from", pathname);
      return NextResponse.redirect(url);
    }
    if (pathname.startsWith("/api/admin")) {
      return NextResponse.json(
        { error: "Unauthorized — Supabase authentication not configured." },
        { status: 401 }
      );
    }
    return supabaseResponse;
  }

  const supabase = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value)
        );
        supabaseResponse = NextResponse.next({
          request,
        });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options)
        );
      },
    },
  });

  // IMPORTANT: Do not run getUser inside middleware loop for static assets
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const pathname = request.nextUrl.pathname;

  const isAuthorized =
    user && user.email && user.email.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  // Allow login page always
  if (pathname === "/admin/login") {
    if (isAuthorized) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin";
      return NextResponse.redirect(url);
    }
    return supabaseResponse;
  }

  // Protect /admin routes
  if (pathname.startsWith("/admin")) {
    if (!isAuthorized) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      url.searchParams.set("from", pathname);
      return NextResponse.redirect(url);
    }
  }

  // Protect /api/admin/* routes
  if (pathname.startsWith("/api/admin")) {
    if (!isAuthorized) {
      return NextResponse.json(
        { error: "Unauthorized — Admin authorization required." },
        { status: 401 }
      );
    }
  }

  return supabaseResponse;
}
