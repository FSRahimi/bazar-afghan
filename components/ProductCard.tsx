
import Image from "next/image";
import Link from "next/link";

import type { Product } from "@/lib/products";
import { formatPrice } from "@/lib/products";

export default function ProductCard({
  product,
}: {
  product: Product;
}) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">

      {/* IMAGE */}
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-square overflow-hidden bg-gray-100"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, 50vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </Link>

      {/* DETAILS */}
      <div className="space-y-3 p-5">
        <p className="text-sm font-semibold text-primary">
          {product.category}
        </p>

        <h2 className="text-lg font-bold text-brand">
          {product.name}
        </h2>

        <p className="text-sm text-gray-500">
          Seller: {product.seller}
        </p>

        <p className="text-xl font-black text-brand">
          {formatPrice(product.price)}
        </p>

        <Link
          href={`/products/${product.slug}`}
          className="btn-primary w-full"
        >
          View Details →
        </Link>
      </div>
    </article>
  );
}
