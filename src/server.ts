import { defineHandlers, Invalid, NotFound, sql } from "@app/server";
import { api, type Order, type OrderItem, type StoreProduct, type FeedSyncResult } from "./api";

// Server-side catalog so order totals always use the shop's real prices.
// Base prices hain — har item par Rs.2000 profit add hota hai (double shipping).
const PROFIT = 2000;
const CATALOG_BASE: Record<string, { name: string; price: number }> = {
  "khussa": { name: "Embroidered Leather Khussa for Women", price: 1199 },
  "peshawari": { name: "Brown Leather Peshawari Chappal", price: 2499 },
  "kids-sneakers": { name: "Colorful Kids Sneakers", price: 1999 },
  "shalwar-qameez": { name: "Men Shalwar Qameez — Premium Cotton", price: 4499 },
  "charsadda": { name: "Charsadda Chappal — Double Sole", price: 2199 },
  "men-boots": { name: "Men Leather Boots", price: 5499 },
  "men-shoes": { name: "Men Running Shoes", price: 3999 },
  "men-chapal": { name: "Men Daily Chapal", price: 999 },
  "shirt": { name: "Men Formal Shirt", price: 1999 },
  "pant": { name: "Men Dress Pant", price: 2499 },
  "jacket": { name: "Men Winter Jacket", price: 5999 },
  "shawl": { name: "Woolen Shawl", price: 1799 },
  "kambal": { name: "Double Bed Kambal (Blanket)", price: 3499 },
  "cap": { name: "Men Summer Cap", price: 799 },
  "glasses": { name: "Sunglasses / Goggles", price: 1299 },
  "watch": { name: "Men Wrist Watch", price: 4999 },
  "ring": { name: "Silver Style Ring", price: 1499 },
  "facewash": { name: "Face Wash — Oil Control", price: 649 },
  "cream": { name: "Whitening Cream", price: 899 },
  "vest-set": { name: "Cotton Vest & Shorts Set", price: 1199 },
  "sandal": { name: "Ladies Fancy Sandal", price: 1799 },
  "pumps": { name: "Ladies Pumps Heels", price: 2999 },
  "slippers": { name: "Ladies Home Slippers", price: 999 },
  "ladies-sneakers": { name: "Ladies Sneakers", price: 3499 },
  "ladies-shoes": { name: "Ladies Daily Shoes", price: 2299 },
  "handbag": { name: "Ladies Hand Bag", price: 3999 },
  "perfume": { name: "Long Lasting Perfume", price: 2799 },
  "kids-shoes": { name: "Kids School Shoes", price: 1699 },
  "kids-chapal": { name: "Kids Chapal", price: 899 },
  "kids-boots": { name: "Kids Winter Boots", price: 2499 },
  "kids-pant-shirt": { name: "Kids Pant Shirt Set", price: 1899 },
  "kids-shalwar": { name: "Kids Shalwar Kameez", price: 2199 },
  "men-formal-shoes": { name: "Men Formal Leather Shoes", price: 4499 },
  "men-loafers": { name: "Men Loafers", price: 3499 },
  "men-sandal": { name: "Men Leather Sandal", price: 1799 },
  "kurta": { name: "Men Kurta — Wash & Wear", price: 2999 },
  "waistcoat": { name: "Men Waistcoat", price: 3499 },
  "jeans": { name: "Men Jeans Pant — Slim Fit", price: 2799 },
  "tshirt": { name: "Men T-Shirt — Cotton", price: 1299 },
  "polo": { name: "Men Polo Shirt", price: 1699 },
  "hoodie": { name: "Men Hoodie — Fleece", price: 2999 },
  "sweater": { name: "Men Sweater", price: 2499 },
  "tracksuit": { name: "Men Track Suit", price: 3999 },
  "shorts": { name: "Men Shorts", price: 1199 },
  "belt": { name: "Men Leather Belt", price: 999 },
  "wallet": { name: "Men Wallet", price: 1499 },
  "smart-watch": { name: "Smart Watch — Bluetooth Call", price: 5999 },
  "men-perfume": { name: "Men Perfume — Long Lasting", price: 2499 },
  "body-spray": { name: "Body Spray", price: 899 },
  "attar": { name: "Attar — Alcohol Free", price: 1499 },
  "backpack": { name: "Backpack Bag", price: 2999 },
  "laptop-bag": { name: "Laptop Bag", price: 3999 },
  "travel-bag": { name: "Travel Bag — Bara Size", price: 4499 },
  "kurti": { name: "Ladies Kurti — Printed", price: 2499 },
  "three-piece": { name: "Ladies 3 Piece Suit", price: 5499 },
  "abaya": { name: "Ladies Abaya", price: 3999 },
  "ladies-shawl": { name: "Ladies Shawl", price: 1499 },
  "ladies-jeans": { name: "Ladies Jeans Pant", price: 2799 },
  "ladies-top": { name: "Ladies Top / T-Shirt", price: 1499 },
  "ladies-boots": { name: "Ladies Winter Boots", price: 4499 },
  "ladies-watch": { name: "Ladies Wrist Watch", price: 3999 },
  "clutch": { name: "Ladies Clutch Purse", price: 2499 },
  "shoulder-bag": { name: "Ladies Shoulder Bag", price: 3499 },
  "necklace": { name: "Necklace Set — Jewellery", price: 2499 },
  "bangles": { name: "Bangles Set (Chooriyan)", price: 1299 },
  "makeup-kit": { name: "Makeup Kit — Complete Set", price: 1999 },
  "lipstick": { name: "Lipstick Set — 6 Shades", price: 999 },
  "kids-sandal": { name: "Kids Sandal", price: 1199 },
  "kids-tshirt": { name: "Kids T-Shirt", price: 999 },
  "kids-jeans": { name: "Kids Jeans Pant", price: 1599 },
  "kids-frock": { name: "Girls Frock — Party Wear", price: 2299 },
  "kids-jacket": { name: "Kids Winter Jacket", price: 2799 },
  "kids-cap": { name: "Kids Cap", price: 599 },
  "kids-watch": { name: "Kids Watch", price: 1299 },
  "school-bag": { name: "Kids School Bag", price: 1999 },
};

