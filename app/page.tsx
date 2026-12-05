import Navbar from "@/components/Navbar";
import ProductList from "@/components/ProductCard";
import {products} from "@/lib/products";
import Footer from "@/components/Footer";
import Link from "next/link";




export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-[#121212]">

      <Navbar />
      <section className="container mx-auto py-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <p className="text-lg font-medium text-gray-900 dark:text-white">Welcome To Bazar Afghan</p>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Discover and Shop Products from Afghan Sellers</h1>
          <p className="text-gray-700 dark:text-gray-300">Explore a wide range of products, from traditional handicrafts to modern electronics, all sourced from Afghan sellers. Support local businesses and find unique items that you won't find anywhere else.</p>
        </div>
      </section>
      <main className="container mx-auto py-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Feature Products</h2>
          <p className="text-gray-700 dark:text-gray-300">
            Check out some of our featured products below. Click on any product to learn more and make a purchase.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductList key={product.id} product={product} />
          ))}
        </div>
      </main>
      <Footer/>
     
    </div>
  );
}