"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Image as ImageIcon,
  Layers3,
  Swords,
  Settings,
  LogOut,
} from "lucide-react";
const items = [
  ["Overview", "/admin", LayoutDashboard],
  ["Hero banner", "/admin/banner", ImageIcon],
  ["Categories", "/admin/categories", Layers3],
  ["Weapons", "/admin/weapons", Swords],
  ["Settings", "/admin/settings", Settings],
] as const;
export default function AdminSidebar({ email }: { email: string }) {
  const pathname = usePathname();
  const router = useRouter();
  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  }
  return (
    <aside className="flex w-full shrink-0 flex-col bg-[#6E0202] text-white md:sticky md:top-0 md:h-screen md:w-[260px]">
      <Link
        href="/admin"
        className="flex items-center gap-3 border-b border-white/15 px-5 py-5"
      >
        <Image
          src="/rising-blades-brand-refresh.png"
          alt="Rising Blades"
          width={64}
          height={64}
          className="h-14 w-14 rounded-lg bg-white object-contain"
        />
        <span className="serif text-base font-semibold tracking-wide">
          RISING BLADES
          <br />
          <small className="font-sans text-[10px] font-normal tracking-[.2em] text-white/60">
            ADMIN WORKSPACE
          </small>
        </span>
      </Link>
      <nav className="flex gap-1 overflow-x-auto p-3 md:flex-col">
        {items.map(([label, href, Icon]) => {
          const active =
            href === "/admin"
              ? pathname === "/admin"
              : pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              key={href}
              href={href}
              className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${active ? "bg-white text-[#6E0202] font-semibold" : "text-white/80 hover:bg-white/10 hover:text-white"}`}
            >
              <Icon size={18} />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto hidden border-t border-white/15 p-4 md:block">
        <p className="truncate text-xs text-white/60">{email}</p>
        <button
          onClick={logout}
          className="mt-3 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-white/80 hover:bg-white/10"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
      <button
        onClick={logout}
        className="flex items-center gap-2 px-5 pb-4 text-sm text-white/80 md:hidden"
      >
        <LogOut size={16} />
        Logout
      </button>
    </aside>
  );
}
