import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// One codebase, several websites. A site with SITE_DESIGN set on Vercel
// (quiet, akwaaba, developer or minimal) shows that design as its homepage and project pages.
const designs = ["quiet", "akwaaba", "developer", "minimal"];

export function proxy(request: NextRequest) {
  const design = process.env.SITE_DESIGN ?? "";
  if (!designs.includes(design)) return NextResponse.next();
  const { pathname } = request.nextUrl;
  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? `/${design}` : `/${design}${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/", "/projects/:slug", "/contact", "/support"],
};
