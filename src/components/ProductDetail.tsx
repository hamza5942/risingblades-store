"use client";
import { useState } from "react";
import {
  Check,
  ChevronDown,
  ShieldCheck,
  Truck,
  RefreshCw,
} from "lucide-react";
import Link from "next/link";
import ProductGalleryZoom from "@/components/ProductGalleryZoom";
import { useStore } from "@/context/StoreContext";
import type { Product } from "@/types/store";

export default function ProductDetail({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState("1");
  const [personalization, setPersonalization] = useState("");
  const [details, setDetails] = useState(true);
  const [shipping, setShipping] = useState(false);
  const { addToCart } = useStore();
  return (
    <div className="page-wrap pb-8 pt-5" data-reveal>
      <p className="mb-5 text-xs text-gray-500">
        <Link href="/">Homepage</Link>
        <span className="px-2">›</span>
        {product.category}
        <span className="px-2">›</span>
        <span className="text-[#222]">{product.title}</span>
      </p>
      <div className="product-detail-layout">
        <ProductGalleryZoom product={product} />
        <aside className="h-fit rounded-xl border border-[#e5e5e5] p-6">
          <h1 className="serif text-3xl leading-tight">{product.title}</h1>
          {product.stock <= 5 && <p className="mt-3 text-xs font-medium text-[#a61c1c]">Low in stock, only {product.stock} left</p>}
          <div className="mt-5 flex flex-wrap items-baseline gap-x-3">
            <span className="text-xl font-bold">
              Now USD {product.price.toFixed(2)}
            </span>
            {product.originalPrice > product.price && <span className="text-sm text-gray-500 line-through">
              USD {product.originalPrice.toFixed(2)}
            </span>}
          </div>
          {product.onSale && <p className="mt-2 text-sm font-medium text-[#156f3c]">{product.originalPrice>0?Math.round((1-product.price/product.originalPrice)*100):0}% off · Limited time offer</p>}
          <ul className="mt-6 space-y-3 border-y border-[#eee] py-5 text-xs">
            {[
              [ShieldCheck, "Buyer Protection included"],
              [Truck, "Express Worldwide Shipping (5–7 Days)"],
              [RefreshCw, "Returns & exchanges accepted"],
            ].map(([Icon, label]) => {
              const I = Icon as typeof Check;
              return (
                <li key={label as string} className="flex items-center gap-2">
                  <I size={16} className="text-[#555]" />
                  {label as string}
                </li>
              );
            })}
          </ul>
          <label className="mt-5 block text-xs font-semibold">
            Personalization / engraving{" "}
            <span className="font-normal text-gray-500">(optional)</span>
            <input
              maxLength={60}
              value={personalization}
              onChange={(e) => setPersonalization(e.target.value)}
              placeholder="Add a name or short message"
              className="mt-2 w-full rounded-lg border border-[#ddd] px-3 py-3 text-sm font-normal outline-none focus:border-[#777]"
            />
          </label>
          <label className="mt-4 block text-xs font-semibold">
            Quantity
          <select
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            disabled={product.stock===0}
              className="mt-2 block w-24 rounded-lg border border-[#ddd] px-3 py-2.5 text-sm"
            >
              {Array.from({ length: Math.min(10, product.stock) }, (_, i) => (
                <option key={i + 1}>{i + 1}</option>
              ))}
            </select>
          </label>
          <button
            disabled={product.stock===0}
            onClick={() =>
              addToCart(
                product.id,
                Number(quantity),
                personalization || undefined,
              )
            }
            className="mt-5 w-full rounded-full bg-[#222] py-4 text-sm font-semibold text-white hover:bg-[#333] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Add to basket
          </button>
          <p className="mt-3 text-center text-[11px] text-gray-500">
            <Check size={13} className="mr-1 inline" />
            Secure checkout · Ships with care
          </p>
        </aside>
      </div>
      <section className="mt-10 max-w-3xl">
        <h2 className="serif mt-3 text-2xl">The details</h2>
        <p className="mt-3 text-sm leading-7 text-[#555]">
          {product.description} Each piece is carefully inspected and securely
          packed before it begins its journey to you.
        </p>
        <button
          className="mt-6 flex w-full items-center justify-between border-y border-[#e5e5e5] py-4 text-left text-sm font-semibold"
          onClick={() => setDetails(!details)}
        >
          Item Details &amp; Specs{" "}
          <ChevronDown size={17} className={details ? "rotate-180" : ""} />
        </button>
        {details && (
          <dl className="grid grid-cols-2 gap-4 py-4 text-xs">
            {Object.entries({
              "Overall length": product.specs.overallLength,
              "Blade length": product.specs.bladeLength,
              "Steel type": product.specs.steelType,
              "HRC hardness": product.specs.hardness,
              "Handle material": product.specs.handleMaterial,
              "Sheath material": product.specs.sheathMaterial,
            }).map(([k, v]) => (
              <div key={k}>
                <dt className="text-gray-500">{k}</dt>
                <dd className="mt-1 font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        )}
        <button
          className="flex w-full items-center justify-between border-y border-[#e5e5e5] py-4 text-left text-sm font-semibold"
          onClick={() => setShipping(!shipping)}
        >
          Shipping &amp; Policies{" "}
          <ChevronDown size={17} className={shipping ? "rotate-180" : ""} />
        </button>
        {shipping && (
          <p className="py-4 text-xs leading-6 text-gray-600">
            Express worldwide shipping typically arrives in 5–7 business days.
            Returns and exchanges accepted within 30 days. Buyer protection
            included.
          </p>
        )}
      </section>
    </div>
  );
}
