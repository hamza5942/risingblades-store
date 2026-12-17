"use client";
import { useState } from "react";
import { Heart, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import { useStore } from "@/context/StoreContext";
import type { Product } from "@/types/store";

export default function ProductGalleryZoom({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const { wishlist, toggleWishlist } = useStore();
  const move = (delta: number) =>
    setActive((active + delta + product.images.length) % product.images.length);
  const changePointer = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setOrigin(
      `${((event.clientX - rect.left) / rect.width) * 100}% ${((event.clientY - rect.top) / rect.height) * 100}%`,
    );
  };
  return (
    <div className="product-gallery-layout">
      <div className="thumb-rail">
        {product.images.map((src, i) => (
          <button
            key={src + i}
            onClick={() => setActive(i)}
            aria-label={`View photo ${i + 1}`}
            className={`aspect-square shrink-0 overflow-hidden rounded-md border-2 ${active === i ? "border-[#222]" : "border-transparent"}`}
          >
            <img
              src={src}
              alt={`${product.title} view ${i + 1}`}
              className="h-full w-full object-cover"
            />
          </button>
        ))}
      </div>
      <div>
        <div
          className="gallery-main group"
          onMouseEnter={() => setZoom(true)}
          onMouseLeave={() => setZoom(false)}
          onMouseMove={changePointer}
          onClick={() => setOpen(true)}
          role="button"
          tabIndex={0}
          aria-label="Open product photos in fullscreen"
          onKeyDown={(e) => {
            if (e.key === "Enter") setOpen(true);
          }}
        >
          <img
            src={product.images[active]}
            alt={product.title}
            className="gallery-image cursor-zoom-in"
            style={{
              transform: zoom ? "scale(2.2)" : "scale(1)",
              transformOrigin: origin,
            }}
          />
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            aria-label="Add to wishlist"
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white shadow"
          >
            <Heart
              size={19}
              fill={wishlist.includes(product.id) ? "#6e0202" : "none"}
              color={wishlist.includes(product.id) ? "#6e0202" : "#222"}
            />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              move(-1);
            }}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/95 shadow"
          >
            <ChevronLeft />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              move(1);
            }}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/95 shadow"
          >
            <ChevronRight />
          </button>
          <span className="absolute bottom-3 right-3 rounded-full bg-white/90 p-2">
            <Expand size={15} />
          </span>
          <span className="absolute bottom-3 left-3 rounded-full bg-black/55 px-2 py-1 text-[10px] text-white">
            {active + 1} / {product.images.length}
          </span>
        </div>
        <div className="thumb-strip mt-3">
          {product.images.map((src, i) => (
            <button
              key={src + i}
              onClick={() => setActive(i)}
              className={`h-16 w-16 shrink-0 overflow-hidden rounded-md border-2 ${active === i ? "border-[#222]" : "border-transparent"}`}
            >
              <img
                src={src}
                alt={`Photo ${i + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>
      <Lightbox
        open={open}
        close={() => setOpen(false)}
        index={active}
        slides={product.images.map((src) => ({ src }))}
        plugins={[Zoom]}
        on={{ view: ({ index }) => setActive(index) }}
        carousel={{ finite: true }}
        zoom={{ maxZoomPixelRatio: 3 }}
      />
    </div>
  );
}
