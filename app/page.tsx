
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-orange-600 px-6 py-20 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 font-semibold">
            Welcome to BazarAfghan
          </p>

          <h1 className="max-w-3xl text-4xl font-black md:text-6xl">
            Discover Amazing Afghan Products
          </h1>

          <p className="mt-5 max-w-xl text-lg text-orange-100">
            Shop handmade crafts, fashion, electronics
            and more from local Afghan sellers.
          </p>
        </div>
      </section>

      {/* Featured Products */}
      <main className="mx-auto max-w-6xl px-6 py-14">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            Featured Products
          </h2>

          <p className="mt-2 text-gray-600">
            Explore products from Afghan sellers.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </main>

      <footer className="border-t bg-white p-6 text-center text-sm text-gray-500">
        © 2026 BazarAfghan. All rights reserved.
      </footer>
    </div>
  );
}
