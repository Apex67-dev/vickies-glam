import { imageUrl } from "@/lib/cdn";

export type Variant = {
  id: string;
  name: string;
  swatch?: string;
  price?: number;
  detail?: string;
};

export type Category = (typeof categories)[number]["id"];

export const categories = [
  {
    id: "gloss",
    label: "Lip gloss",
    blurb: "Colour-changing pink, clear, and the rest, one tube at a time.",
  },
  {
    id: "liner",
    label: "Lip liner",
    blurb: "One pencil. You pick the shade.",
  },
  {
    id: "hair",
    label: "Hair",
    blurb: "Bands and claw clips, in the colour you choose.",
  },
  {
    id: "skin",
    label: "Skin",
    blurb: "Hand cream, one scent per tube.",
  },
  {
    id: "set",
    label: "Sets",
    blurb: "Packed together when you want the lot.",
  },
] as const;

export type Product = {
  slug: string;
  name: string;
  price: number;
  category: Category;
  kind: "single" | "set";
  tagline: string;
  story: string;
  image: string;
  imageAlt: string;
  variants?: Variant[];
  variantLabel?: string;
  includes?: string[];
  notePrompt?: string;
  video?: string;
  related: string[];
};

export const glossReasons = [
  {
    id: "hydrate",
    title: "Hydrates and protects",
    body: "A soft layer that helps keep lips from drying out.",
  },
  {
    id: "fuller",
    title: "A fuller look",
    body: "Shine through the middle of the lip makes them look plumper.",
  },
  {
    id: "moisture",
    title: "Moisturised 24/7",
    body: "Comfort that stays, rather than a gloss that is gone by noon.",
  },
  {
    id: "sweet",
    title: "Smells sweet",
    body: "A light sweet scent. Not a heavy perfume.",
  },
] as const;

