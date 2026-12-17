"use client";

import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function CrimsonShopBar() {
  const { products } = useStore();

  return (
    <section className="shopbar" data-reveal>
      <div className="page-wrap">
        <div className="flex flex-wrap items-center gap-4 py-5">
          <Image
            src="/rising-blades-brand-refresh.png"
            alt="Rising Blades"
            width={88}
            height={88}
            className="shopbar-logo"
          />
          <div className="min-w-0 flex-1">
            <h2 className="text-lg font-bold tracking-[.08em]">RISING BLADES</h2>
            <p className="mt-1 text-xs text-white/75">Direct USA Export · DDP Shipping</p>
            <p className="mt-2 text-xs text-white/85">
              {products.length} weapons in the collection
            </p>
          </div>
          <div className="flex gap-2">
            <Link
              href="mailto:hello@risingblades.store"
              className="rounded-full border border-[#d2ae70]/80 px-5 py-2 text-xs font-medium transition hover:bg-[#d2ae70] hover:text-[#24201c] max-sm:px-3"
            >
              Contact
            </Link>
            <Link
              href="#catalog"
              className="rounded-full border border-[#d2ae70]/80 px-5 py-2 text-xs font-medium transition hover:bg-[#d2ae70] hover:text-[#24201c] max-sm:px-3"
            >
              Follow
            </Link>
          </div>
        </div>

        <div className="flex min-h-12 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-white/20 py-2 sm:py-0">
          <nav className="flex gap-5 whitespace-nowrap text-xs sm:gap-7">
            <a className="border-b-2 border-[#d2ae70] py-3 font-semibold" href="#catalog">
              Items
            </a>
            <a className="py-3 text-white/75" href="#story">
              About
            </a>
            <a className="py-3 text-white/75" href="#policies">
              Shop Policies
            </a>
          </nav>
          <form
            action="/"
            className="mb-2 flex h-8 w-full max-w-64 overflow-hidden rounded-full bg-white text-[#222] sm:mb-0 sm:w-auto"
          >
            <input
              name="q"
              placeholder="Search all items"
              className="w-44 min-w-0 flex-1 bg-transparent px-3 text-xs outline-none"
            />
            <button aria-label="Search items" className="px-3">
              <Search size={15} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
