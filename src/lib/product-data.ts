import type { ProductCategory, ProductSpec, ProductReview } from "@/types";
export type { ProductSpec, ProductReview };
export interface ProductDetail {
  id: string;
  priceUsd: number;
  categoryKey: ProductCategory;
  subcategoryKey: string;
  images: string[];
  specs: ProductSpec[];
  reviews: ProductReview[];
  relatedIds: string[];
}
export const CATEGORY_KEYS: ProductCategory[] = [
  "figurines",
  "rockingDecor",
  "wallHooks",
  "jewelryStands",
  "vases",
  "decor",
];
export const SUBCATEGORY_MAP = Object.fromEntries(
  CATEGORY_KEYS.map((key) => [key, ["collection"]])
) as Record<ProductCategory, string[]>;
// Prices use the existing USD-based cart contract (42,000 toman per USD).
export const PRODUCTS: ProductDetail[] = [
  {
    id: "rocking-horse-gift",
    priceUsd: 23.80952380952381,
    categoryKey: "rockingDecor",
    subcategoryKey: "collection",
    images: [
      "/images/products-transparent/rocking-horse-gift/IMG_0632.webp",
      "/images/products-transparent/rocking-horse-gift/IMG_0633.webp",
      "/images/products-transparent/rocking-horse-gift/IMG_0635.webp",
      "/images/products-transparent/rocking-horse-gift/IMG_0636.webp",
      "/images/products-transparent/rocking-horse-gift/IMG_0640.webp",
    ],
    specs: [],
    reviews: [],
    relatedIds: ["rocking-horse-tree", "rocking-horse-pole", "rocking-deer"],
  },
  {
    id: "rocking-horse-tree",
    priceUsd: 23.80952380952381,
    categoryKey: "rockingDecor",
    subcategoryKey: "collection",
    images: [
      "/images/products-transparent/rocking-horse-tree/IMG_0459.webp",
      "/images/products-transparent/rocking-horse-tree/IMG_0460.webp",
      "/images/products-transparent/rocking-horse-tree/IMG_0461.webp",
      "/images/products-transparent/rocking-horse-tree/IMG_0462.webp",
      "/images/products-transparent/rocking-horse-tree/IMG_0463.webp",
    ],
    specs: [],
    reviews: [],
    relatedIds: ["rocking-horse-gift", "rocking-horse-pole", "rocking-deer"],
  },
  {
    id: "rocking-horse-pole",
    priceUsd: 23.80952380952381,
    categoryKey: "rockingDecor",
    subcategoryKey: "collection",
    images: [
      "/images/products-transparent/rocking-horse-pole/IMG_0464.webp",
      "/images/products-transparent/rocking-horse-pole/IMG_0465.webp",
      "/images/products-transparent/rocking-horse-pole/IMG_0466.webp",
      "/images/products-transparent/rocking-horse-pole/IMG_0467.webp",
      "/images/products-transparent/rocking-horse-pole/IMG_0468.webp",
    ],
    specs: [],
    reviews: [],
    relatedIds: ["rocking-horse-gift", "rocking-horse-tree", "rocking-deer"],
  },
  {
    id: "jewelry-stand-dark",
    priceUsd: 23.80952380952381,
    categoryKey: "jewelryStands",
    subcategoryKey: "collection",
    images: [
      "/images/products-transparent/jewelry-stand-dark/IMG_0442.webp",
      "/images/products-transparent/jewelry-stand-dark/IMG_0443.webp",
      "/images/products-transparent/jewelry-stand-dark/IMG_0446.webp",
    ],
    specs: [],
    reviews: [],
    relatedIds: ["jewelry-stand-rose"],
  },
  {
    id: "jewelry-stand-rose",
    priceUsd: 23.80952380952381,
    categoryKey: "jewelryStands",
    subcategoryKey: "collection",
    images: [
      "/images/products-transparent/jewelry-stand-rose/IMG_0449.webp",
      "/images/products-transparent/jewelry-stand-rose/IMG_0450.webp",
    ],
    specs: [],
    reviews: [],
    relatedIds: ["jewelry-stand-dark"],
  },
  {
    id: "snowy-pine-tree",
    priceUsd: 23.80952380952381,
    categoryKey: "decor",
    subcategoryKey: "collection",
    images: [
      "/images/products-transparent/snowy-pine-tree/IMG_0556.webp",
      "/images/products-transparent/snowy-pine-tree/IMG_0557.webp",
    ],
    specs: [],
    reviews: [],
    relatedIds: ["golden-butterflies", "green-scooter"],
  },
  {
    id: "golden-butterflies",
    priceUsd: 23.80952380952381,
    categoryKey: "decor",
    subcategoryKey: "collection",
    images: [
      "/images/products-transparent/golden-butterflies/IMG_0470.webp",
      "/images/products-transparent/golden-butterflies/IMG_0471.webp",
      "/images/products-transparent/golden-butterflies/IMG_0472.webp",
      "/images/products-transparent/golden-butterflies/IMG_0473.webp",
      "/images/products-transparent/golden-butterflies/IMG_0475.webp",
    ],
    specs: [],
    reviews: [],
    relatedIds: ["snowy-pine-tree", "green-scooter"],
  },
  {
    id: "giraffe-wall-hook",
    priceUsd: 23.80952380952381,
    categoryKey: "wallHooks",
    subcategoryKey: "collection",
    images: ["/images/products-transparent/giraffe-wall-hook/IMG_0494.webp"],
    specs: [],
    reviews: [],
    relatedIds: ["horse-wall-hook", "elephant-wall-hook", "ram-wall-hook"],
  },
  {
    id: "horse-wall-hook",
    priceUsd: 23.80952380952381,
    categoryKey: "wallHooks",
    subcategoryKey: "collection",
    images: [
      "/images/products-transparent/horse-wall-hook/IMG_0510.webp",
      "/images/products-transparent/horse-wall-hook/IMG_0512.webp",
      "/images/products-transparent/horse-wall-hook/IMG_0513.webp",
      "/images/products-transparent/horse-wall-hook/IMG_0515.webp",
    ],
    specs: [],
    reviews: [],
    relatedIds: ["giraffe-wall-hook", "elephant-wall-hook", "ram-wall-hook"],
  },
  {
    id: "elephant-wall-hook",
    priceUsd: 23.80952380952381,
    categoryKey: "wallHooks",
    subcategoryKey: "collection",
    images: [
      "/images/products-transparent/elephant-wall-hook/IMG_0534.webp",
      "/images/products-transparent/elephant-wall-hook/IMG_0537.webp",
    ],
    specs: [],
    reviews: [],
    relatedIds: ["giraffe-wall-hook", "horse-wall-hook", "ram-wall-hook"],
  },
  {
    id: "ram-wall-hook",
    priceUsd: 23.80952380952381,
    categoryKey: "wallHooks",
    subcategoryKey: "collection",
    images: [
      "/images/products-transparent/ram-wall-hook/IMG_0506.webp",
      "/images/products-transparent/ram-wall-hook/IMG_0507.webp",
      "/images/products-transparent/ram-wall-hook/IMG_0508.webp",
    ],
    specs: [],
    reviews: [],
    relatedIds: ["giraffe-wall-hook", "horse-wall-hook", "elephant-wall-hook"],
  },
  {
    id: "deer-wall-hook",
    priceUsd: 23.80952380952381,
    categoryKey: "wallHooks",
    subcategoryKey: "collection",
    images: [
      "/images/products-transparent/deer-wall-hook/IMG_0518.webp",
      "/images/products-transparent/deer-wall-hook/IMG_0519.webp",
      "/images/products-transparent/deer-wall-hook/IMG_0522.webp",
    ],
    specs: [],
    reviews: [],
    relatedIds: ["giraffe-wall-hook", "horse-wall-hook", "elephant-wall-hook"],
  },
  {
    id: "green-scooter",
    priceUsd: 23.80952380952381,
    categoryKey: "decor",
    subcategoryKey: "collection",
    images: [
      "/images/products-transparent/green-scooter/IMG_0543.webp",
      "/images/products-transparent/green-scooter/IMG_0544.webp",
      "/images/products-transparent/green-scooter/IMG_0545.webp",
      "/images/products-transparent/green-scooter/IMG_0546.webp",
      "/images/products-transparent/green-scooter/IMG_0547.webp",
      "/images/products-transparent/green-scooter/IMG_0549.webp",
      "/images/products-transparent/green-scooter/IMG_0551.webp",
    ],
    specs: [],
    reviews: [],
    relatedIds: ["snowy-pine-tree", "golden-butterflies"],
  },
  {
    id: "bear-yellow-sweater",
    priceUsd: 23.80952380952381,
    categoryKey: "figurines",
    subcategoryKey: "collection",
    images: [
      "/images/products-transparent/bear-yellow-sweater/IMG_0427.webp",
      "/images/products-transparent/bear-yellow-sweater/IMG_0428.webp",
    ],
    specs: [],
    reviews: [],
    relatedIds: ["bear-brown-coat", "rabbit-red-coat", "woman-bowl"],
  },
  {
    id: "bear-brown-coat",
    priceUsd: 23.80952380952381,
    categoryKey: "figurines",
    subcategoryKey: "collection",
    images: [
      "/images/products-transparent/bear-brown-coat/IMG_0437.webp",
      "/images/products-transparent/bear-brown-coat/IMG_0438.webp",
    ],
    specs: [],
    reviews: [],
    relatedIds: ["bear-yellow-sweater", "rabbit-red-coat", "woman-bowl"],
  },
  {
    id: "rabbit-red-coat",
    priceUsd: 23.80952380952381,
    categoryKey: "figurines",
    subcategoryKey: "collection",
    images: ["/images/products-transparent/rabbit-red-coat/IMG_0561.webp"],
    specs: [],
    reviews: [],
    relatedIds: ["bear-yellow-sweater", "bear-brown-coat", "woman-bowl"],
  },
  {
    id: "woman-bowl",
    priceUsd: 23.80952380952381,
    categoryKey: "figurines",
    subcategoryKey: "collection",
    images: [
      "/images/products-transparent/woman-bowl/IMG_0650.webp",
      "/images/products-transparent/woman-bowl/IMG_0651.webp",
      "/images/products-transparent/woman-bowl/IMG_0652.webp",
      "/images/products-transparent/woman-bowl/IMG_0662.webp",
    ],
    specs: [],
    reviews: [],
    relatedIds: ["bear-yellow-sweater", "bear-brown-coat", "rabbit-red-coat"],
  },
  {
    id: "squirrel-pinecone",
    priceUsd: 23.80952380952381,
    categoryKey: "figurines",
    subcategoryKey: "collection",
    images: [
      "/images/products-transparent/squirrel-pinecone/IMG_0584.webp",
      "/images/products-transparent/squirrel-pinecone/IMG_0586.webp",
      "/images/products-transparent/squirrel-pinecone/IMG_0589.webp",
    ],
    specs: [],
    reviews: [],
    relatedIds: ["bear-yellow-sweater", "bear-brown-coat", "rabbit-red-coat"],
  },
  {
    id: "long-horned-gazelle",
    priceUsd: 23.80952380952381,
    categoryKey: "figurines",
    subcategoryKey: "collection",
    images: [
      "/images/products-transparent/long-horned-gazelle/IMG_0609.webp",
      "/images/products-transparent/long-horned-gazelle/IMG_0612.webp",
      "/images/products-transparent/long-horned-gazelle/IMG_0616.webp",
    ],
    specs: [],
    reviews: [],
    relatedIds: ["bear-yellow-sweater", "bear-brown-coat", "rabbit-red-coat"],
  },
  {
    id: "angel-flower-crown",
    priceUsd: 23.80952380952381,
    categoryKey: "figurines",
    subcategoryKey: "collection",
    images: [
      "/images/products-transparent/angel-flower-crown/IMG_0485.webp",
      "/images/products-transparent/angel-flower-crown/IMG_0487.webp",
      "/images/products-transparent/angel-flower-crown/IMG_0488.webp",
      "/images/products-transparent/angel-flower-crown/IMG_0489.webp",
    ],
    specs: [],
    reviews: [],
    relatedIds: ["bear-yellow-sweater", "bear-brown-coat", "rabbit-red-coat"],
  },
  {
    id: "butterfly-fairy",
    priceUsd: 23.80952380952381,
    categoryKey: "figurines",
    subcategoryKey: "collection",
    images: ["/images/products-transparent/butterfly-fairy/IMG_0643.webp"],
    specs: [],
    reviews: [],
    relatedIds: ["bear-yellow-sweater", "bear-brown-coat", "rabbit-red-coat"],
  },
  {
    id: "long-tailed-cat",
    priceUsd: 23.80952380952381,
    categoryKey: "figurines",
    subcategoryKey: "collection",
    images: [
      "/images/products-transparent/long-tailed-cat/IMG_0563.webp",
      "/images/products-transparent/long-tailed-cat/IMG_0564.webp",
    ],
    specs: [],
    reviews: [],
    relatedIds: ["bear-yellow-sweater", "bear-brown-coat", "rabbit-red-coat"],
  },
  {
    id: "girl-flower-vase",
    priceUsd: 23.80952380952381,
    categoryKey: "vases",
    subcategoryKey: "collection",
    images: [
      "/images/products-transparent/girl-flower-vase/IMG_0477.webp",
      "/images/products-transparent/girl-flower-vase/IMG_0478.webp",
      "/images/products-transparent/girl-flower-vase/IMG_0482.webp",
      "/images/products-transparent/girl-flower-vase/IMG_0483.webp",
      "/images/products-transparent/girl-flower-vase/IMG_0484.webp",
    ],
    specs: [],
    reviews: [],
    relatedIds: [],
  },
  {
    id: "rocking-deer",
    priceUsd: 23.80952380952381,
    categoryKey: "rockingDecor",
    subcategoryKey: "collection",
    images: [
      "/images/products-transparent/rocking-deer/IMG_0617.webp",
      "/images/products-transparent/rocking-deer/IMG_0619.webp",
      "/images/products-transparent/rocking-deer/IMG_0621.webp",
      "/images/products-transparent/rocking-deer/IMG_0623.webp",
      "/images/products-transparent/rocking-deer/IMG_0624.webp",
    ],
    specs: [],
    reviews: [],
    relatedIds: [
      "rocking-horse-gift",
      "rocking-horse-tree",
      "rocking-horse-pole",
    ],
  },
];
export function getProduct(id: string): ProductDetail | undefined {
  return PRODUCTS.find((product) => product.id === id);
}
export function getRelatedProducts(ids: string[]): ProductDetail[] {
  return ids.flatMap((id) => {
    const product = getProduct(id);
    return product ? [product] : [];
  });
}
