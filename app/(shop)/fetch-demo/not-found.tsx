import link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="container-main flex min-h-[65vh] items-center justify-center py-16">
      <div className="max-w-xl text-center">
        <div className="text-5xl"> 🕵️</div>
        <h1 className="mt-6 text-5xl font-black text-primary">
          {" "}
          Product Not Found
        </h1>
        <h2 className="mt-5 text-3xl font-bold text-brand"> 404 </h2>
        <p className="mt-5 leading-8 text-gray-500">
          Sorry, we could not find the product you are looking for.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <link href="/products" className="btn-primary">
            <button className="btn-primary">Back to Products</button>
          </link>
        </div>
      </div>
    </main>
  );
}
