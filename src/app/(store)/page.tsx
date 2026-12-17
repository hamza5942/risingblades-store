"use client";
import { useEffect, useMemo, useState } from "react";
import { ChevronDown, SlidersHorizontal } from "lucide-react";
import HeroBanner from "@/components/HeroBanner";
import CrimsonShopBar from "@/components/CrimsonShopBar";
import ProductCard from "@/components/ProductCard";
import { useStore } from "@/context/StoreContext";

export default function Home() {
  const { products, categories, loaded } = useStore();
  const [category, setCategory] = useState("");
  const [onSale, setOnSale] = useState(false);
  const [sort, setSort] = useState("recent");
  const [query, setQuery] = useState("");
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setQuery(params.get("q") || "");
    const slug = params.get("category");
    if (slug) setCategory(categories.find((item) => item.slug === slug)?.id || "");
  }, [categories]);
  const listed = useMemo(() => {
    let values = products.filter(
      (p) =>
        (!category || p.categoryId === category) &&
        (!onSale || p.onSale) &&
        p.title.toLowerCase().includes(query.toLowerCase()),
    );
    if (sort === "low") values.sort((a, b) => a.price - b.price);
    if (sort === "high") values.sort((a, b) => b.price - a.price);
    return values;
  }, [products, category, onSale, sort, query]);
  const activeName = onSale
    ? "On sale"
    : categories.find((c) => c.id === category)?.name || "All weapons";
  return (
    <>
      <HeroBanner />
      <CrimsonShopBar />
      <section id="catalog" className="page-wrap py-10">
        <div className="mb-7 flex flex-col items-center gap-2 px-6 text-center">
          <div className="mx-auto max-w-3xl">
            <p className="text-[10px] uppercase tracking-[.2em] text-[#777]">
              The Rising Blades collection
            </p>
            <h1 className="serif mt-2 text-3xl">Find the blade with a story</h1>
          </div>
          <span className="text-xs text-gray-500">
            {products.length} weapons · {categories.length} categories
          </span>
        </div>
        <div className="catalog-layout grid grid-cols-[220px_minmax(0,1fr)] gap-9">
          <aside className="sidebar-desktop sticky top-5 h-fit">
            <h2 className="mb-4 text-sm font-semibold">Categories</h2>
            <ul className="space-y-1">
              <li>
                <button
                  onClick={() => {
                    setCategory("");
                    setOnSale(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-md px-2 py-2.5 text-left text-sm hover:bg-[#f7f6f4] ${!category && !onSale ? "font-semibold" : "text-[#555]"}`}
                >
                  <span>All weapons</span>
                  <span className="text-xs text-gray-500">
                    {products.length}
                  </span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCategory("");
                    setOnSale(true);
                  }}
                  className={`flex w-full items-center justify-between rounded-md px-2 py-2.5 text-left text-sm hover:bg-[#f7f6f4] ${onSale ? "font-semibold" : "text-[#555]"}`}
                >
                  <span>On sale</span>
                  <span className="text-xs text-gray-500">
                    {products.filter((p) => p.onSale).length}
                  </span>
                </button>
              </li>
              {categories.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      setCategory(item.id);
                      setOnSale(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-md px-2 py-2.5 text-left text-sm hover:bg-[#f7f6f4] ${category === item.id ? "font-semibold" : "text-[#555]"}`}
                  >
                    <span>{item.name}</span>
                    <span className="text-xs text-gray-500">
                      {item.count || 0}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <a
              href="mailto:hello@risingblades.store?subject=Custom%20Order"
              className="mt-6 block rounded-full bg-[#222] px-4 py-3 text-center text-xs font-semibold text-white hover:bg-[#333]"
            >
              Request Custom Order
            </a>
            <a
              href="mailto:hello@risingblades.store"
              className="mt-2 block rounded-full border border-[#bbb] px-4 py-3 text-center text-xs font-semibold"
            >
              Contact shop owner
            </a>
          </aside>
          <div className="min-w-0">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="text-center">
                <h2 className="serif text-2xl">{activeName}</h2>
                <p className="mt-1 text-xs text-gray-500">
                  {listed.length} weapons
                </p>
              </div>
              <div className="flex items-center gap-2">
                <label className="hidden items-center gap-1 text-xs text-gray-600 sm:flex">
                  <SlidersHorizontal size={14} />
                  Sort:
                </label>
                <div className="relative">
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="appearance-none rounded-full border border-[#ddd] bg-white py-2 pl-3 pr-8 text-xs"
                  >
                    <option value="recent">Most Recent</option>
                    <option value="low">Price: Low to High</option>
                    <option value="high">Price: High to Low</option>
                  </select>
                  <ChevronDown
                    size={13}
                    className="pointer-events-none absolute right-3 top-2.5"
                  />
                </div>
              </div>
            </div>
            <div className="mb-5 flex gap-2 overflow-x-auto pb-1 md:hidden">
              <button
                onClick={() => {
                  setCategory("");
                  setOnSale(false);
                }}
                className={`shrink-0 rounded-full border px-3 py-2 text-xs ${!category && !onSale ? "border-[#222] bg-[#222] text-white" : "border-[#ddd]"}`}
              >
                All
              </button>
              <button
                onClick={() => {
                  setCategory("");
                  setOnSale(true);
                }}
                className={`shrink-0 rounded-full border px-3 py-2 text-xs ${onSale ? "border-[#222] bg-[#222] text-white" : "border-[#ddd]"}`}
              >
                On sale
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    setCategory(c.id);
                    setOnSale(false);
                  }}
                  className={`shrink-0 rounded-full border px-3 py-2 text-xs ${category === c.id ? "border-[#222] bg-[#222] text-white" : "border-[#ddd]"}`}
                >
                  {c.name}
                </button>
              ))}
            </div>
            {!loaded ? (
              <p className="py-16 text-center text-sm text-gray-500">
                Loading the collection…
              </p>
            ) : (
              <>
                <div className="product-grid">
                  {listed.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
                {listed.length === 0 && (
                  <div className="rounded-xl border border-dashed border-[#ddd] py-16 text-center">
                    <h3 className="serif text-xl">
                      {products.length === 0
                        ? "The collection is being prepared"
                        : "No weapons found"}
                    </h3>
                    <p className="mt-2 text-sm text-gray-500">
                      {products.length === 0
                        ? "Please check back soon for new arrivals."
                        : "Try another category or search term."}
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>
      <section
        id="story"
        className="page-wrap grid gap-4 border-t border-[#eee] py-12 md:grid-cols-2"
      >
        <div className="mx-auto max-w-2xl px-6 text-center">
          <p className="text-[10px] uppercase tracking-[.2em] text-[#777]">
            Rising Blades
          </p>
          <h2 className="serif mt-3 text-3xl">Made to be passed down.</h2>
        </div>
        <p className="mx-auto max-w-xl px-6 text-center text-sm leading-7 text-[#666]">
          Every Rising Blades piece is chosen for its character, balance, and
          detail. From patterned steel to hand-finished grips, we believe the
          objects we keep should carry a story of their own.
        </p>
      </section>
      <div id="policies" className="sr-only">
        Worldwide shipping. Buyer protection. Returns accepted.
      </div>
    </>
  );
}