export const products: Product[] = [
  {
    slug: "pink-lipgloss",
    name: "Pink colour changing gloss",
    price: 35,
    category: "gloss",
    kind: "single",
    tagline: "The colour shifts to pink on the lip.",
    story:
      "Pink colour changing gloss, one tube, GHC 35.00. It goes on, then the colour shifts into a pink finish. The pictures are the same gloss at different moments of the change.",
    image: "/products/look-pink.jpg",
    imageAlt: "Pink colour changing gloss on the lips",
    video: "/films/lip-combo.mp4",
    notePrompt: "Tell Vickie if you want it with liner.",
    related: ["clear-lipgloss", "lip-liner", "lipgloss-set"],
  },
  {
    slug: "clear-lipgloss",
    name: "Clear lipgloss",
    price: 35,
    category: "gloss",
    kind: "single",
    tagline: "A glassy clear gloss, on its own.",
    story:
      "One clear tube for GHC 35.00. It sits like glass, helps hydrate and protect, keeps lips moisturised through the day, and smells sweet. Order it alone, or add the pink as a second piece.",
    image: "/products/clear-gloss.jpg",
    imageAlt: "Clear lip gloss tube with a gold cap and a glassy swipe",
    notePrompt: "Anything she should know about this tube?",
    related: ["pink-lipgloss", "lip-liner", "baby-gloss"],
  },
  {
    slug: "baby-gloss",
    name: "Baby gloss",
    price: 35,
    category: "gloss",
    kind: "single",
    tagline: "A small tube. Clear, coral or rose.",
    story:
      "The baby gloss from the new film, one tube at GHC 35.00. Pick clear, coral or rose — that shade is the only one in the order. Soft shine, easy to carry.",
    image: "/products/baby-gloss.jpg",
    imageAlt: "Three baby gloss tubes, clear, coral and rose, on grey cloth",
    video: "/films/baby-gloss.mp4",
    variantLabel: "Shade",
    variants: [
      { id: "clear", name: "Clear", swatch: "#f3f0ec" },
      { id: "coral", name: "Coral", swatch: "#e25b4a" },
      { id: "rose", name: "Rose", swatch: "#e7a0b0" },
    ],
    related: ["fruit-gloss", "filler-gloss", "pink-lipgloss"],
  },
  {
    slug: "filler-gloss",
    name: "Filler gloss",
    price: 35,
    category: "gloss",
    kind: "single",
    tagline: "A fuller look, purple or clear shimmer.",
    story:
      "One filler gloss, GHC 35.00. Purple glitter or a clear silver shimmer. It is the plumping gloss in the film — shine through the middle of the lip. You choose the tube.",
    image: "/products/filler-gloss.jpg",
    imageAlt: "A purple filler gloss with the applicator wand",
    video: "/films/filler-gloss.mp4",
    variantLabel: "Shade",
    variants: [
      { id: "purple", name: "Purple", swatch: "#9b4dff" },
      { id: "clear", name: "Clear shimmer", swatch: "#d5dbe6" },
    ],
    related: ["lip-oil", "glitter-gloss", "pink-lipgloss"],
  },
  {
    slug: "fruit-gloss",
    name: "Fruit gloss",
    price: 35,
    category: "gloss",
    kind: "single",
    tagline: "Grape, lemon or mango. One cap.",
    story:
      "Three fruit glosses, sold one at a time for GHC 35.00. Grape has the lilac cap, lemon the yellow, mango the peach. The film opens each wand so you can see the colour before you order.",
    image: "/products/fruit-gloss.jpg",
    imageAlt: "Purple, yellow and peach lip gloss tubes on white stones",
    video: "/films/fruit-gloss.mp4",
    variantLabel: "Scent",
    variants: [
      { id: "grape", name: "Grape", swatch: "#b388e0" },
      { id: "lemon", name: "Lemon", swatch: "#f2d04b" },
      { id: "mango", name: "Mango", swatch: "#f0b089" },
    ],
    related: ["baby-gloss", "glitter-gloss", "clear-lipgloss"],
  },
  {
    slug: "glitter-gloss",
    name: "Glitter gloss",
    price: 35,
    category: "gloss",
    kind: "single",
    tagline: "Pink glitter or blue glitter.",
    story:
      "A flat tube of glitter gloss, GHC 35.00. Hot pink or blue. The film swatches both on skin so you can see how the sparkle sits. Order the colour you tapped.",
    image: "/products/glitter-gloss.jpg",
    imageAlt: "Pink and blue glitter lip gloss tubes on a wooden slat",
    video: "/films/glitter-gloss.mp4",
    variantLabel: "Colour",
    variants: [
      { id: "pink", name: "Pink glitter", swatch: "#ff2f92" },
      { id: "blue", name: "Blue glitter", swatch: "#3d4dff" },
    ],
    related: ["filler-gloss", "lip-oil", "pink-lipgloss"],
  },
  {
    slug: "lip-oil",
    name: "Lip oil",
    price: 35,
    category: "gloss",
    kind: "single",
    tagline: "Glass shine. Pink or red.",
    story:
      "A lip oil for GHC 35.00, the same as a gloss on the price list. Hot pink or red. It goes on glassy and makes the lip look fuller. The film is the shade, the wand, and the finished mouth.",
    image: "/products/lip-oil.jpg",
    imageAlt: "Two lip oils, red and hot pink, on rippling water",
    video: "/films/lip-oil.mp4",
    variantLabel: "Shade",
    variants: [
      { id: "pink", name: "Hot pink", swatch: "#ff4fa3" },
      { id: "red", name: "Red", swatch: "#e10600" },
    ],
    related: ["filler-gloss", "glitter-gloss", "pink-lipgloss"],
  },
  {
    slug: "lip-liner",
    name: "Lip liner",
    price: 10,
    category: "liner",
    kind: "single",
    tagline: "One pencil. Pick the shade.",
    story:
      "Each liner is its own order at GHC 10.00. Choose the colour you want. If you need a second shade, add it again from this page — it becomes another line in your bag, not a mixed pack.",
    image: "/products/liner.jpg",
    imageAlt: "Lip liner pencils in nude, rose, berry, red and plum",
    variantLabel: "Shade",
    variants: [
      { id: "nude", name: "Nude", swatch: "#c48a78" },
      { id: "rose", name: "Rose", swatch: "#d46a8a" },
      { id: "berry", name: "Berry", swatch: "#9b2d55" },
      { id: "red", name: "Red", swatch: "#c4162a" },
      { id: "plum", name: "Plum", swatch: "#6e2448" },
    ],
    related: ["pink-lipgloss", "clear-lipgloss", "vickies-set"],
  },
  {
    slug: "hand-cream",
    name: "Hand cream",
    price: 20,
    category: "skin",
    kind: "single",
    tagline: "One tube. You choose the scent.",
    story:
      "A small hand cream from the price list, GHC 20.00 a tube. Pick the scent so the one that arrives is the one you asked for.",
    image: "/products/cream.jpg",
    imageAlt: "A row of pastel hand cream tubes",
    variantLabel: "Scent",
    variants: [
      { id: "coconut", name: "Coconut", swatch: "#f3e6c8" },
      { id: "citrus", name: "Citrus", swatch: "#e2b340" },
      { id: "berry", name: "Berry", swatch: "#e83888" },
      { id: "floral", name: "Floral", swatch: "#e7b6d4" },
    ],
    related: ["hair-band", "claw-clip", "vickies-set"],
  },
  {
    slug: "hair-band",
    name: "Hair band",
    price: 20,
    category: "hair",
    kind: "single",
    tagline: "Pick the band, not a surprise colour.",
    story:
      "Hair bands are GHC 20.00 each. Choose the style on this page and that exact band is what goes in the order.",
    image: "/products/bands.jpg",
    imageAlt: "Pearl, navy, burgundy and blush hair bands",
    variantLabel: "Style",
    variants: [
      { id: "pearl", name: "Pearl pink", swatch: "#f4a4c4" },
      { id: "navy", name: "Navy knot", swatch: "#1e2a4a" },
      { id: "burgundy", name: "Burgundy", swatch: "#7a2340" },
      { id: "blush", name: "Blush", swatch: "#f7c1d4" },
    ],
    related: ["claw-clip", "hand-cream", "vickies-set"],
  },
  {
    slug: "claw-clip",
    name: "Claw clip",
    price: 15,
    category: "hair",
    kind: "single",
    tagline: "Black or hot pink. Your pick.",
    story:
      "One claw clip, GHC 15.00. The two colours are separate pieces — choose here so you are not sent the other one.",
    image: "/products/clips.jpg",
    imageAlt: "A hot pink claw clip beside a black claw clip",
    variantLabel: "Colour",
    variants: [
      { id: "pink", name: "Hot pink", swatch: "#e83888" },
      { id: "black", name: "Black", swatch: "#1a1216" },
    ],
    related: ["hair-band", "pink-lipgloss", "vickies-set"],
  },
  {
    slug: "vickies-set",
    name: "Vickie's set",
    price: 100,
    category: "set",
    kind: "set",
    tagline: "Five of her pieces, packed as one.",
    story:
      "Pink colour changing gloss, a lip liner, a claw clip, a hair band and a hand cream. Bought alone they come to the same GHC 100.00 — this is simply those pieces, packed together. Every one is still sold on its own if you only want one.",
    image: "/products/vickie-set.jpg",
    imageAlt: "A set with lip gloss, liner, a claw clip, a hair band and hand cream",
    includes: ["pink-lipgloss", "lip-liner", "claw-clip", "hair-band", "hand-cream"],
    notePrompt: "Shade, scent or colour notes for the pieces inside.",
    related: ["pink-lipgloss", "lipgloss-set", "glam-set"],
  },
  {
    slug: "lipgloss-set",
    name: "Lipgloss set",
    price: 150,
    category: "set",
    kind: "set",
    tagline: "A whole tray, if one tube is not enough.",
    story:
      "The tray of glosses from the package list, GHC 150.00. Nudes, roses, berries, a red and a clear. If you only want one, the pink and the clear are each GHC 35.00 on their own pages.",
    image: "/products/gloss-set.jpg",
    imageAlt: "An open box of lip gloss tubes in many shades",
    related: ["pink-lipgloss", "clear-lipgloss", "glam-set"],
  },
  {
    slug: "glam-set",
    name: "Glam set",
    price: 200,
    category: "set",
    kind: "set",
    tagline: "A full face, packed once.",
    story:
      "Palette, brushes, lashes and lip colour for GHC 200.00. It is the big kit from the package list. The glosses and liner are still available one by one if a full kit is more than you want.",
    image: "/products/glam-set.jpg",
    imageAlt: "A glam kit with a palette, brushes, lashes and lip colour",
    related: ["lipgloss-set", "pink-lipgloss", "birthday-package"],
  },
  {
    slug: "birthday-package",
    name: "Birthday package",
    price: 250,
    category: "set",
    kind: "set",
    tagline: "Wrapped. You choose the size.",
    story:
      "The birthday package from the list runs GHC 250.00 to 300.00. Pick the size on this page — Sweet, Signature or Luxe — and add the name for the card. It is gift-wrapped before it leaves.",
    image: "/products/birthday.jpg",
    imageAlt: "Gift boxes tied with a magenta ribbon",
    variantLabel: "Size",
    variants: [
      { id: "sweet", name: "Sweet", price: 250, detail: "GHC 250.00" },
      { id: "signature", name: "Signature", price: 275, detail: "GHC 275.00" },
      { id: "luxe", name: "Luxe", price: 300, detail: "GHC 300.00" },
    ],
    notePrompt: "Name for the card, and anything she should not include.",
    related: ["glam-set", "vickies-set", "lipgloss-set"],
  },
];

