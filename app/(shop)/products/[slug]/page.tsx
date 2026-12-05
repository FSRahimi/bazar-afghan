
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import ContactSellerButton from "@/components/ContactSellerButton";
import {
  getProductBySlug,
  formatPrice,
} from "@/lib/products";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductPage({
  params,
}: ProductPageProps) {

  // Get slug from URL
  const { slug } = await params;

  // Find product
  const product = getProductBySlug(slug);

  // If product doesn't exist, show 404
  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-page">

      {/* BREADCRUMB */}
      <section className="border-b bg-white">
        <div className="container-main py-5 text-sm text-gray-500">
          <Link href="/">
            Home
          </Link>

          <span className="mx-2">/</span>

          <Link href="/products">
            Products
          </Link>

          <span className="mx-2">/</span>

          <span className="font-semibold text-brand">
            {product.name}
          </span>
        </div>
      </section>

      {/* PRODUCT DETAILS */}
      <section className="container-main grid gap-12 py-16 lg:grid-cols-2">

        {/* PRODUCT IMAGE */}
        <div className="relative aspect-square overflow-hidden rounded-3xl border bg-white">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* PRODUCT INFORMATION */}
        <div className="flex flex-col justify-center">

          <span className="w-fit rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-primary">
            {product.category}
          </span>

          <h1 className="mt-6 text-4xl font-black text-brand">
            {product.name}
          </h1>

          <p className="mt-5 text-3xl font-black text-primary">
            {formatPrice(product.price)}
          </p>

          <div className="my-8 border-t border-gray-200" />

          <h2 className="text-xl font-bold text-brand">
            Description
          </h2>

          <p className="mt-4 leading-8 text-gray-600">
            {product.description}
          </p>

          {/* SELLER INFORMATION */}
          <div className="mt-8 rounded-2xl border bg-white p-6">
            <p className="text-sm text-gray-500">
              Sold by
            </p>

            <h3 className="mt-2 font-bold text-brand">
              {product.seller}
            </h3>
          </div>

          {/* BUTTONS */}
          <div className="mt-8 max-w-sm space-y-3">
            <ContactSellerButton />

            <Link
              href="/products"
              className="btn-outline w-full"
            >
              ← Back to Products
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
