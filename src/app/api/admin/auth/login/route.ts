import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, createAdminSession, verifyAdminCredentials } from "@/lib/auth";
import { apiError, startRequest } from "@/lib/api";

export async function POST(request: Request) {
  await startRequest();
  try {
    const body = await request.json() as { email?: string; password?: string };
    const email = body.email?.trim().toLowerCase();
    const password = body.password;
    if (!email || !password || password.length > 200) return NextResponse.json({ error: "Enter a valid email and password." }, { status: 400 });
    const admin = await verifyAdminCredentials(email, password);
    if (!admin) return NextResponse.json({ error: "Email or password is incorrect." }, { status: 401 });
    const token = await createAdminSession(String(admin._id), admin.authVersion);
    (await cookies()).set(ADMIN_COOKIE, token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 60 * 60 * 8 });
    return NextResponse.json({ email: admin.email });
  } catch (error) { return apiError(error); }
}
