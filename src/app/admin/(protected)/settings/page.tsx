"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { adminFetch } from "@/components/admin/admin-client";
export default function AdminSettingsPage() {
  const [currentPassword, setCurrent] = useState("");
  const [newPassword, setNew] = useState("");
  const [confirmPassword, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const result = await adminFetch<{ message: string }>(
        "/api/admin/password",
        {
          method: "PATCH",
          body: JSON.stringify({
            currentPassword,
            newPassword,
            confirmPassword,
          }),
        },
      );
      setMessage(result.message);
      setCurrent("");
      setNew("");
      setConfirm("");
      router.replace("/admin/login");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not update password");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="mx-auto max-w-4xl">
      <p className="text-[10px] uppercase tracking-[.2em] text-gray-500">
        Account security
      </p>
      <h1 className="serif mt-2 text-3xl">Admin settings</h1>
      <p className="mt-2 text-sm text-gray-500">
        Change the password for the separate administrator account.
      </p>
      {message && (
        <p className="mt-5 rounded-lg bg-green-50 p-3 text-sm text-green-800">
          {message}
        </p>
      )}
      {error && (
        <p
          role="alert"
          className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-700"
        >
          {error}
        </p>
      )}
      <form
        onSubmit={submit}
        className="mt-7 max-w-xl space-y-5 rounded-xl border bg-white p-6"
      >
        <label className="block text-xs font-semibold">
          Current password
          <input
            type="password"
            autoComplete="current-password"
            required
            value={currentPassword}
            onChange={(e) => setCurrent(e.target.value)}
            className="admin-input"
          />
        </label>
        <label className="block text-xs font-semibold">
          New password
          <input
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            value={newPassword}
            onChange={(e) => setNew(e.target.value)}
            className="admin-input"
          />
          <span className="mt-1 block font-normal text-gray-500">
            Use at least 8 characters.
          </span>
        </label>
        <label className="block text-xs font-semibold">
          Confirm new password
          <input
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            value={confirmPassword}
            onChange={(e) => setConfirm(e.target.value)}
            className="admin-input"
          />
        </label>
        <button
          disabled={busy}
          className="rounded-full bg-[#222] px-6 py-3 text-sm font-semibold text-white hover:bg-[#333] disabled:opacity-50"
        >
          {busy ? "Updating…" : "Update password"}
        </button>
      </form>
    </div>
  );
}
