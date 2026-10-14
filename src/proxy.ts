import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// One codebase, two websites. The site with SITE_DESIGN=quiet set on Vercel
// shows the Quiet design (/quiet) as its homepage and project pages.
export function proxy(request: NextRequest) {
  if (process.env.SITE_DESIGN !== "quiet") return NextResponse.next();
  const { pathname } = request.nextUrl;
  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? "/quiet" : `/quiet${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/", "/projects/:slug"],
};