// Order wali price = base price + Rs.2000 profit (har item par)
const CATALOG: Record<string, { name: string; price: number }> = Object.fromEntries(
  Object.entries(CATALOG_BASE).map(([id, p]) => [id, { name: p.name, price: p.price + PROFIT }]),
);



type FeedProduct = {
  id: string;
  source: "stylo" | "mustafa";
  sourceProductId: string;
  name: string;
  basePrice: number;
  oldBasePrice?: number;
  audience: "Men" | "Ladies" | "Kids";
  group: string;
  sub: string;
  sizes: string[];
  tags: string[];
  imageUrl?: string;
  sourceUrl?: string;
  inStock: boolean;
  updatedAt: string;
};

const cleanText = (value: unknown): string => String(value ?? "").replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
const unique = (values: string[]) => Array.from(new Set(values.map((v) => v.trim()).filter(Boolean)));

function classifyProduct(name: string, categories: string[], productType = "") {
  const text = (name + " " + categories.join(" ") + " " + productType).toLowerCase();
  const audience: "Men" | "Ladies" | "Kids" = /\b(kids?|children|boys?|girls?)\b/.test(text)
    ? "Kids" : /\b(men|mens|male|gents)\b/.test(text) ? "Men" : "Ladies";
  const group = /shoe|sandal|slipper|chappal|chapal|boot|heel|khussa|footwear|sneaker|pump/.test(text)
    ? "Foot Wear" : /bag|backpack|purse|clutch/.test(text) ? "Bags"
    : /watch|jewell|bracelet|necklace|ring|belt|wallet|cap|glasses|sunglass|accessor/.test(text)
      ? "Accessories" : /cream|makeup|lipstick|perfume|spray|attar|cosmetic/.test(text)
        ? "Cosmetics" : "Dresses";
  const sub = categories.length ? categories[categories.length - 1] : (productType || group);
  return { audience, group, sub };
}

function makeTags(group: string, audience: "Men" | "Ladies" | "Kids", sale: boolean, rawTags: string[]) {
  const tags = [...rawTags];
  if (sale) tags.push("Sale");
  if (group === "Foot Wear") tags.push("Shoes");
  if (group === "Dresses") tags.push("Apparels");
  if (group === "Bags") tags.push("Bags");
  if (group === "Accessories" || group === "Cosmetics") tags.push("Accessories");
  if (audience === "Kids") tags.push("Kids");
  return unique(tags);
}

