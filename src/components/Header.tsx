"use client";
import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  Search,
  ShoppingBag,
  UserRound,
  ChevronDown,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
export default function Header() {
  const { cartItems, wishlist, setCartOpen, categories } = useStore();
  const count = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  return (
    <header className="bg-white border-b border-[#eee]" data-reveal>
      <div className="page-wrap flex h-[72px] items-center gap-4 max-sm:h-auto max-sm:min-h-[62px] max-sm:flex-wrap max-sm:gap-x-2 max-sm:gap-y-0 max-sm:py-2">
        <Link
          href="/"
          aria-label="Rising Blades home"
          className="flex shrink-0 items-center gap-2"
        >
          <Image
            src="/rising-blades-brand-refresh.png"
            alt=""
            width={64}
            height={64}
            className="h-[60px] w-[60px] object-contain max-sm:h-[44px] max-sm:w-[44px]"
          />
          <span className="serif text-base font-semibold tracking-[.08em] max-sm:text-[11px]">
            RISING BLADES
          </span>
        </Link>
        <details className="group relative hidden md:block">
          <summary className="flex cursor-pointer list-none items-center gap-2 rounded-full px-3 py-2 text-sm hover:bg-stone-100"><ChevronDown size={16}/>Categories</summary>
          <div className="absolute left-0 top-full z-30 mt-2 min-w-56 rounded-xl border border-[#e5e5e5] bg-white p-2 shadow-lg">
            {categories.length ? categories.map(category=><Link key={category.id} href={`/?category=${category.slug}#catalog`} className="block rounded-lg px-3 py-2 text-sm hover:bg-[#f4f2ee]">{category.name}<span className="float-right text-xs text-gray-500">{category.count??0}</span></Link>) : <p className="px-3 py-2 text-xs text-gray-500">No categories available yet.</p>}
          </div>
        </details>
        <form
          action="/"
          className="flex h-11 min-w-0 flex-1 overflow-hidden rounded-full border border-[#bdbdbd] bg-white focus-within:ring-2 focus-within:ring-[#6e0202] max-sm:order-3 max-sm:h-9 max-sm:basis-full"
        >
          <input
            name="q"
            placeholder="Search for anything"
            className="min-w-0 flex-1 bg-transparent px-5 text-sm outline-none max-sm:px-4"
          />
          <button
            aria-label="Search"
            className="m-1 grid w-10 place-items-center rounded-full bg-[#222] text-white"
          >
            <Search size={17} />
          </button>
        </form>
        <div className="ml-auto flex shrink-0 items-center gap-4 max-sm:gap-3">
          <a href="#" className="hidden items-center gap-1 text-xs md:flex">
            <UserRound size={19} />
            Sign in
          </a>
          <Link href="/#saved" className="relative" aria-label="Wishlist">
            <Heart size={21} />
            {wishlist.length > 0 && (
              <b className="absolute -right-2 -top-2 rounded-full bg-[#6e0202] px-1.5 text-[10px] text-white">
                {wishlist.length}
              </b>
            )}
          </Link>
          <button
            className="relative"
            aria-label="Open basket"
            onClick={() => setCartOpen(true)}
          >
            <ShoppingBag size={21} />
            {count > 0 && (
              <b className="absolute -right-2 -top-2 rounded-full bg-[#6e0202] px-1.5 text-[10px] text-white">
                {count}
              </b>
            )}
          </button>
          <Link href="/admin/login" className="rounded-full border border-[#b68a43]/70 bg-[#24201c] px-4 py-2 text-xs font-semibold text-white transition hover:border-[#d1aa69] hover:bg-[#6e0202] max-sm:px-3 max-sm:py-2">
            Admin
          </Link>
        </div>
      </div>
      {categories.length > 0 && (
        <nav aria-label="Shop categories" className="page-wrap flex h-9 items-center justify-start gap-2 overflow-x-auto text-xs sm:justify-center">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/?category=${encodeURIComponent(category.slug)}#catalog`}
              className="whitespace-nowrap rounded-full border border-[#e8e3dc] bg-[#F4F2EE] px-3 py-1.5 text-[11px] font-medium text-[#4b4038] transition-colors hover:border-[#6E0202]/30 hover:bg-[#eee9e2] hover:text-[#6E0202]"
            >
              {category.name}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
