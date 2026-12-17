"use client";

import Link from "next/link";
import { useStore } from "@/context/StoreContext";

export default function HeroBanner() {
  const { bannerConfig } = useStore();
  if (!bannerConfig?.active || !bannerConfig.imageUrl) return null;

  // Bump cached Media URLs once so browsers discard the previously corrupted response.
  const imageUrl = bannerConfig.imageUrl.startsWith("/api/media/")
    ? `${bannerConfig.imageUrl}?v=2`
    : bannerConfig.imageUrl;

  return (
    <Link
      href={bannerConfig.targetUrl || "/"}
      className="relative block h-[240px] overflow-hidden bg-[#201914] sm:h-[340px] md:h-[440px]"
      data-reveal
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url("${imageUrl}")` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />
      <div className="page-wrap relative mx-auto flex h-full max-w-4xl flex-col items-center justify-center px-6 text-center text-white">
        {bannerConfig.headline && (
        <h1 className="serif max-w-2xl text-3xl leading-tight sm:text-4xl md:text-6xl">
            {bannerConfig.headline}
          </h1>
        )}
        {bannerConfig.subtext && (
          <p className="mt-4 max-w-xl text-sm text-white/85 md:text-base">
            {bannerConfig.subtext}
          </p>
        )}
        {bannerConfig.ctaText && (
          <span className="mt-7 w-fit border-b border-white pb-1 text-xs font-semibold uppercase tracking-[.16em]">
            {bannerConfig.ctaText}<span aria-hidden> →</span>
          </span>
        )}
      </div>
    </Link>
  );
}
