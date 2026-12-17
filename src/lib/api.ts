import { NextResponse } from "next/server";
import { connection } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";

export async function startRequest() { await connection(); }

export async function requireAdminApi(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) {
    return { response: NextResponse.json({ error: "Cross-origin request rejected." }, { status: 403 }) };
  }
  const admin = await getAdminSession();
  if (!admin) return { response: NextResponse.json({ error: "Admin authentication required." }, { status: 401 }) };
  return { admin };
}

export const requireAdmin = requireAdminApi;

export function apiError(error: unknown) {
  console.error("Rising Blades API error:", error);
  const message = process.env.NODE_ENV === "development" && error instanceof Error ? error.message : "The request could not be completed.";
  return NextResponse.json({ error: message }, { status: 500 });
}
