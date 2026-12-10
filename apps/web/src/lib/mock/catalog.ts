import type { Brand, Category, Offer, Product, ProductSpec, VariantOption } from "../types";
import type { ListingStatus } from "../status";
import { between, MOCK_EPOCH, addDays, seeded, slugify } from "../utils";

/* ----------------------------- Categories ----------------------------- */

const tree: [slug: string, name: string, icon: string, commission: number, image: string, subs: string[]][] = [
  ["mens-wear", "Men's Wear", "Shirt", 6, "mens-shirt", ["Shirts", "T-Shirts", "Denim & Trousers", "Jackets"]],
  ["womens-wear", "Women's Wear", "Sparkles", 6, "dress-summer", ["Dresses", "Blazers & Coats", "Tops & Co-ords", "Denim & Bottoms"]],
  ["ethnic-wear", "Ethnic Wear", "Sparkles", 6, "kurta-ethnic", ["Kurtas & Sets", "Sarees", "Festive Wear", "Dupattas & Stoles"]],
  ["western-wear", "Western Wear", "Shirt", 6, "womens-coords", ["Co-ord Sets", "Blazers", "Jumpsuits", "Casual Shirts"]],
  ["kids-wear", "Kids' Wear", "Puzzle", 6, "kids-jacket", ["Boys' Clothing", "Girls' Clothing", "Jackets & Sweaters"]],
  ["accessories", "Accessories", "ShoppingBag", 6, "bag-leather", ["Footwear", "Bags & Backpacks", "Watches", "Eyewear"]],
];

export const categories: Category[] = tree.map(([slug, name, icon, commission, image, subs]) => ({
  id: `cat-${slug}`,
  slug,
  name,
  icon,
  commission,
  image: `/images/products/${image}.jpg`,
  children: subs.map((s) => ({
    id: `cat-${slug}-${slugify(s)}`,
    slug: slugify(s),
    name: s,
    parentId: `cat-${slug}`,
    icon,
    commission,
  })),
}));

export function getCategory(idOrSlug: string) {
  return categories.find((c) => c.id === idOrSlug || c.slug === idOrSlug);
}

/* ------------------------------- Brands ------------------------------- */

const brandNames = [
  "Novatek", "Kestrel", "Auralis", "Pulse", "Orbit", "Lumora", "Keystone",
  "Linen & Loom", "Northbound", "Rangrez", "Stride", "Maison Vara", "Meridian", "Solace",
  "Oaken", "Terra Home", "Kiln & Co", "Hearth", "Brewline", "Voltix",
  "Veda Naturals", "Noir Atelier", "Rouge Studio", "Dermalab",
  "Estate Roasters", "Assam Gold", "Harvest Basket", "Oliva Grove",
  "Penrose Press", "Asana", "Kinetic", "Willow Works", "Ridewell", "Little Oak", "Cuddle Co",
] as const;

export const brands: Brand[] = brandNames.map((name, i) => ({
  id: `br-${slugify(name)}`,
  name,
  slug: slugify(name),
  verified: i % 5 !== 3,
}));

export function getBrand(id: string) {
  return brands.find((b) => b.id === id || b.slug === id);
}

/* ------------------------------ Products ------------------------------ */

type Seed = {
  key: string;
  imageKey?: string;
  title: string;
  brand: (typeof brandNames)[number];
  cat: string;
  sub: string;
  price: number;
  mrp: number;
  rating: number;
  count: number;
  tags?: Product["tags"];
  sellers: string[];
  fabric?: string;
  fit?: string;
  desc?: string;
};

