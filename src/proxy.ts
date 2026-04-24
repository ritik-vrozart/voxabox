import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server"
import { NextResponse } from "next/server"

const isPublicRoute = createRouteMatcher([
    // "/",
  "/sign-in(.*)",
  "/sign-up(.*)",
  "/api/webhook/clerk",
])

const isOrgSelectionRoute = createRouteMatcher(["/org-selection(.*)"])

export default clerkMiddleware(async (auth, req) => {
  if (isPublicRoute(req)) {
    return NextResponse.next()
  }

  const { userId, orgId, redirectToSignIn } = await auth()

  if (!userId) {
    return redirectToSignIn()
  }

  if (isOrgSelectionRoute(req)) {
    return NextResponse.next()
  }

  if (userId && !orgId) {
    return NextResponse.redirect(new URL("/org-selection", req.url))
  }

  return NextResponse.next()
})

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico).*)",
    "/api/:path*",
  ],
}


