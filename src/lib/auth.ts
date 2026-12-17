import "server-only";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import { AdminModel } from "@/lib/models";
import { connectDatabase } from "@/lib/mongodb";

export const ADMIN_COOKIE = "rb_admin_session";
const MAX_AGE = 60 * 60 * 8;
function secret() {
  const value = process.env.JWT_SECRET;
  if (!value || value.length < 32) throw new Error("JWT_SECRET must contain at least 32 characters.");
  return new TextEncoder().encode(value);
}

export async function verifyAdminCredentials(email: string, password: string) {
  await connectDatabase();
  const admin = await AdminModel.findOne({ email: email.trim().toLowerCase() });
  return admin && await bcrypt.compare(password, admin.passwordHash) ? admin : null;
}

export async function createAdminSession(adminId: string, authVersion: number) {
  return new SignJWT({ ver: authVersion, scope: "admin" }).setProtectedHeader({ alg: "HS256" })
    .setSubject(adminId).setIssuedAt().setExpirationTime(`${MAX_AGE}s`).sign(secret());
}

export async function getAdminSession() {
  const token = (await cookies()).get(ADMIN_COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret(), { algorithms: ["HS256"] });
    if (payload.scope !== "admin" || !payload.sub) return null;
    await connectDatabase();
    const admin = await AdminModel.findById(payload.sub).select("email authVersion").lean();
    if (!admin || admin.authVersion !== payload.ver) return null;
    return { id: String(admin._id), email: admin.email };
  } catch {
    return null;
  }
}

export async function hasAdminSession() { return Boolean(await getAdminSession()); }
