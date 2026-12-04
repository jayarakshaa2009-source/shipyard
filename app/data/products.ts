// app/data/products.ts
export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  emoji: string;
  accent: string;
  description: string;
  specs: string[];
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Everyday running sneakers built for long miles.",
    price: 129,
    category: "Sneakers",
    emoji: "👟",
    accent: "#6c8cff",
    description:
      "A lightweight daily trainer with a springy foam midsole and a breathable knit upper.",
    specs: ["Knit upper", "Foam midsole", "320g per shoe", "Unisex sizing"],
  },
  {
    id: "trail-blazer",
    name: "Trail Blazer",
    tagline: "Grippy off-road shoes for rough terrain.",
    price: 149,
    category: "Sneakers",
    emoji: "🥾",
    accent: "#4da674",
    description:
      "All-terrain trail shoes with aggressive lugs and a reinforced toe cap.",
    specs: ["Deep lug outsole", "Reinforced toe", "Water-resistant", "Trail cushion"],
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Wireless earbuds with deep, clean bass.",
    price: 89,
    category: "Audio",
    emoji: "🎧",
    accent: "#a06cff",
    description:
      "Compact earbuds with active noise cancellation and an eight-hour battery.",
    specs: ["Active noise cancel", "8h battery", "USB-C case", "IPX4 sweatproof"],
  },
  {
    id: "echo-speaker",
    name: "Echo Speaker",
    tagline: "A pocket speaker that fills a room.",
    price: 59,
    category: "Audio",
    emoji: "🔊",
    accent: "#ff7a59",
    description:
      "Portable wireless speaker delivering punchy sound in a compact body.",
    specs: ["360-degree sound", "12h playtime", "Bluetooth 5.3", "USB-C charging"],
  },
  {
    id: "time-keeper",
    name: "Time Keeper",
    tagline: "A smartwatch that tracks everything.",
    price: 199,
    category: "Wearables",
    emoji: "⌚",
    accent: "#3b82f6",
    description:
      "Everyday smartwatch with workout tracking, heart monitoring, and crisp notifications.",
    specs: ["AMOLED display", "Heart & sleep tracking", "5 ATM water rating", "5-day battery"],
  },
  {
    id: "focus-band",
    name: "Focus Band",
    tagline: "A minimalist fitness tracker.",
    price: 69,
    category: "Wearables",
    emoji: "📿",
    accent: "#10b981",
    description:
      "Slim lightweight band for all-day activity, sleep insights, and battery longevity.",
    specs: ["Lightweight strap", "Sleep & step tracking", "7-day battery", "Water-resistant"],
  },
  {
    id: "power-brick",
    name: "Power Brick",
    tagline: "A fast charger for every device.",
    price: 49,
    category: "Gadgets",
    emoji: "🔋",
    accent: "#f59e0b",
    description:
      "Compact high-output charger with foldable prongs for laptops, phones, and earbuds.",
    specs: ["65W USB-C PD", "Foldable prongs", "GaN compact build", "Overheat protection"],
  },
  {
    id: "clip-cam",
    name: "Clip Cam",
    tagline: "A tiny action camera for any adventure.",
    price: 119,
    category: "Gadgets",
    emoji: "📷",
    accent: "#ec4899",
    description:
      "Pocket-sized clip camera built for hands-free POV shots on trails and trips.",
    specs: ["Compact clip mount", "Stabilized video", "USB-C fast charge", "Weather-ready"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