function normalizeShopifyProduct(raw: any, updatedAt: string): FeedProduct | null {
  const variants = Array.isArray(raw?.variants) ? raw.variants : [];
  const availableVariants = variants.filter((v: any) => v?.available !== false);
  const priceValues = availableVariants.map((v: any) => Number(v?.price)).filter((n: number) => Number.isFinite(n) && n > 0);
  const allPriceValues = variants.map((v: any) => Number(v?.price)).filter((n: number) => Number.isFinite(n) && n > 0);
  const basePrice = Math.round(Math.min(...(priceValues.length ? priceValues : allPriceValues)));
  if (!Number.isFinite(basePrice) || basePrice <= 0) return null;
  const compareValues = (availableVariants.length ? availableVariants : variants)
    .map((v: any) => Number(v?.compare_at_price)).filter((n: number) => Number.isFinite(n) && n > basePrice);
  const oldBasePrice = compareValues.length ? Math.round(Math.max(...compareValues)) : undefined;
  const options = Array.isArray(raw?.options) ? raw.options : [];
  const sizeOptionIndex = options.findIndex((o: any) => /size/i.test(String(o?.name ?? "")));
  let sizes: string[] = [];
  if (sizeOptionIndex >= 0) sizes = availableVariants.map((v: any) => String(v?.["option" + (sizeOptionIndex + 1)] ?? ""));
  else if (variants.length > 1) sizes = availableVariants.map((v: any) => [v?.option1, v?.option2, v?.option3].filter(Boolean).join(" / "));
  const categories = [cleanText(raw?.product_type), ...(Array.isArray(raw?.tags) ? raw.tags.map(cleanText) : [])].filter(Boolean);
  const name = cleanText(raw?.title);
  const classified = classifyProduct(name, categories, cleanText(raw?.product_type));
  const rawTags = Array.isArray(raw?.tags) ? raw.tags.map(cleanText) : [];
  const imageUrl = raw?.images?.[0]?.src || raw?.image?.src || undefined;
  return {
    id: "stylo:" + String(raw?.id ?? raw?.handle ?? ""), source: "stylo", sourceProductId: String(raw?.id ?? raw?.handle ?? ""),
    name, basePrice, oldBasePrice, ...classified, sizes: unique(sizes),
    tags: makeTags(classified.group, classified.audience, !!oldBasePrice, rawTags),
    imageUrl, sourceUrl: raw?.handle ? "https://stylo.pk/products/" + raw.handle : undefined,
    inStock: availableVariants.length > 0 || (variants.length === 0 && raw?.available !== false), updatedAt,
  };
}

function normalizeWooProduct(raw: any, updatedAt: string): FeedProduct | null {
  const prices = raw?.prices ?? {};
  const minorUnit = Number(prices?.currency_minor_unit ?? 2);
  const divisor = Math.pow(10, Number.isFinite(minorUnit) ? minorUnit : 2);
  const basePrice = Math.round(Number(prices?.price) / divisor);
  if (!Number.isFinite(basePrice) || basePrice <= 0) return null;
  const regular = Math.round(Number(prices?.regular_price) / divisor);
  const oldBasePrice = Number.isFinite(regular) && regular > basePrice ? regular : undefined;
  const categories = Array.isArray(raw?.categories) ? raw.categories.map((c: any) => cleanText(c?.name)) : [];
  const name = cleanText(raw?.name);
  const classified = classifyProduct(name, categories, cleanText(raw?.type));
  const attributes = Array.isArray(raw?.attributes) ? raw.attributes : [];
  const sizeAttr = attributes.find((a: any) => /size/i.test(String(a?.name ?? "")));
  const sizes = sizeAttr && Array.isArray(sizeAttr.terms)
    ? sizeAttr.terms.map((t: any) => cleanText(t?.name ?? t))
    : attributes.flatMap((a: any) => Array.isArray(a?.terms) ? a.terms.map((t: any) => cleanText(t?.name ?? t)) : []);
  const tags = Array.isArray(raw?.tags) ? raw.tags.map((t: any) => cleanText(t?.name ?? t)) : [];
  return {
    id: "mustafa:" + String(raw?.id ?? raw?.slug ?? ""), source: "mustafa", sourceProductId: String(raw?.id ?? raw?.slug ?? ""),
    name, basePrice, oldBasePrice, ...classified, sizes: unique(sizes),
    tags: makeTags(classified.group, classified.audience, !!oldBasePrice, tags),
    imageUrl: raw?.images?.[0]?.src || undefined, sourceUrl: raw?.permalink || undefined,
    inStock: raw?.is_in_stock !== false && raw?.is_purchasable !== false, updatedAt,
  };
}

