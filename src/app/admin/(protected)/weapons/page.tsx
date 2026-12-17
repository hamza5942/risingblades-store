"use client";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, Search, SlidersHorizontal, Pencil, Trash2 } from "lucide-react";
import type { Category, Product } from "@/types/store";
import {
  adminFetch,
  notifyStoreUpdated,
} from "@/components/admin/admin-client";
export default function WeaponsAdminPage() {
  const [weapons, setWeapons] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [error, setError] = useState("");
  async function load() {
    try {
      const [w, c] = await Promise.all([
        adminFetch<{ weapons: Product[] }>("/api/admin/weapons"),
        adminFetch<{ categories: Category[] }>("/api/admin/categories"),
      ]);
      setWeapons(w.weapons);
      setCategories(c.categories);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load weapons");
    }
  }
  useEffect(() => {
    void load();
  }, []);
  const listed = useMemo(
    () =>
      weapons.filter(
        (w) =>
          (!category || w.categoryId === category) &&
          w.title.toLowerCase().includes(search.toLowerCase()),
      ),
    [weapons, category, search],
  );
  async function remove(item: Product) {
    if (!window.confirm(`Delete “${item.title}”?`)) return;
    try {
      await adminFetch(`/api/admin/weapons/${item.id}`, { method: "DELETE" });
      notifyStoreUpdated();
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not delete weapon");
    }
  }
  return (
    <div className="mx-auto max-w-7xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[10px] uppercase tracking-[.2em] text-gray-500">
            Inventory
          </p>
          <h1 className="serif mt-2 text-3xl">Weapons</h1>
          <p className="mt-2 text-sm text-gray-500">
            {weapons.length} products in your catalog.
          </p>
        </div>
        <Link
          href="/admin/weapons/new"
          className="flex items-center gap-2 rounded-full bg-[#222] px-5 py-3 text-sm font-semibold text-white hover:bg-[#333]"
        >
          <Plus size={16} />
          Add weapon
        </Link>
      </div>
      {error && (
        <p
          role="alert"
          className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-700"
        >
          {error}
        </p>
      )}
      <div className="mt-6 flex flex-wrap gap-3 rounded-xl border bg-white p-4">
        <label className="relative min-w-56 flex-1">
          <Search size={16} className="absolute left-3 top-3 text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search weapons"
            className="w-full rounded-lg border py-2.5 pl-9 pr-3 text-sm outline-none focus:border-gray-500"
          />
        </label>
        <label className="flex items-center gap-2 text-xs text-gray-500">
          <SlidersHorizontal size={15} />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border bg-white px-3 py-2.5 text-sm text-[#222]"
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="mt-4 overflow-x-auto rounded-xl border bg-white">
        <table className="w-full min-w-[900px] text-left">
          <thead className="bg-[#faf9f7] text-[10px] uppercase tracking-wider text-gray-500">
            <tr>
              {[
                "Weapon",
                "Category",
                "Sale price",
                "Original",
                "Stock",
                "Photos",
                "Actions",
              ].map((h) => (
                <th key={h} className="px-4 py-3 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {listed.map((w) => (
              <tr key={w.id} className="border-t">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    {w.images[0] ? (
                      <Image
                        src={w.images[0]}
                        alt=""
                        width={48}
                        height={48}
                        unoptimized
                        className="h-12 w-12 rounded-lg object-cover"
                      />
                    ) : (
                      <div className="h-12 w-12 rounded-lg bg-[#f4f2ee]" />
                    )}
                    <div>
                      <p className="text-sm font-semibold">{w.title}</p>
                      <p className="mt-1 text-[10px] text-gray-500">
                        /{w.slug}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-xs">
                  {w.category || "Uncategorized"}
                </td>
                <td className="px-4 py-3 text-xs font-semibold">
                  USD {w.price.toFixed(2)}
                </td>
                <td className="px-4 py-3 text-xs text-gray-500">
                  USD {w.originalPrice.toFixed(2)}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`text-xs ${w.stock <= 5 ? "font-semibold text-red-700" : ""}`}
                  >
                    {w.stock}
                    {w.stock <= 5 ? " · Low" : ""}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs">{w.images.length}/10</td>
                <td className="px-4 py-3">
                  <div className="flex gap-1">
                    <Link
                      aria-label={`Edit ${w.title}`}
                      href={`/admin/weapons/${w.id}`}
                      className="rounded p-2 hover:bg-gray-100"
                    >
                      <Pencil size={15} />
                    </Link>
                    <button
                      aria-label={`Delete ${w.title}`}
                      onClick={() => remove(w)}
                      className="rounded p-2 text-red-700 hover:bg-red-50"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {listed.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="p-12 text-center text-sm text-gray-500"
                >
                  {weapons.length === 0
                    ? "No weapons yet. Add your first product to start the catalog."
                    : "No weapons match those filters."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