for (const product of products) product.image = imageUrl(product.image);

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function listSingles() {
  return products.filter((product) => product.kind === "single");
}

export function listSets() {
  return products.filter((product) => product.kind === "set");
}

export function priceBounds(product: Product) {
  const priced = product.variants?.map((variant) => variant.price).filter((price): price is number => typeof price === "number");
  if (!priced?.length) return { min: product.price, max: product.price };
  return { min: Math.min(...priced), max: Math.max(...priced) };
}

export function formatProductPrice(product: Product) {
  const { min, max } = priceBounds(product);
  if (min === max) return `GHC ${min.toFixed(2)}`;
  return `GHC ${min.toFixed(2)} – ${max.toFixed(2)}`;
}

export function resolvePrice(product: Product, variantId: string) {
  const variant = product.variants?.find((item) => item.id === variantId);
  return variant?.price ?? product.price;
}

export const sorts = [
  { id: "featured", label: "Featured" },
  { id: "low", label: "Price, low to high" },
  { id: "high", label: "Price, high to low" },
] as const;

export type SortId = (typeof sorts)[number]["id"];

export function isCategory(value: unknown): value is Category {
  return categories.some((item) => item.id === value);
}

export function isSort(value: unknown): value is SortId {
  return sorts.some((item) => item.id === value);
}

