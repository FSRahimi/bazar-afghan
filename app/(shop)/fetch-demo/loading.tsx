export default function Loading() {
  return (
    <main className="container-main py-16">
     <div className="mb-10">
        <div  className="h-9 w-64 animate-pulse rounded-lg bg-gary-200"/>
          <div  className="h-6 w-48  max-w-80 animate-pulse rounded-lg bg-gary-200 mt-4"/>
     </div>

     <div className="grid gap-6 md:grid-cols-3">
        {[1,2,3,4,5,6].map((item) => (
          <div key={item} className="panel">
            <div  className="h-6 w-32 animate-pulse rounded-lg bg-gary-200"/>
            <div  className="h-6 w-48 animate-pulse rounded-lg bg-gary-200 mt-4"/>
            <div  className="h-6 w-32 animate-pulse rounded-lg bg-gary-200 mt-4"/>
          </div>

        ))}
      </div>
    </main>
  );
}
   