async function fetchJson(url: string) {
  const response = await fetch(url, { headers: { Accept: "application/json", "User-Agent": "SeemanStylo-CatalogSync/1.0" } });
  if (!response.ok) throw new Error("Feed request failed (HTTP " + response.status + "): " + url);
  return { data: await response.json() as any, headers: response.headers };
}

async function fetchStyloFeed(updatedAt: string): Promise<FeedProduct[]> {
  const result: FeedProduct[] = [];
  for (let page = 1; page <= 100; page++) {
    const { data } = await fetchJson("https://stylo.pk/products.json?limit=250&page=" + page);
    const products = Array.isArray(data?.products) ? data.products : [];
    if (!products.length) break;
    for (const raw of products) {
      const item = normalizeShopifyProduct(raw, updatedAt);
      if (item) result.push(item);
    }
    // Do not stop on a short page: Shopify storefront feeds can return short pages mid-catalog.
  }
  if (!result.length) throw new Error("Stylo feed returned no products; existing catalogue was kept.");
  return result;
}

async function fetchMustafaFeed(updatedAt: string): Promise<FeedProduct[]> {
  const first = await fetchJson("https://mustafakhattakfabrics.com/wp-json/wc/store/v1/products?per_page=100&page=1");
  const totalHeader = first.headers.get("X-WP-TotalPages");
  const totalPages = totalHeader ? Math.min(200, Math.max(1, Number(totalHeader))) : 200;
  const pages: any[][] = [Array.isArray(first.data) ? first.data : []];
  for (let page = 2; page <= totalPages; page++) {
    const { data } = await fetchJson("https://mustafakhattakfabrics.com/wp-json/wc/store/v1/products?per_page=100&page=" + page);
    if (!Array.isArray(data) || data.length === 0) break;
    pages.push(data);
    if (!totalHeader && data.length < 100) break;
  }
  const result: FeedProduct[] = [];
  for (const page of pages) for (const raw of page) {
    const item = normalizeWooProduct(raw, updatedAt);
    if (item) result.push(item);
  }
  if (!result.length) throw new Error("Mustafa Khattak Fabrics feed returned no products; existing catalogue was kept.");
  return result;
}

async function persistFeed(db: any, source: "stylo" | "mustafa", products: FeedProduct[], updatedAt: string) {
  for (let start = 0; start < products.length; start += 75) {
    const batch = products.slice(start, start + 75).map((p) => ({
      id: p.id, source: p.source, source_product_id: p.sourceProductId, name: p.name,
      base_price: p.basePrice, old_base_price: p.oldBasePrice ?? null, audience: p.audience,
      product_group: p.group, subcategory: p.sub, sizes: JSON.stringify(p.sizes), tags: JSON.stringify(p.tags),
      image_url: p.imageUrl ?? null, source_url: p.sourceUrl ?? null, in_stock: p.inStock ? 1 : 0,
      updated_at: updatedAt,
    }));
    await db.run(sql`INSERT INTO supplier_products
      (id, source, source_product_id, name, base_price, old_base_price, audience, product_group, subcategory, sizes, tags, image_url, source_url, in_stock, active, updated_at)
      SELECT json_extract(value, '$.id'), json_extract(value, '$.source'), json_extract(value, '$.source_product_id'),
        json_extract(value, '$.name'), json_extract(value, '$.base_price'), json_extract(value, '$.old_base_price'),
        json_extract(value, '$.audience'), json_extract(value, '$.product_group'), json_extract(value, '$.subcategory'),
        json_extract(value, '$.sizes'), json_extract(value, '$.tags'), json_extract(value, '$.image_url'),
        json_extract(value, '$.source_url'), json_extract(value, '$.in_stock'), 1, json_extract(value, '$.updated_at')
      FROM json_each(${JSON.stringify(batch)}) WHERE 1
      ON CONFLICT(id) DO UPDATE SET
        name=excluded.name, base_price=excluded.base_price, old_base_price=excluded.old_base_price,
        audience=excluded.audience, product_group=excluded.product_group, subcategory=excluded.subcategory,
        sizes=excluded.sizes, tags=excluded.tags, image_url=excluded.image_url, source_url=excluded.source_url,
        in_stock=excluded.in_stock, active=1, updated_at=excluded.updated_at`);
  }
  await db.run(sql`UPDATE supplier_products SET active = 0 WHERE source = ${source} AND updated_at != ${updatedAt}`);
}

