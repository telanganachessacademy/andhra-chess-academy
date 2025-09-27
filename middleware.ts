import { NextResponse, type NextRequest } from "next/server"

export async function middleware(request: NextRequest) {
  // For demo purposes, allow access to admin routes without authentication
  // In a real application, you would check authentication here
  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
}
