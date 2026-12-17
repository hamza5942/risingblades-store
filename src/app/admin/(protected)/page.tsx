import { connection } from "next/server";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  Boxes,
  Layers3,
  Percent,
  Image as ImageIcon,
} from "lucide-react";
import { connectDatabase } from "@/lib/db";
import { BannerModel, CategoryModel, WeaponModel } from "@/lib/models";
const tiles = [
  {
    label: "Total weapons",
    icon: Boxes,
    href: "/admin/weapons",
    tone: "text-[#6E0202]",
  },
  {
    label: "Total categories",
    icon: Layers3,
    href: "/admin/categories",
    tone: "text-[#303b4b]",
  },
  {
    label: "Active sale items",
    icon: Percent,
    href: "/admin/weapons",
    tone: "text-[#156f3c]",
  },
  {
    label: "Low stock alerts",
    icon: AlertTriangle,
    href: "/admin/weapons",
    tone: "text-[#a61c1c]",
  },
  {
    label: "Hero banner",
    icon: ImageIcon,
    href: "/admin/banner",
    tone: "text-[#8b5b1b]",
  },
];
export default async function AdminDashboard() {
  await connection();
  await connectDatabase();
  const [weapons, categories, onSale, lowStock, banner] = await Promise.all([
    WeaponModel.countDocuments(),
    CategoryModel.countDocuments(),
    WeaponModel.countDocuments({ onSale: true }),
    WeaponModel.countDocuments({ stock: { $lte: 5 } }),
    BannerModel.findOne().select("active").lean(),
  ]);
  const counts = [
    weapons,
    categories,
    onSale,
    lowStock,
    banner?.active ? "Active" : "Inactive",
  ];
  return (
    <div className="mx-auto max-w-7xl">
      <p className="text-[10px] uppercase tracking-[.2em] text-gray-500">
        Rising Blades management
      </p>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="serif text-3xl">Dashboard overview</h1>
          <p className="mt-2 text-sm text-gray-500">
            A live summary of your catalog and storefront setup.
          </p>
        </div>
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-2 rounded-full border bg-white px-4 py-2.5 text-xs font-semibold"
        >
          View storefront <ArrowUpRight size={15} />
        </Link>
      </div>
      <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {tiles.map((tile, i) => {
          const Icon = tile.icon;
          return (
            <Link
              href={tile.href}
              key={tile.label}
              className="rounded-xl border border-[#e5e5e5] bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-sm"
            >
              <div className="flex items-center justify-between">
                <Icon className={tile.tone} size={19} />
                <ArrowUpRight size={14} className="text-gray-400" />
              </div>
              <p className="mt-7 text-xs text-gray-500">{tile.label}</p>
              <p className="serif mt-1 text-3xl">{counts[i]}</p>
            </Link>
          );
        })}
      </div>
      <section className="mt-7 rounded-xl border bg-white p-6">
        <h2 className="serif text-xl">Getting started</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500">
          Set up categories, add product listings, and publish a banner. The
          storefront reads from the same database and displays an empty state
          until you add live catalog records.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            className="rounded-full bg-[#222] px-5 py-3 text-xs font-semibold text-white hover:bg-[#333]"
            href="/admin/categories"
          >
            Manage categories
          </Link>
          <Link
            className="rounded-full border px-5 py-3 text-xs font-semibold"
            href="/admin/weapons/new"
          >
            Add a weapon
          </Link>
          <Link
            className="rounded-full border px-5 py-3 text-xs font-semibold"
            href="/admin/banner"
          >
            Set up banner
          </Link>
        </div>
      </section>
    </div>
  );
}
