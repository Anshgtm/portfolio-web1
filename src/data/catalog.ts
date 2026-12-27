export interface ClothingItem {
  id: string;
  name: string;
  category: "Outerwear" | "Knitwear & Tops" | "Trousers" | "Accessories";
  price: number;
  material: string;
  badge?: string;
  image: string;
  colors: { name: string; hex: string }[];
  sizes: string[];
}

export const CATEGORIES = [
  "All",
  "Outerwear",
  "Knitwear & Tops",
  "Trousers",
  "Accessories",
] as const;

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

const SIZE_DELTA: Record<string, number> = {
  XS: -100,
  S: 0,
  M: 100,
  L: 200,
  XL: 350,
  "28": -100,
  "30": 0,
  "32": 100,
  "34": 200,
  "One Size": 0,
};

export function getPriceForSize(basePrice: number, size: string): number {
  const delta = SIZE_DELTA[size] ?? 0;
  return Math.max(499, basePrice + delta);
}

export const PRODUCTS: ClothingItem[] = [
  {
    id: "solen-trench",
    name: "Atelier Double-Breasted Wool Trench",
    category: "Outerwear",
    price: 8990,
    material: "100% Recycled Italian Virgin Wool",
    badge: "New Season",
    image: "/images/trench.jpg",
    colors: [
      { name: "Camel", hex: "#B89772" },
      { name: "Warm Stone", hex: "#D6D0C4" },
      { name: "Charcoal", hex: "#2D2C2A" },
    ],
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "solen-hoodie",
    name: "Heavyweight Organic Cotton Hoodie",
    category: "Knitwear & Tops",
    price: 2490,
    material: "480 GSM GOTS Organic Fleece",
    badge: "Best Seller",
    image: "/images/hoodie.jpg",
    colors: [
      { name: "Ecru", hex: "#EFECE6" },
      { name: "Ash Gray", hex: "#B5B3AE" },
      { name: "Ink", hex: "#1E1D1B" },
    ],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "solen-linen",
    name: "Relaxed Belgian Linen Shirt",
    category: "Knitwear & Tops",
    price: 2190,
    material: "100% Washed European Flax Linen",
    image: "/images/linen-shirt.jpg",
    colors: [
      { name: "Slate Blue", hex: "#6F8294" },
      { name: "Chalk", hex: "#F4F3EF" },
      { name: "Sage", hex: "#8B9587" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: "solen-trousers",
    name: "Wide-Leg Pleated Wool Trousers",
    category: "Trousers",
    price: 3490,
    material: "Merino Wool Twill Blend",
    badge: "Tailored Fit",
    image: "/images/trousers.jpg",
    colors: [
      { name: "Charcoal", hex: "#2F2E2C" },
      { name: "Sand", hex: "#CFC7B8" },
      { name: "Espresso", hex: "#433831" },
    ],
    sizes: ["28", "30", "32", "34"],
  },
  {
    id: "solen-knit-set",
    name: "Merino Knit & Structured Leather Tote",
    category: "Accessories",
    price: 6990,
    material: "Full-Grain Calfskin & Fine Merino",
    badge: "Limited Edit",
    image: "/images/accessories.jpg",
    colors: [
      { name: "Espresso", hex: "#3A2F29" },
      { name: "Oatmeal", hex: "#DED7CA" },
    ],
    sizes: ["One Size"],
  },
  {
    id: "solen-coat-stone",
    name: "Tailored Overshirt & Stone Trouser Set",
    category: "Outerwear",
    price: 7490,
    material: "Brushed Organic Cotton Twill",
    image: "/images/hero.jpg",
    colors: [
      { name: "Ivory", hex: "#EAE6DD" },
      { name: "Graphite", hex: "#4A4945" },
    ],
    sizes: ["S", "M", "L", "XL"],
  },
];

export const CATEGORY_CARDS = [
  {
    title: "Outerwear",
    subtitle: "Structured wool coats & transitional layers",
    count: "14 Pieces",
    image: "/images/trench.jpg",
    filter: "Outerwear" as const,
  },
  {
    title: "Everyday Knitwear",
    subtitle: "Heavyweight organic cotton & relaxed linen",
    count: "22 Pieces",
    image: "/images/linen-shirt.jpg",
    filter: "Knitwear & Tops" as const,
  },
  {
    title: "Tailored Trousers",
    subtitle: "Fluid wide-leg silhouettes built to move",
    count: "11 Pieces",
    image: "/images/trousers.jpg",
    filter: "Trousers" as const,
  },
  {
    title: "Leather & Objects",
    subtitle: "Carryalls, fine merino & sculpted frames",
    count: "9 Pieces",
    image: "/images/accessories.jpg",
    filter: "Accessories" as const,
  },
];

export const PRESS_QUOTES = [
  {
    source: "MONOCLE",
    quote: "Quiet, architectural tailoring that outlives every seasonal cycle.",
  },
  {
    source: "VOGUE",
    quote: "The off-white organic fleece alone sets a new benchmark for everyday luxury.",
  },
  {
    source: "WALLPAPER*",
    quote: "Minimalist proportions rendered in fabrics usually reserved for Paris ateliers.",
  },
  {
    source: "GQ",
    quote: "If your wardrobe only had ten garments, SOLEN makes the sharpest case for all ten.",
  },
  {
    source: "HIGHSNOBIETY",
    quote: "Tactile, restrained, and effortlessly wearable straight out of the garment bag.",
  },
];
