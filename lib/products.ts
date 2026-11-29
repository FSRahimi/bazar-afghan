
export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  emoji: string;
  seller: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Afghan Handmade Carpet",
    category: "Handicrafts",
    price: 4500,
    emoji: "🧶",
    seller: "Herat Crafts",
  },
  {
    id: 2,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 1800,
    emoji: "🎧",
    seller: "Kabul Tech",
  },
  {
    id: 3,
    name: "Traditional Afghan Dress",
    category: "Fashion",
    price: 2500,
    emoji: "👗",
    seller: "Afghan Fashion",
  },
  {
    id: 4,
    name: "Modern Wristwatch",
    category: "Accessories",
    price: 1200,
    emoji: "⌚",
    seller: "Time Store",
  },
];
