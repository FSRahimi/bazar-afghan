
import Link from "next/link";

export default function Navbar() {
  return (
    <>
      <div className="bg-brand py-2 text-center text-xs text-white">
        Discover Afghan Products · Support Local Sellers
      </div>

      <header className="sticky top-0 z-50 border-b bg-white shadow-sm">
        <nav className="container-main flex flex-wrap items-center justify-between gap-5 py-5">
          <Link
            href="/"
            className="text-2xl font-black text-brand"
          >
            Bazar<span className="text-primary">Afghan</span>
          </Link>

          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/"
              className="font-medium text-gray-600 hover:text-primary"
            >
              Home
            </Link>

            <Link
              href="/products"
              className="font-medium text-gray-600 hover:text-primary"
            >
              Products
            </Link>

            <Link
              href="/about"
              className="font-medium text-gray-600 hover:text-primary"
            >
              About
            </Link>

            <Link
              href="/contact"
              className="font-medium text-gray-600 hover:text-primary"
            >
              Contact
            </Link>
          </div>

          <Link
            href="/products"
            className="btn-primary"
          >
            Shop Now
          </Link>
        </nav>
      </header>
    </>
  );
}