const seeds: Seed[] = [
  // Men's Wear
  {
    key: "mens-oxford-shirt",
    imageKey: "mens-shirt",
    title: "Linen & Loom Men's Sage Linen-Cotton Oxford Shirt",
    brand: "Linen & Loom",
    cat: "mens-wear",
    sub: "Shirts",
    price: 1699,
    mrp: 2799,
    rating: 4.6,
    count: 4820,
    tags: ["bestseller", "new"],
    sellers: ["s-loomhouse"],
    fabric: "55% European Linen, 45% Combed Cotton",
    fit: "Tailored regular fit",
    desc: "Breathable linen-cotton Oxford shirt with a crisp button-down collar, curved hem, and enzyme-washed finish for all-day comfort.",
  },
  {
    key: "tee-classic",
    title: "Linen & Loom Men's Supima Cotton Crew Neck T-Shirt",
    brand: "Linen & Loom",
    cat: "mens-wear",
    sub: "T-Shirts",
    price: 799,
    mrp: 1499,
    rating: 4.5,
    count: 12800,
    tags: ["bestseller"],
    sellers: ["s-loomhouse"],
    fabric: "100% Extra-Long Staple Supima Cotton (200 GSM)",
    fit: "Regular fit",
    desc: "Ultra-soft heavyweight Supima cotton crew neck tee that retains its shape and deep colour wash after wash.",
  },
  {
    key: "jacket-denim",
    title: "Northbound Men's Washed Denim Trucker Jacket",
    brand: "Northbound",
    cat: "mens-wear",
    sub: "Jackets",
    price: 2499,
    mrp: 4299,
    rating: 4.4,
    count: 3400,
    tags: ["deal"],
    sellers: ["s-loomhouse", "s-urbankart"],
    fabric: "100% Cotton Rigid 12 oz Selvedge Denim",
    fit: "Classic structured fit",
    desc: "Timeless indigo trucker jacket with antique brass hardware, twin chest flap pockets, and subtle stone-washed fading.",
  },
  {
    key: "mens-stretch-chinos",
    imageKey: "mens-chinos",
    title: "Northbound Men's Stone Stretch Cotton Chinos",
    brand: "Northbound",
    cat: "mens-wear",
    sub: "Denim & Trousers",
    price: 1899,
    mrp: 3199,
    rating: 4.5,
    count: 5190,
    tags: ["bestseller"],
    sellers: ["s-loomhouse"],
    fabric: "98% Combed Cotton Twill, 2% Elastane",
    fit: "Slim tapered fit",
    desc: "Versatile smart-casual chinos crafted from 2-way stretch cotton twill with a clean flat-front silhouette.",
  },

  // Women's Wear
  {
    key: "dress-summer",
    title: "Linen & Loom Women's Floral Lace Midi Dress, Ivory",
    brand: "Linen & Loom",
    cat: "womens-wear",
    sub: "Dresses",
    price: 2299,
    mrp: 3999,
    rating: 4.6,
    count: 3210,
    tags: ["new", "bestseller"],
    sellers: ["s-loomhouse"],
    fabric: "100% Breathable Cotton Eyelet Lace with Mulmul Lining",
    fit: "A-line flared midi",
    desc: "Romantic ivory floral lace midi dress featuring delicate sheer sleeves, a cinched waist, and a soft breathable cotton lining.",
  },
  {
    key: "womens-linen-blazer",
    imageKey: "womens-blazer",
    title: "Maison Vara Women's Charcoal Double-Breasted Linen Blazer",
    brand: "Maison Vara",
    cat: "womens-wear",
    sub: "Blazers & Coats",
    price: 3899,
    mrp: 6499,
    rating: 4.7,
    count: 1940,
    tags: ["new", "deal"],
    sellers: ["s-loomhouse"],
    fabric: "100% Pure European Flax Linen",
    fit: "Relaxed tailored fit",
    desc: "Sharp double-breasted linen blazer with structured peak lapels, welt pockets, and breathable Bemberg lining for work or evening layering.",
  },
  {
    key: "womens-pleated-trousers",
    imageKey: "mens-chinos",
    title: "Maison Vara Women's High-Waist Relaxed Linen Trousers",
    brand: "Maison Vara",
    cat: "womens-wear",
    sub: "Denim & Bottoms",
    price: 2199,
    mrp: 3499,
    rating: 4.4,
    count: 2380,
    tags: [],
    sellers: ["s-loomhouse"],
    fabric: "70% Linen, 30% Viscose",
    fit: "High-rise wide leg",
    desc: "Effortless high-rise tailored trousers with front pleats and an elasticated back waistband for a clean, fluid drape.",
  },

  // Ethnic Wear
  {
    key: "kurta-ethnic",
    title: "Rangrez Women's Block Print Cotton Kurta, Crimson",
    brand: "Rangrez",
    cat: "ethnic-wear",
    sub: "Kurtas & Sets",
    price: 1599,
    mrp: 2999,
    rating: 4.5,
    count: 7800,
    tags: ["deal", "bestseller"],
    sellers: ["s-loomhouse"],
    fabric: "100% Hand-Block Printed Cambric Cotton",
    fit: "Straight calf-length fit",
    desc: "Artisanal Jaipur hand-block printed cotton kurta with fine piping details and side slits for everyday ethnic elegance.",
  },
  {
    key: "ethnic-emerald-saree",
    imageKey: "ethnic-saree",
    title: "Rangrez Handwoven Emerald Kanjivaram Silk Saree with Zari Border",
    brand: "Rangrez",
    cat: "ethnic-wear",
    sub: "Sarees",
    price: 6499,
    mrp: 10999,
    rating: 4.8,
    count: 2640,
    tags: ["new", "bestseller"],
    sellers: ["s-loomhouse"],
    fabric: "Pure Mulberry Silk Blend with Antique Gold Zari",
    fit: "5.5 m saree with 0.8 m unstitched blouse piece",
    desc: "Rich emerald green festive saree woven with traditional temple motifs and an antique gold zari border.",
  },
  {
    key: "ethnic-festive-kurta-set",
    imageKey: "mens-shirt",
    title: "Rangrez Men's Textured Linen Festive Kurta",
    brand: "Rangrez",
    cat: "ethnic-wear",
    sub: "Festive Wear",
    price: 2199,
    mrp: 3699,
    rating: 4.4,
    count: 3150,
    tags: ["deal"],
    sellers: ["s-loomhouse"],
    fabric: "80% Cotton, 20% Linen Slub",
    fit: "Regular mandarin-collar fit",
    desc: "Minimalist mandarin-collar festive kurta in breathable linen-cotton slub, finished with wooden buttons.",
  },

  // Western Wear
  {
    key: "womens-linen-coords",
    imageKey: "womens-coords",
    title: "Solace Women's Ivory & Sage Linen Co-ord Set",
    brand: "Solace",
    cat: "western-wear",
    sub: "Co-ord Sets",
    price: 2799,
    mrp: 4599,
    rating: 4.6,
    count: 2890,
    tags: ["new", "deal"],
    sellers: ["s-loomhouse"],
    fabric: "100% Washed Belgian Linen",
    fit: "Relaxed contemporary fit",
    desc: "Two-piece modern co-ord featuring a sleeveless cropped top paired with high-rise wide-leg sage trousers.",
  },
  {
    key: "western-utility-jacket",
    imageKey: "jacket-denim",
    title: "Northbound Women's Cropped Raw Denim Jacket",
    brand: "Northbound",
    cat: "western-wear",
    sub: "Blazers",
    price: 2399,
    mrp: 3999,
    rating: 4.3,
    count: 1920,
    tags: [],
    sellers: ["s-loomhouse", "s-urbankart"],
    fabric: "100% Organic Cotton Denim",
    fit: "Boxy cropped fit",
    desc: "Clean-line cropped denim layer designed to pair effortlessly over dresses, tees, and high-waisted bottoms.",
  },
  {
    key: "western-oversized-tee",
    imageKey: "tee-classic",
    title: "Solace Unisex Drop-Shoulder Heavyweight Tee",
    brand: "Solace",
    cat: "western-wear",
    sub: "Casual Shirts",
    price: 999,
    mrp: 1699,
    rating: 4.5,
    count: 4120,
    tags: ["bestseller"],
    sellers: ["s-loomhouse"],
    fabric: "100% Organic French Terry Cotton (240 GSM)",
    fit: "Relaxed oversized fit",
    desc: "Structured streetwear-inspired drop-shoulder tee with a ribbed crew neckline and breathable matte finish.",
  },

  // Kids' Wear
  {
    key: "kids-bomber-set",
    imageKey: "kids-jacket",
    title: "Little Oak Kids' Organic Cotton Bomber Jacket & Striped Tee Set",
    brand: "Little Oak",
    cat: "kids-wear",
    sub: "Jackets & Sweaters",
    price: 1499,
    mrp: 2499,
    rating: 4.7,
    count: 2410,
    tags: ["new", "bestseller"],
    sellers: ["s-tinytots"],
    fabric: "100% GOTS-Certified Organic Cotton",
    fit: "Comfort everyday fit",
    desc: "Soft olive bomber jacket layered with a breathable striped jersey tee, built for active play and gentle on sensitive skin.",
  },
  {
    key: "kids-party-dress",
    imageKey: "dress-summer",
    title: "Cuddle Co Girls' Embroidered Cotton Occasion Dress",
    brand: "Cuddle Co",
    cat: "kids-wear",
    sub: "Girls' Clothing",
    price: 1299,
    mrp: 2199,
    rating: 4.6,
    count: 1850,
    tags: ["deal"],
    sellers: ["s-tinytots"],
    fabric: "100% Pure Cotton Voile with Soft Lining",
    fit: "Flared comfort fit",
    desc: "Lightweight embroidered cotton dress with a soft breathable lining and easy back-button closure.",
  },
  {
    key: "kids-everyday-tee",
    imageKey: "tee-classic",
    title: "Little Oak Boys' Soft Jersey Crew Neck Tee",
    brand: "Little Oak",
    cat: "kids-wear",
    sub: "Boys' Clothing",
    price: 599,
    mrp: 999,
    rating: 4.5,
    count: 3420,
    tags: [],
    sellers: ["s-tinytots"],
    fabric: "100% Combed Organic Cotton",
    fit: "Regular kids fit",
    desc: "Tag-free everyday jersey t-shirt pre-washed for extra softness and durability.",
  },

  // Accessories
  {
    key: "sneakers-white",
    title: "Stride Court Classic Leather Sneakers",
    brand: "Stride",
    cat: "accessories",
    sub: "Footwear",
    price: 2999,
    mrp: 4999,
    rating: 4.5,
    count: 9800,
    tags: ["bestseller"],
    sellers: ["s-loomhouse", "s-profit"],
    fabric: "Full-Grain Calfskin Leather Upper, Cushioned Rubber Cupsole",
    fit: "True to UK size",
    desc: "Minimalist court sneakers crafted in supple leather with cushioned insoles for all-day city walking.",
  },
  {
    key: "shoes-running",
    title: "Stride Velocity Cushioned Running Shoes",
    brand: "Stride",
    cat: "accessories",
    sub: "Footwear",
    price: 3999,
    mrp: 6499,
    rating: 4.5,
    count: 6400,
    tags: [],
    sellers: ["s-profit"],
    fabric: "Engineered Breathable Mesh, EVA Foam Midsole",
    fit: "True to UK size",
    desc: "Lightweight responsive running trainers engineered for daily road miles and high-comfort athleisure styling.",
  },
  {
    key: "bag-leather",
    title: "Maison Vara Full Grain Leather Tote Bag",
    brand: "Maison Vara",
    cat: "accessories",
    sub: "Bags & Backpacks",
    price: 4499,
    mrp: 7999,
    rating: 4.6,
    count: 1980,
    tags: ["bestseller"],
    sellers: ["s-loomhouse"],
    fabric: "100% Vegetable-Tanned Full-Grain Leather",
    fit: "Fits up to 15-inch laptop",
    desc: "Structured everyday leather tote with a zipped internal organizer, reinforced shoulder straps, and brushed brass hardware.",
  },
  {
    key: "backpack-urban",
    title: "Northbound Urban 25 L Laptop Backpack, Water Resistant",
    brand: "Northbound",
    cat: "accessories",
    sub: "Bags & Backpacks",
    price: 1799,
    mrp: 3299,
    rating: 4.4,
    count: 11200,
    tags: ["deal"],
    sellers: ["s-urbankart", "s-apex"],
    fabric: "Water-Resistant Recycled Ballistic Nylon",
    fit: "25 L capacity with padded 16-inch laptop sleeve",
    desc: "Sleek commuter backpack with weather-resistant zippers, luggage pass-through, and ergonomic padded straps.",
  },
  {
    key: "watch-analog",
    title: "Meridian Heritage Automatic Analog Watch, 40 mm",
    brand: "Meridian",
    cat: "accessories",
    sub: "Watches",
    price: 8999,
    mrp: 14999,
    rating: 4.6,
    count: 2650,
    tags: [],
    sellers: ["s-urbankart"],
    fabric: "316L Stainless Steel Case, Sapphire Crystal, Italian Leather Strap",
    fit: "40 mm case diameter",
    desc: "Dress-casual automatic timepiece featuring a sunburst dial, 50 m water resistance, and quick-release strap.",
  },
  {
    key: "sunglasses-aviator",
    title: "Solace Polarised Aviator Sunglasses with UV400",
    brand: "Solace",
    cat: "accessories",
    sub: "Eyewear",
    price: 1899,
    mrp: 3499,
    rating: 4.3,
    count: 5100,
    tags: ["deal"],
    sellers: ["s-urbankart"],
    fabric: "Lightweight Titanium-Alloy Frame, Polarised TAC Lenses",
    fit: "Universal medium-large bridge",
    desc: "Classic polarised aviators with 100% UV400 protection, anti-glare coating, and a structured hard case.",
  },
];

