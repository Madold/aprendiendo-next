import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!pathname.startsWith("/home") && !pathname.startsWith("/auth")) {
    return NextResponse.next();
  }

  console.log("Procesando ruta protegida:", pathname);

  const authToken = request.cookies.get('auth-token');
  
  const isAuthPage = pathname.startsWith('/auth');
  const isProtectedRoute = pathname.startsWith('/home');
  
  if (isAuthPage && authToken) {
    return NextResponse.redirect(new URL('/home', request.url));
  }
  
  if (isProtectedRoute && !authToken) {
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/home/:path*", "/auth/:path*"],
};
