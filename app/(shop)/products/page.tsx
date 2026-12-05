import ProductCard from "@/components/ProductCard";

import { products } from "@/lib/products";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import golbal from "@/app/globals.css";

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-[#121212]">
      <main className="container mx-auto py-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <p className=""> BAZAR AFGHAN</p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <p className="mt-4 max-w-xl">
            {" "}
            Find Quality Products from local Afghan Sellers
          </p>
        </div>

        <section className="container-main py-16">
          <div>
            {" "}
            <h2 className="section-title">  All Products  </h2>
            <p className="mt-3 text-gray-500">  Discover items from Afghan Sellers</p>
          </div>

          <span className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.length} Products
          </span>
          <div>
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