const defaultHighlights = [
  "Breathable, skin-friendly fabric that holds its shape wash after wash",
  "Tailored for a true-to-size, comfortable fit",
  "Easy 10-day doorstep returns and size exchanges",
  "Quality-checked and shipped directly by AltasGoods",
];

const highlightsByCat: Record<string, string[]> = {
  "mens-wear": defaultHighlights,
  "womens-wear": defaultHighlights,
  "ethnic-wear": ["Artisanal craft and rich colourfast dyes", "Breathable weave for all-day festive comfort", "Easy 10-day returns and exchange", "Quality-checked by AltasGoods"],
  "western-wear": defaultHighlights,
  "kids-wear": ["Soft, skin-safe organic cotton fabrics", "Tag-free comfort and durable stitching", "Machine wash cold", "Easy 10-day returns and exchange"],
  accessories: ["Crafted from premium, durable materials", "Designed for everyday versatility", "1-year brand warranty on watches & bags", "Easy 10-day returns"],
};

function specsFor(s: Seed): ProductSpec[] {
  const general: ProductSpec = {
    group: "General",
    items: [
      { label: "Brand", value: s.brand },
      { label: "Style", value: s.title.split(/[,(]/)[0]!.replace(s.brand, "").trim() },
      { label: "Category", value: s.sub },
      { label: "Country of origin", value: "India" },
    ],
  };
  const fabricSpec: ProductSpec = {
    group: s.cat === "accessories" ? "Material and care" : "Fabric and fit",
    items: [
      { label: "Material", value: s.fabric ?? "Premium cotton blend" },
      { label: s.cat === "accessories" ? "Dimensions / Fit" : "Fit", value: s.fit ?? "Regular fit" },
      { label: "Care", value: s.cat === "ethnic-wear" ? "Gentle cold wash or dry clean" : s.cat === "accessories" ? "Wipe with a clean dry cloth" : "Machine wash cold" },
    ],
  };
  return [general, fabricSpec];
}

function variantsFor(s: Seed): VariantOption[] {
  if (s.cat === "accessories" && s.sub === "Footwear") {
    return [
      { name: "Size", values: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11"].map((label, i) => ({ label, available: i !== 5 })) },
      { name: "Colour", values: [{ label: "Chalk White", swatch: "#f4f3ef", available: true }, { label: "Forest Pine", swatch: "#144536", available: true }, { label: "Charcoal", swatch: "#27272a", available: true }] },
    ];
  }
  if (s.cat === "accessories") {
    return [
      { name: "Colour", values: [{ label: "Espresso", swatch: "#3d2b24", available: true }, { label: "Black", swatch: "#18181b", available: true }, { label: "Olive", swatch: "#4a5d4e", available: true }] },
    ];
  }
  if (s.cat === "kids-wear") {
    return [
      { name: "Size", values: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"].map((label) => ({ label, available: true })) },
      { name: "Colour", values: [{ label: "Olive", swatch: "#556b52", available: true }, { label: "Cream", swatch: "#efeae1", available: true }, { label: "Navy", swatch: "#1e293b", available: true }] },
    ];
  }
  if (s.sub === "Denim & Trousers") {
    return [
      { name: "Size", values: ["28", "30", "32", "34", "36"].map((label) => ({ label, available: true })) },
      { name: "Colour", values: [{ label: "Stone", swatch: "#d8d1c5", available: true }, { label: "Olive", swatch: "#4a5d4e", available: true }, { label: "Charcoal", swatch: "#2b2d31", available: true }] },
    ];
  }
  if (s.sub === "Sarees") {
    return [
      { name: "Colour", values: [{ label: "Emerald Gold", swatch: "#0f5941", available: true }, { label: "Crimson", swatch: "#8b1e2b", available: true }] },
    ];
  }
  return [
    { name: "Size", values: ["XS", "S", "M", "L", "XL", "XXL"].map((label, i) => ({ label, available: i !== 0 })) },
    { name: "Colour", values: [{ label: "Sage", swatch: "#7c9484", available: true }, { label: "Ivory", swatch: "#efeae1", available: true }, { label: "Midnight", swatch: "#1e293b", available: true }] },
  ];
}

function offersFor(s: Seed, rand: () => number): Offer[] {
  return s.sellers.map((sellerId, i) => {
    const bump = i === 0 ? 0 : Math.round(s.price * (0.01 + rand() * 0.06));
    return {
      sellerId,
      price: s.price + bump,
      mrp: s.mrp,
      stock: between(rand, 0, 9) === 0 ? 0 : between(rand, 12, 180),
      fulfilledBy: i === 0 || rand() > 0.5 ? "blubuy" : "seller",
      deliveryDays: i === 0 ? between(rand, 1, 3) : between(rand, 3, 6),
      codAvailable: s.price < 60000,
      returnWindowDays: 10,
    };
  });
}

const statusCycle: ListingStatus[] = ["live", "live", "live", "live", "live", "live", "live", "live", "live", "live", "live", "live"];

export const products: Product[] = seeds.map((s, i) => {
  const rand = seeded(1000 + i);
  const offers = offersFor(s, rand);
  const stock = offers.reduce((a, o) => a + o.stock, 0);
  const image = `/images/products/${s.imageKey ?? s.key}.jpg`;
  return {
    id: `p-${s.key}`,
    slug: s.key,
    sku: `AG-${s.cat.slice(0, 3).toUpperCase()}-${String(1040 + i * 7).padStart(5, "0")}`,
    title: s.title,
    brandId: `br-${slugify(s.brand)}`,
    brandName: s.brand,
    brandSlug: slugify(s.brand),
    categoryId: `cat-${s.cat}`,
    categoryName: tree.find((c) => c[0] === s.cat)?.[1] ?? s.cat,
    categorySlug: s.cat,
    subcategory: s.sub,
    image,
    gallery: [image, image, image, image],
    price: s.price,
    mrp: s.mrp,
    rating: s.rating,
    ratingCount: s.count,
    reviewCount: Math.round(s.count * 0.18),
    highlights: highlightsByCat[s.cat] ?? defaultHighlights,
    description: s.desc ?? `${s.title.split(/[,(]/)[0]!.trim()} is crafted by ${s.brand} with thoughtful tailoring, breathable fabrics, and AltasGoods Assured quality checks.`,
    specs: specsFor(s),
    variants: variantsFor(s),
    offers,
    featuredSellerId: s.sellers[0]!,
    assured: s.rating >= 4.3,
    tags: s.tags ?? [],
    stock,
    soldLast30d: Math.round(s.count * (0.04 + rand() * 0.05)),
    listingStatus: stock === 0 ? "out_of_stock" : statusCycle[i % statusCycle.length]!,
    createdAt: addDays(MOCK_EPOCH, -between(rand, 5, 180)).toISOString(),
  };
});

export function getProduct(idOrSlug: string) {
  return products.find((p) => p.id === idOrSlug || p.slug === idOrSlug);
}

export function productsByCategory(categorySlug: string) {
  return products.filter((p) => p.categoryId === `cat-${categorySlug}`);
}

export function productsBySeller(sellerId: string) {
  return products.filter((p) => p.offers.some((o) => o.sellerId === sellerId));
}

/** Simple search over title, brand and category for the storefront search page. */
export function searchProducts(q: string) {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return products;
  return products.filter((p) => {
    const hay = `${p.title} ${getBrand(p.brandId)?.name} ${p.subcategory} ${getCategory(p.categoryId)?.name}`.toLowerCase();
    return terms.every((t) => hay.includes(t));
  });
}
