import { NextResponse, type NextRequest } from "next/server";
import { caseStudySlugs } from "./content/case-studies/slugs";

const known = new Set<string>(caseStudySlugs);

// Case study pages stream, so a missing one would still answer 200 on its own.
// Catch unknown slugs here and send the normal not found page with a real 404.
export async function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (known.has(slug)) return NextResponse.next();

  const page = await fetch(new URL("/no-such-page", request.url));
  return new NextResponse(page.body, {
    status: 404,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

export const config = {
  matcher: "/projects/:slug",
};
