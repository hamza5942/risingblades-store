import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import { startRequest } from "@/lib/api";
export async function GET() { await startRequest(); const admin = await getAdminSession(); return admin ? NextResponse.json(admin) : NextResponse.json({ error: "Unauthorized" }, { status: 401 }); }
