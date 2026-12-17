import { NextResponse } from "next/server";
import sharp from "sharp";
import { Types } from "mongoose";
import { connectDatabase } from "@/lib/db";
import { BannerModel, MediaModel, WeaponModel } from "@/lib/models";
import { apiError, requireAdminApi, startRequest } from "@/lib/api";

const MAX_BYTES = 12 * 1024 * 1024;
const ACCEPTED = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);

export async function POST(request: Request) {
  await startRequest();
  const auth = await requireAdminApi(request);
  if (auth.response) return auth.response;
  try {
    const form = await request.formData();
    const entries = form.getAll("images").length ? form.getAll("images") : form.getAll("image");
    if (!entries.length || entries.length > 10) return NextResponse.json({ error: "Choose between 1 and 10 image files." }, { status: 400 });
    const files: Buffer[] = [];
    let total = 0;
    for (const entry of entries) {
      if (!(entry instanceof File) || !ACCEPTED.has(entry.type)) return NextResponse.json({ error: "Upload JPEG, PNG, WebP, or AVIF images." }, { status: 400 });
      if (!entry.size || entry.size > MAX_BYTES) return NextResponse.json({ error: "Each image must be between 1 byte and 12 MB." }, { status: 400 });
      total += entry.size;
      if (total > 50 * 1024 * 1024) return NextResponse.json({ error: "The combined upload cannot exceed 50 MB." }, { status: 400 });
      files.push(Buffer.from(await entry.arrayBuffer()));
    }
    await connectDatabase();
    const saved = await Promise.all(files.map(async (input) => {
      const data = await sharp(input, { limitInputPixels: 40_000_000 }).rotate().resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true }).webp({ quality: 84 }).toBuffer();
      const media = await MediaModel.create({ data, size: data.length, contentType: "image/webp", filename: "image.webp" });
      return { mediaId: String(media._id), url: `/api/media/${media._id}` };
    }));
    return NextResponse.json({ ...saved[0], uploads: saved, urls: saved.map((item) => item.url) }, { status: 201 });
  } catch (error) { return apiError(error); }
}

export async function DELETE(request: Request) {
  await startRequest();
  const auth = await requireAdminApi(request);
  if (auth.response) return auth.response;
  try {
    const { mediaId } = await request.json() as { mediaId?: string };
    if (!mediaId || !Types.ObjectId.isValid(mediaId)) return NextResponse.json({ error: "A valid mediaId is required." }, { status: 400 });
    await connectDatabase();
    const mediaUrl = `/api/media/${mediaId}`;
    const referenced = await Promise.all([WeaponModel.exists({ "images.mediaId": mediaId }), BannerModel.exists({ imageUrl: mediaUrl })]);
    if (referenced.some(Boolean)) return NextResponse.json({ error: "Remove this image from every banner and weapon before deleting it." }, { status: 409 });
    const media = await MediaModel.findByIdAndDelete(mediaId);
    if (!media) return NextResponse.json({ error: "Media not found." }, { status: 404 });
    return NextResponse.json({ ok: true });
  } catch (error) { return apiError(error); }
}
