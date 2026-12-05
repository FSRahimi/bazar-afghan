import Link from "next/link";


import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import golbal from "@/app/globals.css";

export default function AboutPage() {
  const values = [
    {
      icon: "🌐",
      title: "Global Reach",
      description: "Connecting Afghan sellers with buyers worldwide.",
    },
    {
      icon: "🤝",
      title: "Community Support",
      description: "Fostering a supportive community for Afghan entrepreneurs.",
    },
    {
      icon: "💡",
      title: "Innovation",
      description: "Encouraging creativity and innovation in Afghan products.",
    },
    {
      icon: "📦",
      title: "Quality Products",
      description: "Ensuring that buyers receive high-quality products from trusted sellers.",
    },
    {
      icon: "📈",
      title: "Business Growth",
      description: "Helping sellers expand their businesses and reach new markets.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-[#121212]">
      <main className="container mx-auto px-4 py-16">
        <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
          Bazar Afghan
        </p>

        <h1 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
          About Bazar Afghan
        </h1>
        <p className="mt-4 max-w-3xl text-gray-700 dark:text-gray-300">
          Bazar Afghan is an online marketplace dedicated to connecting buyers
          with local Afghan sellers. Our mission is to promote Afghan products,
          support local businesses, and provide a platform for sellers to
          showcase their unique offerings. We believe in the power of community
          and strive to create a space where buyers can discover high-quality
          products while supporting the livelihoods of Afghan entrepreneurs.
        </p>

        <section className="py-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Our Mission
          </h2>
          <p className="mt-3 text-gray-500">
            Supporting Afghan sellers and promoting local products
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-lg bg-white p-6 shadow-md dark:bg-[#1a1a1a]"
              >
                <span className="text-3xl" aria-hidden="true">
                  {value.icon}
                </span>
                <h3 className="mt-4 text-xl font-semibold text-gray-900 dark:text-white">
                  {value.title}
                </h3>
                <p className="mt-2 text-gray-700 dark:text-gray-300">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}