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
    id: "trail-watch",
    name: "Trail Watch",
    tagline: "A rugged watch for routes beyond the pavement.",
    price: 199,
    category: "Wearables",
    emoji: "⌚",
    accent: "#35b77a",
    description:
      "A durable outdoor watch with GPS navigation and continuous activity tracking.",
    specs: ["Built-in GPS", "14-day battery", "Water resistant", "Route tracking"],
  },
  {
    id: "nova-speaker",
    name: "Nova Speaker",
    tagline: "Room-filling sound in a compact travel speaker.",
    price: 69,
    category: "Audio",
    emoji: "🔊",
    accent: "#ef6f91",
    description:
      "A portable wireless speaker tuned for clear vocals and balanced bass.",
    specs: ["Bluetooth 5.3", "12h battery", "Stereo pairing", "Splash resistant"],
  },
  {
    id: "city-pack",
    name: "City Pack",
    tagline: "A streamlined pack for workdays and weekends.",
    price: 79,
    category: "Gadgets",
    emoji: "🎒",
    accent: "#f0a85c",
    description:
      "A weather-resistant everyday backpack with a padded laptop sleeve.",
    specs: ["18L capacity", "Laptop sleeve", "Recycled fabric", "Water resistant"],
  },
  {
    id: "focus-glasses",
    name: "Focus Glasses",
    tagline: "Lightweight smart glasses for connected days.",
    price: 149,
    category: "Wearables",
    emoji: "👓",
    accent: "#50b6bd",
    description:
      "Minimal smart glasses with open-ear audio and touch controls.",
    specs: ["Open-ear audio", "Touch controls", "Voice assistant", "UV400 lenses"],
  },
  {
    id: "dash-charge",
    name: "Dash Charge",
    tagline: "A pocket-sized fast charger for every device.",
    price: 49,
    category: "Gadgets",
    emoji: "⚡",
    accent: "#d8a33d",
    description:
      "A compact GaN wall charger with two ports and universal compatibility.",
    specs: ["65W USB-C", "Dual port", "GaN technology", "Foldable plug"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
