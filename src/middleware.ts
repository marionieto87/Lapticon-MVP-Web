import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  // Supabase falls back to the Site URL when the callback is not on its redirect list,
  // so a confirmation link can land on "/?code=…". Finish the sign-in there too.
  const code = request.nextUrl.searchParams.get("code");
  if (request.nextUrl.pathname === "/" && code) {
    const url = request.nextUrl.clone();
    url.pathname = "/auth/callback";
    return NextResponse.redirect(url);
  }
  if (request.nextUrl.pathname === "/") return NextResponse.next();

  // The app is not open yet: log in, sign up and the app itself lead to the waitlist.
  // (The pages stay in the code; remove this block to open them again.)
  const p = request.nextUrl.pathname;
  if (p.startsWith("/app") || ["/login", "/registro", "/recuperar", "/nueva-clave"].includes(p)) {
    const url = request.nextUrl.clone();
    url.pathname = "/registrate";
    url.search = "";
    return NextResponse.redirect(url);
  }

  let response = NextResponse.next({ request });
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (list) => {
          list.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        },
      },
    },
  );

  const { data } = await supabase.auth.getUser();
  if (!data.user && request.nextUrl.pathname.startsWith("/app")) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", request.nextUrl.pathname);
    return NextResponse.redirect(url);
  }
  return response;
}

export const config = {
  matcher: ["/", "/app/:path*", "/login", "/registro", "/recuperar", "/nueva-clave", "/auth/:path*"],
};
