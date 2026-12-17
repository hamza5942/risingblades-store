import { NextResponse } from "next/server";
import { Types } from "mongoose";
import { connectDatabase } from "@/lib/db";
import { MediaModel } from "@/lib/models";
import { apiError, startRequest } from "@/lib/api";

export async function GET(_request: Request, { params }: RouteContext<"/api/media/[id]">) {
  await startRequest();
  try {
    const { id } = await params;
    if (!Types.ObjectId.isValid(id)) return NextResponse.json({ error: "Media not found." }, { status: 404 });
    await connectDatabase();
    const media = await MediaModel.findById(id).select("data contentType").lean();
    if (!media) return NextResponse.json({ error: "Media not found." }, { status: 404 });
    const binary = media.data as unknown as { buffer: Uint8Array; position?: number };
    const bytes = binary.buffer.subarray(0, binary.position ?? binary.buffer.byteLength);
    const body = new ArrayBuffer(bytes.byteLength);
    new Uint8Array(body).set(bytes);
    return new Response(body, { headers: { "Content-Type": media.contentType || "image/webp", "Cache-Control": "public, max-age=31536000, immutable", "X-Content-Type-Options": "nosniff" } });
  } catch (error) { return apiError(error); }
}
