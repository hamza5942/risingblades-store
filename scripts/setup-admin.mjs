import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { readFile } from "node:fs/promises";

try {
  const envText = await readFile(".env.local", "utf8");
  for (const line of envText.split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (match && !process.env[match[1]]) process.env[match[1]] = match[2].replace(/^(['"])(.*)\1$/, "$2");
  }
} catch { /* .env.local is optional when variables are already exported. */ }

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("Set MONGODB_URI in .env.local before seeding the admin account.");
  process.exit(1);
}
const email = "admin@risingblades.com";
const password = "12345678";

await mongoose.connect(uri);
const Admin = mongoose.models.Admin || mongoose.model("Admin", new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true }, authVersion: { type: Number, default: 0 },
}, { timestamps: true }));

const existingAdmins = await Admin.countDocuments();
if (existingAdmins > 0) {
  console.log("An admin account already exists; seeding is disabled.");
} else {
  await Admin.create({ email, passwordHash: await bcrypt.hash(password, 12), authVersion: 0 });
  console.log(`Created admin ${email}. The password was stored as a bcrypt hash.`);
  if (password === "12345678") console.warn("Change this initial password in Admin Settings before exposing the site publicly.");
}
await mongoose.disconnect();
