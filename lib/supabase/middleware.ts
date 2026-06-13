import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });
  let realUser = null;
  const isPlaceholder = !process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder");

  if (!isPlaceholder) {
    try {
      const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
          cookies: {
            getAll() {
              return request.cookies.getAll();
            },
            setAll(cookiesToSet) {
              cookiesToSet.forEach(({ name, value }) =>
                request.cookies.set(name, value)
              );
              supabaseResponse = NextResponse.next({ request });
              cookiesToSet.forEach(({ name, value, options }) =>
                supabaseResponse.cookies.set(name, value, options)
              );
            },
          },
        }
      );
      const {
        data: { user },
      } = await supabase.auth.getUser();
      realUser = user;
    } catch (e) {
      console.warn("Supabase connection failed, falling back to demo mode check:", e);
    }
  }

  const isDemo = request.cookies.get("dhamaka_demo_mode")?.value === "true";
  const user = realUser || (isDemo ? { id: "u1", email: "arjun@example.com" } : null);

  // Protect app routes
  const isAppRoute = request.nextUrl.pathname.startsWith("/(app)") ||
    ["/home", "/discover", "/auditions", "/apply", "/profile", "/notifications", "/saved", "/leaderboard", "/events", "/membership"].some(p =>
      request.nextUrl.pathname.startsWith(p)
    );

  const isAdminRoute = request.nextUrl.pathname.startsWith("/admin");
  const isAuthRoute = ["/", "/welcome", "/login", "/signup", "/forgot-password", "/verify-otp"].includes(request.nextUrl.pathname);

  if (!user && isAppRoute) {
    const url = request.nextUrl.clone();
    url.pathname = "/welcome";
    return NextResponse.redirect(url);
  }

  if (!user && isAdminRoute) {
    const url = request.nextUrl.clone();
    url.pathname = "/welcome";
    return NextResponse.redirect(url);
  }

  if (user && isAuthRoute && request.nextUrl.pathname !== "/") {
    const url = request.nextUrl.clone();
    url.pathname = "/home";
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}
