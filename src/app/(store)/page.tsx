"use client";
import { useEffect, useMemo, useState } from "react";
import {
  Anvil,
  ArrowUpRight,
  BadgeCheck,
  ChevronDown,
  Compass,
  Handshake,
  PackageCheck,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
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
      <section id="catalog" className="page-wrap py-10" data-reveal>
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
      <section id="story" className="scroll-mt-6 bg-[#f4f2ee] py-16 sm:py-20" data-reveal>
        <div className="page-wrap">
          <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-[0_24px_80px_-48px_rgba(34,24,20,.35)] lg:grid-cols-[1.05fr_.95fr]">
            <div className="relative flex min-h-[340px] flex-col justify-between overflow-hidden bg-[#24201c] p-8 text-white sm:p-12 lg:p-14">
              <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border border-[#b68a43]/25" />
              <div className="absolute -right-4 -top-12 h-52 w-52 rounded-full border border-[#b68a43]/25" />
              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[.2em] text-white/80">
                  <Anvil size={13} className="text-[#d2ae70]" /> The Rising Blades story
                </span>
                <h2 className="serif mt-8 max-w-xl text-4xl leading-[1.08] sm:text-5xl">
                  Made for the stories we keep.
                </h2>
              </div>
              <p className="relative mt-10 max-w-md text-sm leading-7 text-white/75">
                A blade can be more than an object. It can mark a milestone,
                bring a collection to life, or become an heirloom with a story
                of its own.
              </p>
            </div>

            <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-14">
              <p className="text-[10px] font-semibold uppercase tracking-[.22em] text-[#8b6c59]">
                A little about us
              </p>
              <h3 className="serif mt-4 text-3xl leading-tight text-[#26211e] sm:text-4xl">
                Character in every detail.
              </h3>
              <p className="mt-5 text-sm leading-7 text-[#69625d]">
                Rising Blades is a home for distinctive swords, knives, axes,
                and collectible pieces. We bring together designs chosen for
                their form, finish, and the feeling they leave with you.
              </p>
              <p className="mt-4 text-sm leading-7 text-[#69625d]">
                Whether you are choosing your first piece or adding to a
                collection, we want the experience to feel considered, clear,
                and personal.
              </p>
              <a
                href="mailto:hello@risingblades.store"
                className="mt-8 inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#6e0202] hover:gap-3"
              >
                Get to know the shop <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {[
              { icon: Compass, title: "Chosen with intention", text: "Distinctive shapes, finishes, and details worth a closer look." },
              { icon: BadgeCheck, title: "Details matter", text: "Clear product information helps you choose with confidence." },
              { icon: Handshake, title: "Here to help", text: "Questions about a piece? Reach out and talk with our team." },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl border border-[#e7e1da] bg-white/75 p-5 sm:p-6">
                <Icon size={19} strokeWidth={1.7} className="text-[#a77a35]" />
                <h4 className="mt-4 text-sm font-semibold text-[#292522]">{title}</h4>
                <p className="mt-2 text-xs leading-6 text-[#77706a]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="policies" className="scroll-mt-6 bg-white py-16 sm:py-20" data-reveal>
        <div className="page-wrap">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#f4f2ee] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[.2em] text-[#75675e]">
              The helpful details
            </span>
            <h2 className="serif mt-5 text-4xl text-[#26211e] sm:text-5xl">
              Shop with peace of mind.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#716a65]">
              A few things to know when choosing a piece from Rising Blades.
              Have a question? We are only an email away.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: PackageCheck, number: "01", title: "Careful packing", text: "Every order is prepared with care. Available delivery options and estimates are shown during checkout." },
              { icon: RotateCcw, number: "02", title: "Returns & exchanges", text: "Need help with an order? Contact us first and we will guide you through the next steps." },
              { icon: ShieldCheck, number: "03", title: "A considered choice", text: "Review each listing for materials, dimensions, photos, and other details before you order." },
              { icon: Handshake, number: "04", title: "Personal support", text: "For product or order questions, send us a note and include your order number if you have one." },
            ].map(({ icon: Icon, number, title, text }) => (
              <article key={number} className="group rounded-2xl border border-[#e9e5df] bg-[#fcfbf9] p-6 transition hover:-translate-y-1 hover:border-[#d4c5b9] hover:shadow-lg hover:shadow-[#382014]/5">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-[#24201c] text-[#d2ae70]">
                    <Icon size={19} strokeWidth={1.7} />
                  </span>
                  <span className="serif text-sm text-[#a77a35]">{number}</span>
                </div>
                <h3 className="serif mt-7 text-xl text-[#292522]">{title}</h3>
                <p className="mt-3 text-xs leading-6 text-[#756e68]">{text}</p>
              </article>
            ))}
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#f4f2ee] p-6 sm:flex-row sm:items-center sm:px-8">
            <div>
              <p className="text-sm font-semibold text-[#302a26]">Need a hand?</p>
              <p className="mt-1 text-xs leading-5 text-[#756e68]">We are happy to help with product questions or an existing order.</p>
            </div>
            <a
              href="mailto:hello@risingblades.store"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#24201c] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#6e0202]"
            >
              Contact the shop <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