function toStoreProduct(row: any): StoreProduct {
  const old = row.old_base_price == null ? undefined : Number(row.old_base_price) + PROFIT;
  return {
    id: row.id, name: row.name, audience: row.audience, group: row.product_group, sub: row.subcategory,
    price: Number(row.base_price) + PROFIT, old,
    sizes: JSON.parse(row.sizes || "[]") as string[], tags: JSON.parse(row.tags || "[]") as string[],
    img: row.image_url || undefined, tile: "#f3e8ff", note: "", sourceUrl: row.source_url || undefined,
  };
}


type OrderRow = {
  id: number; customer_name: string; phone: string; address: string; city: string;
  note: string; items: string; total: number; status: string; created_at: string;
};

const toOrder = (row: OrderRow): Order => ({
  id: row.id,
  customerName: row.customer_name,
  phone: row.phone,
  address: row.address,
  city: row.city,
  note: row.note,
  items: JSON.parse(row.items) as OrderItem[],
  total: row.total,
  status: row.status,
  createdAt: row.created_at,
});

export const handlers = defineHandlers(api, {
  async listProducts(_input, { db }) {
    const rows = await db.all<any>(sql`SELECT * FROM supplier_products WHERE active = 1 AND in_stock = 1 ORDER BY name ASC`);
    return rows.map(toStoreProduct);
  },

  async syncSupplierFeeds(_input, { db, getUser }) {
    if (!getUser()?.isOwner) throw new Invalid("Supplier feeds sirf shop owner sync kar sakta hai.");
    const syncedAt = new Date().toISOString();
    let styloCount = 0;
    let mustafaCount = 0;
    const errors: string[] = [];
    try {
      const products = await fetchStyloFeed(syncedAt);
      await persistFeed(db, "stylo", products, syncedAt);
      styloCount = products.length;
    } catch (error) {
      errors.push("Stylo.pk: " + (error instanceof Error ? error.message : "Unknown feed error"));
    }
    try {
      const products = await fetchMustafaFeed(syncedAt);
      await persistFeed(db, "mustafa", products, syncedAt);
      mustafaCount = products.length;
    } catch (error) {
      errors.push("Mustafa Khattak Fabrics: " + (error instanceof Error ? error.message : "Unknown feed error"));
    }
    const result: FeedSyncResult = { styloCount, mustafaCount, errors, syncedAt };
    return result;
  },

  async placeOrder({ customerName, phone, address, city, note, items }, { db }) {
    const priced: OrderItem[] = await Promise.all(items.map(async (item) => {
      const feedProduct = item.id.startsWith("stylo:") || item.id.startsWith("mustafa:")
        ? await db.first<any>(sql`SELECT name, base_price FROM supplier_products WHERE id = ${item.id} AND active = 1 AND in_stock = 1`)
        : null;
      const fallback = CATALOG[item.id];
      const product = feedProduct
        ? { name: feedProduct.name, price: Number(feedProduct.base_price) + PROFIT }
        : fallback;
      if (!product) throw new Invalid("Cart mein ek product ab available nahi hai. Cart check kar ke dobara try karein.");
      return { id: item.id, name: product.name, size: item.size, qty: item.qty, price: product.price };
    }));
    const total = priced.reduce((sum, item) => sum + item.price * item.qty, 0);
    const row = await db.first<OrderRow>(
      sql`INSERT INTO orders (customer_name, phone, address, city, note, items, total)
          VALUES (${customerName}, ${phone}, ${address}, ${city}, ${note}, ${JSON.stringify(priced)}, ${total})
          RETURNING *`,
    );
    return toOrder(row!);
  },

  async listOrders(_input, { db, getUser }) {
    if (!getUser()?.isOwner) throw new Invalid("Orders sirf shop owner dekh sakta hai.");
    const rows = await db.all<OrderRow>(sql`SELECT * FROM orders ORDER BY id DESC LIMIT 200`);
    return rows.map(toOrder);
  },

  async setOrderStatus({ id, status }, { db, getUser }) {
    if (!getUser()?.isOwner) throw new Invalid("Order status sirf shop owner badal sakta hai.");
    const row = await db.first<OrderRow>(
      sql`UPDATE orders SET status = ${status} WHERE id = ${id} RETURNING *`,
    );
    if (!row) throw new NotFound("Ye order nahi mila.");
    return toOrder(row);
  },

  async subscribeEmail({ email }, { db }) {
    await db.run(sql`INSERT OR IGNORE INTO subscribers (email) VALUES (${email.toLowerCase()})`);
    return { ok: true };
  },
});
