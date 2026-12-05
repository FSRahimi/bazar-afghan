import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-brand text-white py-10">
            <div className="container-main">
                <div className="flex flex-col items-center gap-4">
                    <Link
                        href="/"
                        className="text-2xl font-black text-white"
                    >
                        Bazar<span className="text-primary">Afghan</span>
                    </Link>
                    <Link
                        href="/"
                        className="text-sm text-gray-300 hover:text-white"
                    >
                        Home
                    </Link>
                    <Link
                        href="/products"
                        className="text-sm text-gray-300 hover:text-white"
                    >
                        Products
                    </Link>
                            
                    <Link
                        href="/about"
                        className="text-sm text-gray-300 hover:text-white"
                    >
                        About
                    </Link>
                    <Link
                        href="/contact"
                        className="text-sm text-gray-300 hover:text-white"
                    >
                        Contact
                    </Link>
                    <p className="text-center text-sm text-gray-300">
                        © BazarAfghan. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
