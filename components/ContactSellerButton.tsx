
"use client";

import { useRouter } from "next/navigation";

export default function ContactSellerButton() {
  const router = useRouter();

  function handleContact() {
    router.push("/contact");
  }

  return (
    <button
      type="button"
      onClick={handleContact}
      className="btn-primary w-full"
    >
      Contact Marketplace →
    </button>
  );
}
