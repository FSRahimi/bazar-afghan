
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BazarAfghan | Online Marketplace",
  description:
    "Discover Afghan products and support local sellers.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
