
export interface Product {
  id: number;
  slug: string;
  name: string;
  category: string;
  price: number;
  image: string;
  seller: string;
  description: string;
}

export const products: Product[] = [
  {
    id: 1,
    slug: "afghan-carpet",
    name: "Afghan Handmade Carpet",
    category: "Handicrafts",
    price: 4500,
    image: "/images/carpet.jpg",
    seller: "Herat Crafts",
    description:
      "A beautiful handmade Afghan carpet created by local artisans.",
  },
  {
    id: 2,
    slug: "wireless-headphones",
    name: "Wireless Headphones",
    category: "Electronics",
    price: 1800,
    image: "/images/headphones.jpg",
    seller: "Kabul Tech",
    description:
      "Comfortable wireless headphones with high-quality sound.",
  },
  {
    id: 3,
    slug: "afghan-dress",
    name: "Traditional Afghan Dress",
    category: "Fashion",
    price: 2500,
    image: "/images/dress.jpg",
    seller: "Afghan Fashion",
    description:
      "Traditional Afghan dress with beautiful embroidery.",
  },
  {
    id: 4,
    slug: "wristwatch",
    name: "Modern Wristwatch",
    category: "Accessories",
    price: 1200,
    image: "/images/watch.jpg",
    seller: "Time Store",
    description:
      "A stylish wristwatch suitable for everyday use.",
  },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function formatPrice(price: number) {
  return `${price.toLocaleString("en-US")} AFN`;
}
