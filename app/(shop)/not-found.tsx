
import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="container-main flex min-h-[65vh] items-center justify-center py-16">
      <div className="max-w-xl text-center">

        <div className="text-7xl">📦</div>

        <h1 className="mt-6 text-7xl font-black text-primary">
          404
        </h1>

        <h2 className="mt-5 text-3xl font-bold text-brand">
          Product Not Found
        </h2>

        <p className="mt-5 leading-8 text-gray-500">
          Sorry, we couldn't find this product.
          It may have been removed or the URL
          may be incorrect.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/products" className="btn-primary">
            Explore Products
          </Link>

          <Link href="/" className="btn-outline">
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
