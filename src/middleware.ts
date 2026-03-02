import { NextResponse } from "next/server";

export function middleware(request: any) {
  const { pathname } = request.nextUrl;

  if (pathname === "/") {
    return NextResponse.redirect(new URL("/en/docs/v1/introduction", request.url));
  }

  return NextResponse.next();
}