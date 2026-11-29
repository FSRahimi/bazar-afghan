
import type { Product } from "@/lib/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({
  product,
}: ProductCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="flex h-44 items-center justify-center bg-orange-50 text-7xl">
        <span role="img" aria-label={product.category}>
          {product.emoji}
        </span>
      </div>

      <div className="space-y-2 p-5">
        <p className="text-sm text-orange-600">
          {product.category}
        </p>

        <h3 className="text-lg font-bold text-gray-900">
          {product.name}
        </h3>

        <p className="text-sm text-gray-500">
          Seller: {product.seller}
        </p>

        <p className="text-xl font-bold text-gray-900">
          {product.price.toLocaleString()} AFN
        </p>
      </div>
    </article>
  );
}
