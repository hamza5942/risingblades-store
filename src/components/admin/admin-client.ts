"use client";
export async function adminFetch<T>(url: string, init?: RequestInit): Promise<T> {
  const headers=new Headers(init?.headers);
  if (!(init?.body instanceof FormData) && !headers.has("content-type")) headers.set("content-type","application/json");
  const response = await fetch(url, { ...init, credentials: "same-origin", cache: "no-store", headers });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error || "The request failed.");
  return body as T;
}
export function notifyStoreUpdated() { if (typeof BroadcastChannel !== "undefined") { const channel = new BroadcastChannel("rising-blades-store"); channel.postMessage({ type: "refresh" }); channel.close(); } }
