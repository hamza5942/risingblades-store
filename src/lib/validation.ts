import { Types } from "mongoose";
import type { ProductSpecs } from "@/types/store";

export function slugIsValid(value: unknown): value is string { return typeof value === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) && value.length <= 100; }
export function asText(value: unknown, max = 5000) { return typeof value === "string" && value.length <= max ? value.trim() : null; }
export function asPrice(value: unknown) { return typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= 1_000_000 ? value : null; }
export function asStock(value: unknown) { return Number.isInteger(value) && Number(value) >= 0 && Number(value) <= 1_000_000 ? Number(value) : null; }
export function isObjectId(value: string) { return Types.ObjectId.isValid(value); }
export function parseImages(value: unknown) { return Array.isArray(value) && value.length >= 4 && value.length <= 10 && value.every((url)=>typeof url === "string" && url.length <= 2048 && (/^https:\/\/[^\s"'<>]+$/i.test(url) || /^\/uploads\/[a-z0-9-]+\.(?:jpe?g|png|webp|avif)$/i.test(url) || /^\/api\/media\/[a-f0-9]{24}$/i.test(url))) ? value as string[] : null; }
export function parseSpecs(value: unknown): ProductSpecs | null {
  if (!value || typeof value !== "object") return null;
  const source = value as Record<string, unknown>; const keys = ["steelType","hardness","overallLength","bladeLength","handleMaterial","sheathMaterial"] as const;
  const result = {} as ProductSpecs;
  for (const key of keys) { if (typeof source[key] !== "string" || source[key].length > 120) return null; result[key] = source[key].trim(); }
  return result;
}
export function validTargetUrl(value: unknown) { return typeof value === "string" && value.length <= 2048 && (value.startsWith("/") && !value.startsWith("//") || /^https:\/\//.test(value)); }
export function validImageLocation(value: unknown) { return typeof value === "string" && value.length <= 2048 && (/^https:\/\/[^\s"'<>]+$/i.test(value) || /^\/uploads\/[a-z0-9-]+\.(?:jpe?g|png|webp|avif)$/i.test(value) || /^\/api\/media\/[a-f0-9]{24}$/i.test(value)); }
export function parseProductFlags(value: Record<string, unknown>) {
  const keys = ["onSale", "featured", "bestSeller"] as const;
  if (!keys.every((key) => typeof value[key] === "boolean")) return null;
  return { onSale: value.onSale as boolean, featured: value.featured as boolean, bestSeller: value.bestSeller as boolean };
}

