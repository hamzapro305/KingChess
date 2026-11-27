import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";
import { decodeActiveSession } from "@/lib/access-token";

export async function middleware(request: NextRequest) {
    const token = await getToken({
        req: request,
        secret: process.env.NEXTAUTH_SECRET,
        decode: decodeActiveSession,
    });

    if (!token) {
        const loginUrl = new URL("/login", request.url);
        const callbackPath = request.nextUrl.search
            ? `${request.nextUrl.pathname}${request.nextUrl.search}`
            : request.nextUrl.pathname;
        loginUrl.searchParams.set("callbackUrl", callbackPath);
        return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/game", "/play", "/profile"],
};
