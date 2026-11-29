
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BazarAfghan | Online Marketplace",
  description:
    "Discover and shop products from Afghan sellers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
