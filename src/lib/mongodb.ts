import "server-only";
import mongoose from "mongoose";

type CachedConnection = { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null };
const globalForMongoose = globalThis as typeof globalThis & { risingBladesMongo?: CachedConnection };
const cached = globalForMongoose.risingBladesMongo ?? { conn: null, promise: null };
globalForMongoose.risingBladesMongo = cached;

export async function connectDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("Database is not configured. Set MONGODB_URI in .env.local.");
  if (cached.conn) return cached.conn;
  if (!cached.promise) cached.promise = mongoose.connect(uri, { bufferCommands: false });
  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null;
    throw error;
  }
  return cached.conn;
}
