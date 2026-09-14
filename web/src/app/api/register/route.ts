import { NextRequest, NextResponse } from "next/server";

const backendUrl = process.env.BACKEND_URL ?? "http://127.0.0.1:4000";

export async function POST(request: NextRequest) {
    const body = await request.arrayBuffer();
    let response: Response;
    try {
        response = await fetch(`${backendUrl.replace(/\/$/, "")}/auth/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body,
            cache: "no-store",
            signal: AbortSignal.timeout(10000),
        });
    } catch {
        return NextResponse.json(
            { message: "Registration is temporarily unavailable. Please try again shortly." },
            { status: 503 },
        );
    }

    return new NextResponse(response.body, {
        status: response.status,
        headers: { "Content-Type": response.headers.get("content-type") ?? "application/json" },
    });
}