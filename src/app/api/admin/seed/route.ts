import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { connectDatabase } from "@/lib/db";
import { AdminModel } from "@/lib/models";
import { apiError, startRequest } from "@/lib/api";

export async function POST() {
  await startRequest();
  try {
    await connectDatabase();
    if (await AdminModel.exists({})) return NextResponse.json({ error: "An admin account already exists; seeding is disabled." }, { status: 409 });
    const passwordHash = await bcrypt.hash("12345678", 12);
    await AdminModel.create({ email: "admin@risingblades.com", passwordHash, authVersion: 0 });
    return NextResponse.json({ ok: true, email: "admin@risingblades.com" }, { status: 201 });
  } catch (error) {
    if ((error as { code?: number }).code === 11000) return NextResponse.json({ error: "An admin account already exists; seeding is disabled." }, { status: 409 });
    return apiError(error);
  }
}
