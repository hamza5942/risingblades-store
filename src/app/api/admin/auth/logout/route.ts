import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_COOKIE } from "@/lib/admin-auth";
import { startRequest } from "@/lib/api";
export async function POST() { await startRequest(); (await cookies()).delete(ADMIN_COOKIE); return NextResponse.json({ ok: true }); }
