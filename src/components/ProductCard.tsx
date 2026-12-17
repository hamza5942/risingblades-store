import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/store";
export default function ProductCard({ product }: { product: Product }) {
  const discount = product.originalPrice > 0 ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;
  return (
    <Link href={`/product/${product.slug}`} className="group block min-w-0" data-reveal>
      <div className="product-card-frame relative aspect-square overflow-hidden rounded-lg bg-[#f4f2ee]">
        <Image
          src={product.images[0]}
          alt={product.title}
          fill
          sizes="(max-width: 760px) 50vw, (max-width: 1050px) 33vw, 25vw"
          unoptimized
          className="object-cover transition duration-500 group-hover:scale-[1.04]"
        />
        {(product.bestSeller || product.featured || product.onSale) && <span className="absolute left-2 top-2 rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold">{product.bestSeller ? "Bestseller" : product.featured ? "Featured" : "On sale"}</span>}
      </div>
      <h3 className="mt-3 truncate px-2 text-center text-sm font-medium">{product.title}</h3>
      <div className="mt-1 flex flex-wrap items-baseline justify-center gap-x-2 px-2 text-xs">
        <span className="font-semibold text-[#156f3c]">
          USD {product.price.toFixed(2)}
        </span>
        {product.originalPrice > product.price && <span className="text-gray-500 line-through">
          USD {product.originalPrice.toFixed(2)}
        </span>}
        {product.onSale && <span className="text-[#156f3c]">({discount}% off)</span>}
      </div>
    </Link>
  );
}
