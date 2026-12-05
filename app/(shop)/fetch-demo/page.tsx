import Link from "next/link";

import { notFound } from "next/navigation";

interface ApiProduct {
  id: number;
  title: string;
  price: number;
  category: string;
}
interface ApiResponse {
  products: ApiProduct[];
}

export default async function FetchDemoPage() {
  const response = await fetch(
    "https://dummyjson.com/products?limit=10",
    //  { cache: "no-store" }

    { cache: "force-cache" },

    //   {next: { revalidate: 3600 }  }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }
  const data: ApiResponse = await response.json();

  if (data.products.length === 0) {
    notFound();
  }

  return (
    <main className="container-main py-16">
      <div className="mb-10">
        <p className="font-semibold text-primary">LIVE API DEMO</p>

        <h1 className="section-title mt-3">Products from API</h1>

        <p className="mt-3 text-gray-500">
          These products are loaded using async and await fetch().
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {data.products.map((product) => (
          <div key={product.id} className="panel">
            <p className="text-sm text-primary">{product.category}</p>

            <h2 className="mt-3 text-lg font-bold text-brand">
              {product.title}
            </h2>

            <p className="mt-4 text-xl font-bold text-primary">
              ${product.price}
            </p>
          </div>
        ))}
      </div>

      <Link href="/products" className="btn-primary mt-10">
        Back to BazarAfghan
      </Link>
    </main>
  );
}
