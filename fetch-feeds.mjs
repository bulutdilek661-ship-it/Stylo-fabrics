// Supplier products lata hai aur public/products.json banata hai
import { mkdir, writeFile } from "node:fs/promises";

const PROFIT = 2000, MAX = 1000; // har supplier se zyada se zyada MAX products
const LIVE = "https://bulutdilek661-ship-it.github.io/Stylo-fabrics/products.json";
const clean = (v) => String(v ?? "").replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&#8211;/g, "-").replace(/\s+/g, " ").trim();
const uniq = (a) => [...new Set(a.map(clean).filter((s) => s && s !== "Default Title"))];

async function get(url) {
  const r = await fetch(url, { headers: { Accept: "application/json", "User-Agent": "SeemanStylo-CatalogSync/1.0" }, signal: AbortSignal.timeout(30000) });
  if (!r.ok) throw new Error("HTTP " + r.status + " " + url);
  return r.json();
}

function make(id, name, cats, price, regular, sizes, img, url) {
  if (!(price > 0)) return null;
  const text = (name + " " + cats.join(" ")).toLowerCase();
  const audience = /\b(kids?|children|boys?|girls?)\b/.test(text) ? "Kids" : /\b(men|mens|male|gents)\b/.test(text) ? "Men" : "Ladies";
  const group = /shoe|sandal|slipper|chappal|chapal|boot|heel|khussa|footwear|sneaker|pump/.test(text) ? "Foot Wear"
    : /\b(bags?|handbags?|backpack|purse|clutch)\b/.test(text) ? "Bags"
    : /\b(watch(es)?|jewell?ery|bracelet|necklace|rings?|earrings?|belts?|wallets?|caps?|sunglass(es)?|accessor\w*)\b/.test(text) ? "Accessories"
    : /cream|makeup|lipstick|perfume|fragrance|attar|cosmetic/.test(text) ? "Cosmetics" : "Dresses";
  const sale = regular > price;
  const tags = [{ "Foot Wear": "Shoes", Dresses: "Apparels", Bags: "Bags", Accessories: "Accessories", Cosmetics: "Accessories" }[group]];
  if (sale) tags.push("Sale");
  if (audience === "Kids") tags.push("Kids");
  const s = uniq(sizes);
  return { id, name, audience, group, sub: cats[0] || group, price: price + PROFIT, old: sale ? regular + PROFIT : undefined,
    sizes: s.length ? s : undefined, tags, img, tile: "#f3e8ff", note: "", sourceUrl: url };
}

async function stylo() {
  const out = [];
  for (let page = 1; page <= 40 && out.length < MAX; page++) {
    const list = (await get("https://stylo.pk/products.json?limit=250&page=" + page)).products || [];
    if (!list.length) break;
    for (const p of list) {
      const v = (p.variants || []).filter((x) => x.available !== false);
      if (!v.length) continue;
      const si = (p.options || []).findIndex((o) => /size/i.test(o.name));
      const item = make("stylo:" + p.id, clean(p.title), uniq([p.product_type, ...(p.tags || [])]),
        Math.round(Math.min(...v.map((x) => Number(x.price)))),
        Math.round(Math.max(0, ...v.map((x) => Number(x.compare_at_price) || 0))),
        si >= 0 ? v.map((x) => x["option" + (si + 1)]) : [], p.images?.[0]?.src, "https://stylo.pk/products/" + p.handle);
      if (item) out.push(item);
    }
  }
  return out.slice(0, MAX);
}

async function mustafa() {
  const out = [];
  for (let page = 1; page <= 20 && out.length < MAX; page++) {
    const list = await get("https://mustafakhattakfabrics.com/wp-json/wc/store/v1/products?per_page=100&page=" + page);
    for (const p of list) {
      if (p.is_in_stock === false || p.is_purchasable === false) continue;
      const div = 10 ** (p.prices?.currency_minor_unit ?? 2);
      const size = (p.attributes || []).find((a) => /size/i.test(a.name));
      const item = make("mustafa:" + p.id, clean(p.name), uniq((p.categories || []).map((c) => c.name)),
        Math.round(Number(p.prices?.price) / div), Math.round(Number(p.prices?.regular_price) / div),
        (size?.terms || []).map((t) => t.name), p.images?.[0]?.src, p.permalink);
      if (item) out.push(item);
    }
    if (list.length < 100) break;
  }
  return out.slice(0, MAX);
}

// Koi supplier fail ho to us ke purane products rakhe jate hain
const previous = await get(LIVE).catch(() => []);
const all = [];
for (const [name, fn] of [["stylo", stylo], ["mustafa", mustafa]]) {
  let items = [];
  try { items = await fn(); } catch (e) { console.log("::warning::" + name + " feed fail: " + e.message); }
  if (!items.length) items = previous.filter((p) => p.id.startsWith(name + ":"));
  console.log("::notice::" + name + ": " + items.length + " products");
  all.push(...items);
}
await mkdir("public", { recursive: true });
await writeFile("public/products.json", JSON.stringify(all));
