"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="container-main flex min-h-[65vh] items-center justify-center py-16">
      <div className="max-w-xl text-center">
        <div className="text-5xl"> 👺</div>
        <h1 className="mt-6 text-5xl font-black text-primary">
          {" "}
          Something went wrong!
        </h1>
        <p className="mt-5 leading-8 text-gray-500">
          Sorry, we encountered an error while fetching the products. Please try
          again later.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button onClick={reset} className="btn-primary">
            Try Again
          </button>
        </div>
      </div>
    </main>
  );
}
