import { products, formatPrice } from "@/lib/products";
import CounterButton from "@/components/CounterButton"; 


export default async function serverDemoPage() {
  const totalProducts = products.length;
  const firstProduct = products[0];

  console.log("Server Component is Running");
  
  return (
    <main className="container-main py-15">
      <h1 className="section-title"> Server Component</h1>

      <p className="mt-3 text-gary-500">
        {" "}
        Data is loaded on the next.js server
      </p>

      <div className="panel">
        <h2> Total Product</h2>
        <p> {totalProducts} </p>
           <div className="mt-8">
            <CounterButton/>
           </div>
        <div>
          <h2> First Product </h2>
          {firstProduct && (
            <>
              <p> {firstProduct.name}</p>
              <p> {formatPrice(firstProduct.price)}</p>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
