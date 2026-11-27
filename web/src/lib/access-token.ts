import { decode, type JWTDecodeParams } from "next-auth/jwt";

export const backendUrl = process.env.BACKEND_URL ?? "http://127.0.0.1:4000";

export async function decodeActiveSession(params: JWTDecodeParams) {
    const session = await decode(params);
    if (!session?.accessToken) return null;

    try {
        const response = await fetch(`${backendUrl.replace(/\/+$/, "")}/auth/verify`, {
            headers: { Authorization: `Bearer ${session.accessToken}` },
            cache: "no-store",
            redirect: "error",
            signal: AbortSignal.timeout(5000),
        });
        return response.status === 200 ? session : null;
    } catch {
        return null;
    }
}
