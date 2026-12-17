import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { connectDatabase } from "@/lib/db";
import { requireAdminApi, startRequest, apiError } from "@/lib/api";
import { AdminModel } from "@/lib/models";
import { ADMIN_COOKIE } from "@/lib/admin-auth";
export async function POST(request: Request) {
  await startRequest(); const auth = await requireAdminApi(request); if (auth.response) return auth.response;
  try {
    const body = await request.json() as { currentPassword?: string; newPassword?: string; confirmPassword?: string };
    if (!body.currentPassword || !body.newPassword || body.newPassword.length < 8 || body.newPassword.length > 200) return NextResponse.json({ error: "New password must be between 8 and 200 characters." }, { status: 400 });
    if (body.newPassword !== body.confirmPassword) return NextResponse.json({ error: "The new passwords do not match." }, { status: 400 });
    await connectDatabase(); const admin = await AdminModel.findById(auth.admin.id);
    if (!admin || !(await bcrypt.compare(body.currentPassword, admin.passwordHash))) return NextResponse.json({ error: "Current password is incorrect." }, { status: 400 });
    admin.passwordHash = await bcrypt.hash(body.newPassword, 12); admin.authVersion += 1; await admin.save();
    (await cookies()).delete(ADMIN_COOKIE);
    return NextResponse.json({ ok: true, message: "Password updated. Sign in again with your new password." });
  } catch (error) { return apiError(error); }
}