export function categoryLabel(id: Category) {
  return categories.find((item) => item.id === id)?.label ?? id;
}

export function countIn(id: Category) {
  return products.filter((product) => product.category === id).length;
}

export function categoryImage(id: Category) {
  return products.find((product) => product.category === id)?.image ?? imageUrl("/products/hero.jpg");
}

export function filterProducts(cat: Category | "all", sort: SortId) {
  const list = cat === "all" ? [...products] : products.filter((product) => product.category === cat);
  if (sort === "low") {
    list.sort((a, b) => priceBounds(a).min - priceBounds(b).min || a.name.localeCompare(b.name));
  }
  if (sort === "high") {
    list.sort((a, b) => priceBounds(b).min - priceBounds(a).min || a.name.localeCompare(b.name));
  }
  return list;
}

export const areas = [
  { id: "pickup", label: "I'll pick it up in Madina, Ashaley Botwe", zone: "pickup" },
  { id: "osu", label: "Osu", zone: "accra" },
  { id: "cantonments", label: "Cantonments", zone: "accra" },
  { id: "labone", label: "Labone", zone: "accra" },
  { id: "airport", label: "Airport Residential", zone: "accra" },
  { id: "east-legon", label: "East Legon", zone: "accra" },
  { id: "madina", label: "Madina", zone: "accra" },
  { id: "ashaley-botwe", label: "Ashaley Botwe", zone: "accra" },
  { id: "tema", label: "Tema", zone: "accra" },
  { id: "spintex", label: "Spintex", zone: "accra" },
  { id: "kasoa", label: "Kasoa", zone: "accra" },
  { id: "accra-other", label: "Somewhere else in Accra", zone: "accra" },
  { id: "outside", label: "Outside Greater Accra", zone: "outside" },
] as const;

export type Area = (typeof areas)[number];

export const payMethods = [
  { id: "mtn", label: "MTN MoMo", hint: "You send it from your MTN wallet" },
  { id: "telecel", label: "Telecel Cash", hint: "You send it from Telecel" },
  { id: "at", label: "AirtelTigo Money", hint: "You send it from AirtelTigo" },
  { id: "collection", label: "Pay in person", hint: "Pay when the order is handed over" },
] as const;

export type PayMethod = (typeof payMethods)[number]["id"];
