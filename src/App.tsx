import { useEffect, useMemo, useState } from "react";
import {
  Search, ShoppingBag, Menu, X, Facebook, Instagram, Youtube, Linkedin,
  Plus, Minus, Trash2, Eye, Shirt, Footprints, Glasses, Sparkles, Check, Mail,
  Phone, ClipboardList, Truck, ArrowLeft, CheckCircle2,
  ShieldCheck, RefreshCcw, Headset, BadgePercent,
} from "lucide-react";
type OrderItem={id:string;name:string;size:string;qty:number;price:number};
type Order={id:number;customerName:string;phone:string;address:string;city:string;note:string;items:OrderItem[];total:number;status:string;createdAt:string};
import logoImg from "./assets/81b485e85be7900e-image_ca72de068b84.webp";


// Real shop info (owner ki di hui)
const SHOP = {
  name: "Seeman Stylo",
  phoneDisplay: "03414006443",
  phoneHref: "tel:+923414006443",
  email: "dawathaqpalgai@gmail.com",
  instagram: "https://www.instagram.com/farwa_nayab",
  instagramHandle: "@farwa_nayab",
  youtube: "https://youtube.com/@aliainframes?si=7a3BHL-ZnudqDiQf",
  youtubeHandle: "@aliainframes",
};
import peshawariImg from "./assets/6057ca5d93e2a352-image_8b99845f763c.webp";
import khussaImg from "./assets/680278fd8d4942f4-image_c5e9bdcb1cac.webp";
import kidsSneakersImg from "./assets/cea6023241ead9cc-image_838d8df574e8.webp";
import shalwarImg from "./assets/fb34aa1869ab1025-image_d4c0df12a087.webp";

type Audience = "Men" | "Ladies" | "Kids";
type Product = {
  id: string; name: string; audience: Audience; group: string; sub: string;
  price: number; old?: number; sizes?: string[]; tags: string[];
  img?: string; tile: string; note: string;
};

// Tabs kam rakhe hain — sirf main categories
const MENU = ["Sale", "Shoes", "Apparels", "Bags", "Accessories", "Kids"];

// Har item par Rs.2000 profit add hai (double shipping cover karne ke liye).
// Neeche wali prices base prices hain, customer ko base + 2000 dikhega.
const PROFIT = 1000;
const PRODUCTS_BASE: Product[] = [
  { id: "khussa", name: "Embroidered Leather Khussa for Women", audience: "Ladies", group: "Footwear", sub: "Khussa", price: 1199, old: 2400, sizes: ["36", "37", "38", "39", "40", "41"], tags: ["Sale", "Online Exclusive", "Shoes", "Summer"], img: khussaImg, tile: "#ffe3f1", note: "Rang-birangi karhai, naram sole — mehndi aur Eid ke liye best." },
  { id: "peshawari", name: "Brown Leather Peshawari Chappal", audience: "Men", group: "Footwear", sub: "Peshawari Chapli", price: 2499, old: 3999, sizes: ["40", "41", "42", "43", "44"], tags: ["Sale", "Shoes", "Summer"], img: peshawariImg, tile: "#f3e2cf", note: "Asli leather, mazboot silai — roz ke istemal ke liye." },
  { id: "kids-sneakers", name: "Colorful Kids Sneakers", audience: "Kids", group: "Footwear", sub: "Shoes", price: 1999, old: 2999, sizes: ["28", "30", "32", "34"], tags: ["Sale", "New In", "Shoes", "Kids", "Summer"], img: kidsSneakersImg, tile: "#e0f2fe", note: "Halke aur comfortable — school aur khel dono ke liye." },
  { id: "shalwar-qameez", name: "Men Shalwar Kameez — Premium Cotton", audience: "Men", group: "Dresses", sub: "Shalwar Kameez", price: 4499, old: 6499, sizes: ["S", "M", "L", "XL"], tags: ["Sale", "Apparels", "Online Exclusive"], img: shalwarImg, tile: "#e7f0e4", note: "Naram cotton, saaf silai — Jummah aur dawat dono ke liye." },
  { id: "charsadda", name: "Charsadda Chappal — Double Sole", audience: "Men", group: "Footwear", sub: "Charsadda Chapli", price: 2199, old: 3200, sizes: ["40", "41", "42", "43"], tags: ["Sale", "Shoes"], tile: "#efe0d2", note: "Double sole, zyada aram aur zyada chalne wali." },
  { id: "men-boots", name: "Men Leather Boots", audience: "Men", group: "Footwear", sub: "Boots", price: 5499, old: 7999, sizes: ["41", "42", "43", "44"], tags: ["Sale", "Shoes", "Winters"], tile: "#e8ddd5", note: "Sardi aur barish ke liye garam, mazboot grip." },
  { id: "men-shoes", name: "Men Running Shoes", audience: "Men", group: "Footwear", sub: "Shoes", price: 3999, sizes: ["40", "41", "42", "43", "44"], tags: ["New In", "Shoes", "Summer"], tile: "#dbeafe", note: "Breathable mesh, halka weight." },
  { id: "men-chapal", name: "Men Daily Chappal", audience: "Men", group: "Footwear", sub: "Chappal", price: 999, old: 1499, sizes: ["40", "41", "42", "43"], tags: ["Sale", "Shoes", "Summer"], tile: "#fef3c7", note: "Ghar aur bazaar ke liye aram-deh chappal." },
  { id: "shirt", name: "Men Formal Shirt", audience: "Men", group: "Dresses", sub: "Shirts", price: 1999, old: 2799, sizes: ["S", "M", "L", "XL"], tags: ["Sale", "Apparels"], tile: "#e0e7ff", note: "Office ke liye wrinkle-free shirt." },
  { id: "pant", name: "Men Dress Pant", audience: "Men", group: "Dresses", sub: "Pant", price: 2499, sizes: ["30", "32", "34", "36"], tags: ["Apparels", "New In"], tile: "#e5e7eb", note: "Stretch fabric, perfect fitting." },
  { id: "jacket", name: "Men Winter Jacket", audience: "Men", group: "Dresses", sub: "Jackets", price: 5999, old: 8999, sizes: ["M", "L", "XL"], tags: ["Sale", "Apparels", "Winters"], tile: "#dbeafe", note: "Garam lining, hawa rokne wali jacket." },
  { id: "shawl", name: "Woolen Shawl", audience: "Men", group: "Dresses", sub: "Shawl", price: 1799, old: 2499, tags: ["Sale", "Apparels", "Winters"], tile: "#f3e8ff", note: "Naram oon, sardi mein poora garam." },
  { id: "kambal", name: "Double Bed Kambal (Blanket)", audience: "Men", group: "Dresses", sub: "Kambal", price: 3499, old: 4999, tags: ["Sale", "Winters"], tile: "#ffedd5", note: "Mota aur garam kambal, double bed size." },
  { id: "cap", name: "Men Summer Cap", audience: "Men", group: "Accessories", sub: "Caps", price: 799, old: 1199, tags: ["Sale", "Accessories", "Summer"], tile: "#fef9c3", note: "Dhoop se bachao, adjustable strap." },
  { id: "glasses", name: "Sunglasses / Goggles", audience: "Men", group: "Accessories", sub: "Glasses", price: 1299, tags: ["Accessories", "Summer", "New In"], tile: "#cffafe", note: "UV protection ke saath stylish frame." },
  { id: "watch", name: "Men Wrist Watch", audience: "Men", group: "Accessories", sub: "Watches", price: 4999, old: 7499, tags: ["Sale", "Accessories", "Online Exclusive"], tile: "#e2e8f0", note: "Steel strap, pani se mehfooz design." },
  { id: "ring", name: "Silver Style Ring", audience: "Men", group: "Accessories", sub: "Rings", price: 1499, tags: ["Accessories", "Online Exclusive"], tile: "#f1f5f9", note: "Roz pehenne ke liye mazboot ring." },
  { id: "facewash", name: "Face Wash — Oil Control", audience: "Men", group: "Cosmetics", sub: "Face Wash", price: 649, old: 899, tags: ["Sale", "Summer"], tile: "#dcfce7", note: "Chehra fresh aur oil-free rakhe." },
  { id: "cream", name: "Whitening Cream", audience: "Men", group: "Cosmetics", sub: "Whitening Cream", price: 899, old: 1299, tags: ["Sale", "Online Exclusive"], tile: "#fdf2f8", note: "Rozana istemal ke liye halki cream." },
  { id: "vest-set", name: "Cotton Vest & Shorts Set", audience: "Men", group: "Under Garments", sub: "Under Garments", price: 1199, old: 1699, sizes: ["M", "L", "XL"], tags: ["Sale", "Under Garments", "Summer"], tile: "#f8fafc", note: "100% cotton, garmi mein aram-deh." },
  { id: "sandal", name: "Ladies Fancy Sandal", audience: "Ladies", group: "Footwear", sub: "Sandal", price: 1799, old: 2599, sizes: ["36", "37", "38", "39", "40"], tags: ["Sale", "Shoes", "Summer"], tile: "#ffe4e6", note: "Party aur roz ke liye chamakdar sandal." },
  { id: "pumps", name: "Ladies Pumps Heels", audience: "Ladies", group: "Footwear", sub: "Pumps", price: 2999, sizes: ["36", "37", "38", "39"], tags: ["New In", "Shoes", "Online Exclusive"], tile: "#fae8ff", note: "Elegant heel, aram-deh sole." },
  { id: "slippers", name: "Ladies Home Slippers", audience: "Ladies", group: "Footwear", sub: "Slippers", price: 999, old: 1399, sizes: ["36", "37", "38", "39"], tags: ["Sale", "Shoes"], tile: "#fef3c7", note: "Naram sole, ghar ke liye best." },
  { id: "ladies-sneakers", name: "Ladies Sneakers", audience: "Ladies", group: "Footwear", sub: "Sneakers", price: 3499, old: 4799, sizes: ["36", "37", "38", "39", "40"], tags: ["Sale", "New In", "Shoes", "Summer"], tile: "#e0f2fe", note: "Walk aur gym ke liye halke sneakers." },
  { id: "ladies-shoes", name: "Ladies Daily Shoes", audience: "Ladies", group: "Footwear", sub: "Shoes", price: 2299, sizes: ["36", "37", "38", "39"], tags: ["Shoes", "New In"], tile: "#ffedd5", note: "Poora din aram se pehnein." },
  { id: "handbag", name: "Ladies Hand Bag", audience: "Ladies", group: "Bags", sub: "Bags", price: 3999, old: 5999, tags: ["Sale", "Bags", "Online Exclusive"], tile: "#ffe3f1", note: "Bara size, mobile aur makeup ke liye alag pocket." },
  { id: "perfume", name: "Long Lasting Perfume", audience: "Ladies", group: "Fragrances", sub: "Fragrances", price: 2799, old: 3999, tags: ["Sale", "Fragrances", "Online Exclusive"], tile: "#f3e8ff", note: "Poora din rehne wali khushbu." },
  { id: "kids-shoes", name: "Kids School Shoes", audience: "Kids", group: "Footwear", sub: "Shoes", price: 1699, old: 2299, sizes: ["28", "30", "32", "34"], tags: ["Sale", "Shoes", "Kids"], tile: "#e5e7eb", note: "Mazboot sole, school ke liye." },
  { id: "kids-chapal", name: "Kids Chappal", audience: "Kids", group: "Footwear", sub: "Chappal", price: 899, old: 1199, sizes: ["26", "28", "30", "32"], tags: ["Sale", "Shoes", "Kids", "Summer"], tile: "#fef9c3", note: "Halki aur rang-birangi chappal." },
  { id: "kids-boots", name: "Kids Winter Boots", audience: "Kids", group: "Footwear", sub: "Boots", price: 2499, old: 3499, sizes: ["28", "30", "32"], tags: ["Sale", "Shoes", "Kids", "Winters"], tile: "#dbeafe", note: "Sardi mein paon garam rakhein." },
  { id: "kids-pant-shirt", name: "Kids Pant Shirt Set", audience: "Kids", group: "Dresses", sub: "Pant Shirt", price: 1899, old: 2699, sizes: ["4Y", "6Y", "8Y", "10Y"], tags: ["Sale", "Apparels", "Kids"], tile: "#dcfce7", note: "Party ke liye ready set." },
  { id: "kids-shalwar", name: "Kids Shalwar Kameez", audience: "Kids", group: "Dresses", sub: "Shalwar Kameez", price: 2199, sizes: ["4Y", "6Y", "8Y", "10Y"], tags: ["Apparels", "Kids", "New In"], tile: "#ffedd5", note: "Eid ke liye naram cotton." },
  // ---- Stylo feed: baqi sab items (shoes, dresses, shirts, pants, watches, bags, sab kuch) ----
  { id: "men-formal-shoes", name: "Men Formal Leather Shoes", audience: "Men", group: "Footwear", sub: "Shoes", price: 4499, old: 6499, sizes: ["40", "41", "42", "43", "44"], tags: ["Sale", "Shoes"], tile: "#e8ddd5", note: "Office aur shadi ke liye chamakdar leather." },
  { id: "men-loafers", name: "Men Loafers", audience: "Men", group: "Footwear", sub: "Shoes", price: 3499, old: 4999, sizes: ["40", "41", "42", "43"], tags: ["Sale", "Shoes"], tile: "#f3e2cf", note: "Bina lace, asaan pehenne wale loafers." },
  { id: "men-sandal", name: "Men Leather Sandal", audience: "Men", group: "Footwear", sub: "Chappal", price: 1799, old: 2499, sizes: ["40", "41", "42", "43", "44"], tags: ["Sale", "Shoes", "Summer"], tile: "#fef3c7", note: "Garmi ke liye hawa-daar sandal." },
  { id: "kurta", name: "Men Kurta — Wash & Wear", audience: "Men", group: "Dresses", sub: "Shalwar Kameez", price: 2999, old: 3999, sizes: ["S", "M", "L", "XL"], tags: ["Sale", "Apparels"], tile: "#e7f0e4", note: "Saaf silai, roz aur Jummah ke liye." },
  { id: "waistcoat", name: "Men Waistcoat", audience: "Men", group: "Dresses", sub: "Jackets", price: 3499, old: 4799, sizes: ["S", "M", "L", "XL"], tags: ["Sale", "Apparels"], tile: "#e0e7ff", note: "Shalwar kameez ke upar royal look." },
  { id: "jeans", name: "Men Jeans Pant — Slim Fit", audience: "Men", group: "Dresses", sub: "Pant", price: 2799, old: 3799, sizes: ["30", "32", "34", "36"], tags: ["Sale", "Apparels"], tile: "#dbeafe", note: "Stretch denim, perfect fitting." },
  { id: "tshirt", name: "Men T-Shirt — Cotton", audience: "Men", group: "Dresses", sub: "Shirts", price: 1299, old: 1899, sizes: ["S", "M", "L", "XL"], tags: ["Sale", "Apparels", "Summer"], tile: "#fef9c3", note: "Naram cotton, garmi ke liye best." },
  { id: "polo", name: "Men Polo Shirt", audience: "Men", group: "Dresses", sub: "Shirts", price: 1699, old: 2399, sizes: ["S", "M", "L", "XL"], tags: ["Sale", "Apparels"], tile: "#dcfce7", note: "Collar wali smart polo." },
  { id: "hoodie", name: "Men Hoodie — Fleece", audience: "Men", group: "Dresses", sub: "Jackets", price: 2999, old: 4299, sizes: ["M", "L", "XL"], tags: ["Sale", "Apparels", "Winters"], tile: "#f3e8ff", note: "Garam fleece, sardi ke liye." },
  { id: "sweater", name: "Men Sweater", audience: "Men", group: "Dresses", sub: "Jackets", price: 2499, old: 3499, sizes: ["M", "L", "XL"], tags: ["Sale", "Apparels", "Winters"], tile: "#ffedd5", note: "Naram oon wala sweater." },
  { id: "tracksuit", name: "Men Track Suit", audience: "Men", group: "Dresses", sub: "Pant Shirt", price: 3999, old: 5499, sizes: ["M", "L", "XL"], tags: ["Sale", "Apparels"], tile: "#e0f2fe", note: "Walk aur gym ke liye pura set." },
  { id: "shorts", name: "Men Shorts", audience: "Men", group: "Dresses", sub: "Pant", price: 1199, old: 1699, sizes: ["M", "L", "XL"], tags: ["Sale", "Apparels", "Summer"], tile: "#cffafe", note: "Garmi mein aram-deh shorts." },
  { id: "belt", name: "Men Leather Belt", audience: "Men", group: "Accessories", sub: "Accessories", price: 999, old: 1499, tags: ["Sale", "Accessories"], tile: "#f3e2cf", note: "Mazboot buckle, asli leather look." },
  { id: "wallet", name: "Men Wallet", audience: "Men", group: "Accessories", sub: "Accessories", price: 1499, old: 2199, tags: ["Sale", "Accessories"], tile: "#e8ddd5", note: "Cards aur cash ke liye alag khane." },
  { id: "smart-watch", name: "Smart Watch — Bluetooth Call", audience: "Men", group: "Accessories", sub: "Watches", price: 5999, old: 8999, tags: ["Sale", "Accessories", "Online Exclusive"], tile: "#e2e8f0", note: "Call, steps aur heart rate — sab kuch." },
  { id: "men-perfume", name: "Men Perfume — Long Lasting", audience: "Men", group: "Fragrances", sub: "Fragrances", price: 2499, old: 3499, tags: ["Sale", "Accessories"], tile: "#e0e7ff", note: "Poora din rehne wali mardana khushbu." },
  { id: "body-spray", name: "Body Spray", audience: "Men", group: "Fragrances", sub: "Fragrances", price: 899, old: 1299, tags: ["Sale", "Accessories", "Summer"], tile: "#dcfce7", note: "Fresh khushbu, roz ke liye." },
  { id: "attar", name: "Attar — Alcohol Free", audience: "Men", group: "Fragrances", sub: "Fragrances", price: 1499, tags: ["Accessories", "New In"], tile: "#fef3c7", note: "Namaz aur roz ke liye halki khushbu." },
  { id: "backpack", name: "Backpack Bag", audience: "Men", group: "Bags", sub: "Bags", price: 2999, old: 4499, tags: ["Sale", "Bags"], tile: "#dbeafe", note: "College aur safar ke liye bara bag." },
  { id: "laptop-bag", name: "Laptop Bag", audience: "Men", group: "Bags", sub: "Bags", price: 3999, old: 5499, tags: ["Sale", "Bags"], tile: "#e5e7eb", note: "Laptop ke liye padded hifazat." },
  { id: "travel-bag", name: "Travel Bag — Bara Size", audience: "Men", group: "Bags", sub: "Bags", price: 4499, old: 6499, tags: ["Sale", "Bags"], tile: "#ffedd5", note: "Safar ke liye mazboot bara bag." },
  { id: "kurti", name: "Ladies Kurti — Printed", audience: "Ladies", group: "Dresses", sub: "Kurti", price: 2499, old: 3499, sizes: ["S", "M", "L"], tags: ["Sale", "Apparels"], tile: "#ffe3f1", note: "Rang-birangi print, naram kapra." },
  { id: "three-piece", name: "Ladies 3 Piece Suit", audience: "Ladies", group: "Dresses", sub: "3 Piece Suit", price: 5499, old: 7999, sizes: ["S", "M", "L"], tags: ["Sale", "Apparels", "Online Exclusive"], tile: "#fae8ff", note: "Kameez, shalwar aur dupatta — pura set." },
  { id: "abaya", name: "Ladies Abaya", audience: "Ladies", group: "Dresses", sub: "Abaya", price: 3999, old: 5499, sizes: ["52", "54", "56"], tags: ["Sale", "Apparels"], tile: "#f1f5f9", note: "Naram georgette, saaf silai." },
  { id: "ladies-shawl", name: "Ladies Shawl", audience: "Ladies", group: "Dresses", sub: "Shawl", price: 1499, old: 2199, tags: ["Sale", "Apparels", "Winters"], tile: "#ffe4e6", note: "Sardi ke liye garam shawl." },
  { id: "ladies-jeans", name: "Ladies Jeans Pant", audience: "Ladies", group: "Dresses", sub: "Pant", price: 2799, old: 3799, sizes: ["28", "30", "32", "34"], tags: ["Sale", "Apparels"], tile: "#dbeafe", note: "Stretch denim, aram-deh fitting." },
  { id: "ladies-top", name: "Ladies Top / T-Shirt", audience: "Ladies", group: "Dresses", sub: "Shirts", price: 1499, old: 2099, sizes: ["S", "M", "L"], tags: ["Sale", "Apparels", "Summer"], tile: "#fef9c3", note: "Roz ke liye halki aur naram." },
  { id: "ladies-boots", name: "Ladies Winter Boots", audience: "Ladies", group: "Footwear", sub: "Boots", price: 4499, old: 6299, sizes: ["36", "37", "38", "39", "40"], tags: ["Sale", "Shoes", "Winters"], tile: "#e8ddd5", note: "Sardi mein garam aur stylish." },
  { id: "ladies-watch", name: "Ladies Wrist Watch", audience: "Ladies", group: "Accessories", sub: "Watches", price: 3999, old: 5999, tags: ["Sale", "Accessories"], tile: "#ffe3f1", note: "Chamakdar dial, tohfe ke liye best." },
  { id: "clutch", name: "Ladies Clutch Purse", audience: "Ladies", group: "Bags", sub: "Bags", price: 2499, old: 3499, tags: ["Sale", "Bags"], tile: "#fae8ff", note: "Shadi aur party ke liye chamakdar clutch." },
  { id: "shoulder-bag", name: "Ladies Shoulder Bag", audience: "Ladies", group: "Bags", sub: "Bags", price: 3499, old: 4999, tags: ["Sale", "Bags"], tile: "#ffe4e6", note: "Roz ke istemal ke liye mazboot bag." },
  { id: "necklace", name: "Necklace Set — Jewellery", audience: "Ladies", group: "Accessories", sub: "Jewellery", price: 2499, old: 3999, tags: ["Sale", "Accessories"], tile: "#fef3c7", note: "Shadi ke liye pura set." },
  { id: "bangles", name: "Bangles Set (Chooriyan)", audience: "Ladies", group: "Accessories", sub: "Jewellery", price: 1299, old: 1999, sizes: ["2.4", "2.6", "2.8"], tags: ["Sale", "Accessories"], tile: "#ffe3f1", note: "Rang-birangi chooriyon ka set." },
  { id: "makeup-kit", name: "Makeup Kit — Complete Set", audience: "Ladies", group: "Cosmetics", sub: "Makeup", price: 1999, old: 2999, tags: ["Sale", "Accessories"], tile: "#fdf2f8", note: "Foundation, lipstick, powder — sab ek kit mein." },
  { id: "lipstick", name: "Lipstick Set — 6 Shades", audience: "Ladies", group: "Cosmetics", sub: "Makeup", price: 999, old: 1499, tags: ["Sale", "Accessories"], tile: "#ffe4e6", note: "Har mauqe ke liye alag rang." },
  { id: "kids-sandal", name: "Kids Sandal", audience: "Kids", group: "Footwear", sub: "Chappal", price: 1199, old: 1699, sizes: ["26", "28", "30", "32"], tags: ["Sale", "Shoes", "Kids", "Summer"], tile: "#fef9c3", note: "Garmi ke liye hawa-daar sandal." },
  { id: "kids-tshirt", name: "Kids T-Shirt", audience: "Kids", group: "Dresses", sub: "Pant Shirt", price: 999, old: 1499, sizes: ["4Y", "6Y", "8Y", "10Y"], tags: ["Sale", "Apparels", "Kids", "Summer"], tile: "#dcfce7", note: "Naram cotton, rang-birangi print." },
  { id: "kids-jeans", name: "Kids Jeans Pant", audience: "Kids", group: "Dresses", sub: "Pant Shirt", price: 1599, old: 2299, sizes: ["4Y", "6Y", "8Y", "10Y"], tags: ["Sale", "Apparels", "Kids"], tile: "#dbeafe", note: "Mazboot denim, khel ke liye." },
  { id: "kids-frock", name: "Girls Frock — Party Wear", audience: "Kids", group: "Dresses", sub: "Frock", price: 2299, old: 3199, sizes: ["4Y", "6Y", "8Y", "10Y"], tags: ["Sale", "Apparels", "Kids"], tile: "#ffe3f1", note: "Party ke liye pyari si frock." },
  { id: "kids-jacket", name: "Kids Winter Jacket", audience: "Kids", group: "Dresses", sub: "Jackets", price: 2799, old: 3999, sizes: ["4Y", "6Y", "8Y", "10Y"], tags: ["Sale", "Apparels", "Kids", "Winters"], tile: "#e0f2fe", note: "Sardi mein bachon ko garam rakhe." },
  { id: "kids-cap", name: "Kids Cap", audience: "Kids", group: "Accessories", sub: "Caps", price: 599, old: 899, tags: ["Sale", "Accessories", "Kids", "Summer"], tile: "#fef9c3", note: "Dhoop se bachao, cartoon print." },
  { id: "kids-watch", name: "Kids Watch", audience: "Kids", group: "Accessories", sub: "Watches", price: 1299, old: 1899, tags: ["Sale", "Accessories", "Kids"], tile: "#cffafe", note: "Rang-birangi, bachon ki pasand." },
  { id: "school-bag", name: "Kids School Bag", audience: "Kids", group: "Bags", sub: "Bags", price: 1999, old: 2799, tags: ["Sale", "Bags", "Kids"], tile: "#ffedd5", note: "Kitabon ke liye mazboot bag." },
];

// Customer wali price = base price + Rs.2000 profit (har item par)
let PRODUCTS: Product[] = PRODUCTS_BASE.map((p) => ({
  ...p,
  price: p.price + PROFIT,
  old: p.old ? p.old + PROFIT : undefined,
}));

const CATEGORY_TREE: { audience: Audience; groups: { group: string; subs: string[] }[] }[] = [
  { audience: "Men", groups: [
    { group: "Footwear", subs: ["Shoes", "Boots", "Chappal", "Peshawari Chapli", "Charsadda Chapli"] },
    { group: "Dresses", subs: ["Pant", "Shirts", "Shalwar Kameez", "Jackets", "Shawl", "Kambal"] },
    { group: "Accessories", subs: ["Caps", "Glasses", "Watches", "Rings"] },
    { group: "Bags & Fragrances", subs: ["Bags", "Fragrances"] },
  ]},
  { audience: "Ladies", groups: [
    { group: "Footwear", subs: ["Sandal", "Shoes", "Khussa", "Slippers", "Sneakers", "Pumps", "Boots"] },
    { group: "Dresses", subs: ["Unstitched Suits", "Kurti", "3 Piece Suit", "Abaya", "Pant", "Shirts"] },
    { group: "Bags & Accessories", subs: ["Bags", "Watches", "Jewellery", "Makeup", "Fragrances"] },
  ]},
  { audience: "Kids", groups: [
    { group: "Footwear", subs: ["Shoes", "Chappal", "Boots"] },
    { group: "Dresses", subs: ["Pant Shirt", "Shalwar Kameez", "Frock", "Jackets"] },
    { group: "Bags & Accessories", subs: ["Bags", "Caps", "Watches"] },
  ]},
];

// Upar wale tabs bhi kam — sirf 7
const TOP_NAV: { label: string; value: string; tone: "pink" | "light" | "ink" }[] = [
  { label: "Sab Kuch", value: "All", tone: "pink" },
  { label: "Sale", value: "Sale", tone: "pink" },
  { label: "Shoes", value: "Shoes", tone: "ink" },
  { label: "Dresses", value: "Apparels", tone: "ink" },
  { label: "Bags", value: "Bags", tone: "ink" },
  { label: "Accessories", value: "Accessories", tone: "ink" },
  { label: "Kids", value: "Kids", tone: "pink" },
];

const INFO_LINKS: { label: string; page: string }[] = [
  { label: "Online Order Tracking", page: "tracking" },
  { label: "Size Chart", page: "size-chart" },
  { label: "Shipping Policy", page: "shipping" },
  { label: "Returns & Exchange Policy", page: "returns" },
  { label: "Payment Methods", page: "payment" },
  { label: "Discount Policy", page: "discount" },
  { label: "Privacy Policy", page: "privacy" },
  { label: "FAQs", page: "faqs" },
];
const ABOUT_LINKS: { label: string; page: string }[] = [
  { label: "Our Story", page: "our-story" },
  { label: "Career@Seeman Stylo", page: "" },
  { label: "Contact Us", page: "contact" },
  { label: "Blogs", page: "" },
  { label: "Terms of Service", page: "terms" },
  { label: "Store Locations", page: "store-locations" },
];

// Owner ki di hui payment maloomat — sirf payment page aur checkout par dikhayein
const PAYMENTS = [
  { name: "EasyPaisa", number: "03414006443" },
  { name: "UPaisa", number: "03356344646" },
  { name: "SadaPay", number: "03414006443" },
];

const rs = (n: number) => "Rs." + n.toLocaleString("en-PK");

// Feed se aane wale naam bhi ek hi spelling mein dikhayein
const fixSpelling = (s: string) => s
  .replace(/Foot Wear/g, "Footwear")
  .replace(/Sandle/g, "Sandal")
  .replace(/Chapal/g, "Chappal")
  .replace(/Qameez/g, "Kameez");

// Category/sub filter ka ek hi match rule — counts aur grid dono yehi use karte hain
function matchesSub(p: Product, sub: string) {
  return !sub || (sub === "Unstitched Suits" && p.id.startsWith("mustafa:")) || p.sub === sub ||
    p.name.toLowerCase().includes(sub.toLowerCase().replace(/s$/, ""));
}

// WhatsApp order — shop ka number 03414006443 (international: 92 341 4006443)
const WA_NUMBER = "923414006443";
const waUrl = (text: string) => "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(text);
const WA_GENERAL = waUrl("Assalam-o-Alaikum! Mujhe Seeman Stylo se order karna hai.");

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

type CartLine = { key: string; id: string; size: string; qty: number };

// Hash routes: #/product/<id> har product ka apna shareable link, #/shipping waghera policy pages
type Route = { kind: "home" } | { kind: "product"; id: string } | { kind: "page"; page: string };
const POLICY_PAGES = ["shipping", "returns", "payment", "contact", "faqs", "our-story", "tracking", "size-chart", "store-locations", "discount", "privacy", "terms"];
function parseHash(): Route {
  if (typeof window === "undefined") return { kind: "home" };
  const h = window.location.hash;
  if (h.startsWith("#/product/")) {
    try { return { kind: "product", id: decodeURIComponent(h.slice("#/product/".length)) }; } catch { return { kind: "home" }; }
  }
  if (h.startsWith("#/") && POLICY_PAGES.includes(h.slice(2))) return { kind: "page", page: h.slice(2) };
  return { kind: "home" };
}
const productUrl = (id: string) => window.location.origin + window.location.pathname + "#/product/" + encodeURIComponent(id);

function TileIcon({ group, small }: { group: string; small?: boolean }) {
  const cls = (small ? "h-8 w-8" : "h-16 w-16") + " text-[var(--pink)] opacity-70";
  if (group === "Footwear") return <Footprints className={cls} />;
  if (group === "Dresses" || group === "Under Garments") return <Shirt className={cls} />;
  if (group === "Accessories") return <Glasses className={cls} />;
  if (group === "Bags") return <ShoppingBag className={cls} />;
  return <Sparkles className={cls} />;
}

export default function App() {
  const [menu, setMenu] = useState<string>("All");
  const [audience, setAudience] = useState<Audience | "All">("All");
  const [sub, setSub] = useState<string>("");
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [sizes, setSizes] = useState<Record<string, string>>({});
  const [quick, setQuick] = useState<Product | null>(null);
  const [notice, setNotice] = useState("");
  const [toast, setToast] = useState("");
  const [sort, setSort] = useState("featured");
  const [email, setEmail] = useState("");
  const [checkoutStep, setCheckoutStep] = useState<"cart" | "form" | "success">("cart");
  const [orderForm, setOrderForm] = useState({ name: "", phone: "", address: "", city: "", note: "" });
  const [placing, setPlacing] = useState(false);
  const [orderError, setOrderError] = useState("");
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState("");

  const [feedVersion, setFeedVersion] = useState(0);
  const [catalogReady, setCatalogReady] = useState(false);
  const [ownerMode, setOwnerMode] = useState(() => typeof window !== "undefined" && window.location.hash === "#owner");
  const [route, setRoute] = useState<Route>(() => parseHash());
  const [prodQty, setProdQty] = useState(1);
  const [limit, setLimit] = useState(40);
  useEffect(() => {
    fetch("./products.json", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : []))
      .then((list: Product[]) => {
        if (Array.isArray(list) && list.length) {
          const clean = list.map((p) => ({ ...p, group: fixSpelling(p.group || ""), sub: fixSpelling(p.sub || ""), name: fixSpelling(p.name || "") }));
          const a = clean.filter((p) => p.id.startsWith("mustafa:"));
          const b = clean.filter((p) => !p.id.startsWith("mustafa:"));
          PRODUCTS = Array.from({ length: Math.max(a.length, b.length) }, (_, i) => [a[i], b[i]]).flat().filter(Boolean);
          setCart((c) => c.filter((l) => clean.some((p) => p.id === l.id)));
          setFeedVersion((v) => v + 1);
        }
      })
      .catch(() => {})
      .finally(() => setCatalogReady(true));
  }, []);
  useEffect(() => setLimit(40), [menu, audience, sub, query, sort]);
  useEffect(() => {
    const onHash = () => { setOwnerMode(window.location.hash === "#owner"); setRoute(parseHash()); };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  useEffect(() => { setProdQty(1); window.scrollTo({ top: 0 }); }, [route]);
  // Product/page ke hisaab se title aur meta description badlein
  useEffect(() => {
    const homeTitle = "Seeman Stylo — Ladies Suits, Shoes & Bags Online in Pakistan | Cash on Delivery";
    const homeDesc = "Seeman Stylo par ladies unstitched suits, 3 piece suits, khussa, shoes, bags aur accessories online khareedein. Free delivery, Cash on Delivery poore Pakistan mein — WhatsApp par order karein: 03414006443.";
    let title = homeTitle, desc = homeDesc;
    if (route.kind === "product") {
      const p = PRODUCTS.find((x) => x.id === route.id);
      if (p) {
        title = p.name + " — " + rs(p.price) + " | Seeman Stylo";
        desc = p.name + " sirf " + rs(p.price) + " mein. Free delivery poore Pakistan mein, 4 din mein delivery, Cash on Delivery available. Seeman Stylo se WhatsApp par order karein.";
      }
    } else if (route.kind === "page") {
      const names: Record<string, string> = { shipping: "Shipping & Delivery", returns: "Returns & Exchange", payment: "Payment Methods", contact: "Contact Us", faqs: "FAQs", "our-story": "Our Story", tracking: "Order Tracking", "size-chart": "Size Chart", "store-locations": "Store Locations", discount: "Discount Policy", privacy: "Privacy Policy", terms: "Terms of Service" };
      title = (names[route.page] || "Seeman Stylo") + " | Seeman Stylo";
      desc = "Seeman Stylo — free delivery poore Pakistan mein, 4 din mein delivery, Cash on Delivery aur 1 haftay mein exchange/wapsi.";
    }
    document.title = title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", desc);
  }, [route, feedVersion, catalogReady]);

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter((p) =>
      (menu === "All" || p.tags.includes(menu)) &&
      (audience === "All" || p.audience === audience) &&
      matchesSub(p, sub) &&
      (!query.trim() || (p.name + " " + p.sub + " " + p.audience).toLowerCase().includes(query.trim().toLowerCase()))
    );
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "discount") list = [...list].sort((a, b) => ((b.old ?? b.price) - b.price) - ((a.old ?? a.price) - a.price));
    return list;
  }, [menu, audience, sub, query, sort, feedVersion]);

  // Khaali categories/menu chhupayein — counts asal catalog se
  const audienceCount = (a: Audience) => PRODUCTS.filter((p) => p.audience === a).length;
  const menuCount = (m: string) => PRODUCTS.filter((p) => p.tags.includes(m)).length;
  const visibleMenu = MENU.filter((m) => !catalogReady || menuCount(m) > 0);
  const visibleTopNav = TOP_NAV.filter((i) => !catalogReady || i.value === "All" || menuCount(i.value) > 0);
  const visibleAudiences = (["All", "Men", "Ladies", "Kids"] as const).filter((a) => a === "All" || !catalogReady || audienceCount(a) > 0);
  const visibleCategoryTree = CATEGORY_TREE
    .map((cat) => ({
      audience: cat.audience,
      groups: cat.groups
        .map((g) => ({ group: g.group, subs: g.subs.filter((s) => PRODUCTS.some((p) => p.audience === cat.audience && matchesSub(p, s))) }))
        .filter((g) => g.subs.length > 0),
    }))
    .filter((cat) => cat.groups.length > 0);

  const cartCount = cart.reduce((s, l) => s + l.qty, 0);
  const cartTotal = cart.reduce((s, l) => s + (PRODUCTS.find((p) => p.id === l.id)?.price ?? 0) * l.qty, 0);

  function productWaText(p: Product) {
    const size = sizes[p.id] ?? p.sizes?.[0] ?? "Standard";
    return "Assalam-o-Alaikum! Mujhe ye product order karna hai:\n\n" + p.name + "\nSize: " + size + "\nPrice: " + rs(p.price) + "\n\n— Seeman Stylo website se";
  }
  function cartWaText() {
    const lines = cart.map((l) => {
      const p = PRODUCTS.find((x) => x.id === l.id);
      return p ? "• " + p.name + " (Size: " + l.size + ") × " + l.qty + " = " + rs(p.price * l.qty) : "";
    }).filter(Boolean).join("\n");
    return "Assalam-o-Alaikum! Mujhe ye order karna hai:\n\n" + lines + "\n\nDelivery: FREE\nTotal: " + rs(cartTotal) + "\n\n— Seeman Stylo website se";
  }

  function goHome() { if (route.kind !== "home") { window.location.hash = ""; setRoute({ kind: "home" }); } }
  function openProduct(id: string) { window.location.hash = "#/product/" + encodeURIComponent(id); setRoute({ kind: "product", id }); }
  function openPage(page: string) { window.location.hash = "#/" + page; setRoute({ kind: "page", page }); }
  function pickMenu(m: string) { goHome(); setMenu(m); setSub(""); setAudience(m === "Kids" ? "Kids" : "All"); setSidebarOpen(false); }
  function pickSub(a: Audience, s: string) { goHome(); setAudience(a); setSub(s); setMenu("All"); setSidebarOpen(false); }
  function addToCart(p: Product, qty = 1) {
    const size = sizes[p.id] ?? p.sizes?.[0] ?? "Standard";
    const key = p.id + "|" + size;
    setCart((c) => {
      const found = c.find((l) => l.key === key);
      return found ? c.map((l) => l.key === key ? { ...l, qty: l.qty + qty } : l) : [...c, { key, id: p.id, size, qty }];
    });
    setToast(p.name + " (" + size + ") cart mein add ho gaya ✓");
  }
  async function shareProduct(p: Product) {
    const url = productUrl(p.id);
    const text = p.name + " — " + rs(p.price) + " · Free delivery, Cash on Delivery · Seeman Stylo";
    try {
      if (navigator.share) { await navigator.share({ title: p.name, text, url }); return; }
      await navigator.clipboard.writeText(url);
      setToast("Product ka link copy ho gaya ✓");
    } catch (e) {
      try { await navigator.clipboard.writeText(url); setToast("Product ka link copy ho gaya ✓"); }
      catch { setToast("Link copy nahi ho saka: " + url); }
    }
  }
  async function subscribe() {
    const value = email.trim();
    if (!value) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) { setToast("Sahi email likhein, phir dobara try karein."); return; }
    try {
      localStorage.setItem("seeman-email", value);
      setToast("Shukriya! Offers " + value + " par aayengi ✓");
      setEmail("");
    } catch (e) {
      setToast("Email save nahi ho saka, dobara try karein.");
    }
  }
  async function placeOrder() {
    const f = orderForm;
    if (f.name.trim().length < 2) { setOrderError("Apna poora naam likhein."); return; }
    if (f.phone.replace(/\D/g, "").length < 10) { setOrderError("Sahi mobile number likhein, maslan 03xxxxxxxxx."); return; }
    if (f.address.trim().length < 8) { setOrderError("Poora delivery address likhein (ghar, gali, area)."); return; }
    if (f.city.trim().length < 2) { setOrderError("Apna sheher (city) likhein."); return; }
    if (cart.length === 0) { setOrderError("Cart khaali hai, pehle kuch add karein."); return; }
    setPlacing(true); setOrderError("");
    try {
      const order: Order = { id: Date.now(), customerName: f.name.trim(), phone: f.phone.trim(), address: f.address.trim(), city: f.city.trim(), note: f.note.trim(), items: cart.map((l) => ({ id: l.id, name: (PRODUCTS.find((p) => p.id === l.id)?.name || l.id), size: l.size, qty: l.qty, price: (PRODUCTS.find((p) => p.id === l.id)?.price || 0) + 2000 })), total: cartTotal, status: "new", createdAt: new Date().toISOString() }; const prev = JSON.parse(localStorage.getItem("seeman-orders") || "[]"); localStorage.setItem("seeman-orders", JSON.stringify([order, ...prev]));
      setPlacedOrder(order);
      setCart([]);
      setCheckoutStep("success");
    } catch (e) {
      setOrderError("Order save nahi ho saka. Internet check kar ke dobara try karein, ya call karein " + SHOP.phoneDisplay);
    } finally { setPlacing(false); }
  }
  async function loadOrders() {
    setOrdersOpen(true); setOrdersLoading(true); setOrdersError("");
    try { setOrders(JSON.parse(localStorage.getItem("seeman-orders") || "[]")); }
    catch (e) { setOrdersError("Orders load nahi ho sakay, dobara try karein."); }
    finally { setOrdersLoading(false); }
  }
  async function changeOrderStatus(id: number, status: "new" | "done" | "cancelled") {
    try {
      const all: Order[] = JSON.parse(localStorage.getItem("seeman-orders") || "[]"); const updated = all.find((o) => o.id === id) as Order; if (updated) { updated.status = status; localStorage.setItem("seeman-orders", JSON.stringify(all)); }
      setOrders((list) => list.map((o) => o.id === id ? updated : o));
    } catch (e) {
      setOrdersError("Status change nahi ho saka.");
    }
  }

  // ---- Product info page (#/product/<id>) ----
  function renderProduct(id: string) {
    const back = (
      <button onClick={() => { goHome(); }} className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-extrabold ring-1 ring-[var(--line)] hover:ring-[var(--pink)]">
        <ArrowLeft className="h-4 w-4" /> Wapas shopping par
      </button>
    );
    if (!catalogReady) return (
      <div className="pt-2">{back}
        <div className="mt-6 rounded-2xl bg-white p-8 text-center ring-1 ring-[var(--line)]" role="status">
          <p className="text-lg font-bold">Product load ho raha hai…</p>
          <p className="mt-1 text-sm font-semibold text-[var(--muted)]">Ek lamha rukain.</p>
        </div>
      </div>
    );
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p) return (
      <div className="pt-2">{back}
        <div className="mt-6 rounded-2xl bg-white p-8 text-center ring-1 ring-[var(--line)]">
          <p className="text-lg font-bold">Ye product nahi mila.</p>
          <p className="mt-1 text-sm font-semibold text-[var(--muted)]">Ho sakta hai ye item khatam ho gaya ho. Baqi products dekhein ya WhatsApp par poochein.</p>
          <a href={WA_GENERAL} target="_blank" rel="noopener" className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 font-extrabold text-white"><WhatsAppIcon className="h-5 w-5" /> WhatsApp par poochein</a>
        </div>
      </div>
    );
    const off = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
    const chosen = sizes[p.id] ?? p.sizes?.[0];
    const related = PRODUCTS.filter((x) => x.id !== p.id && x.audience === p.audience && (x.sub === p.sub || x.group === p.group)).slice(0, 8);
    return (
      <div className="pt-2">
        {back}
        <div className="pop mt-4 grid gap-5 rounded-3xl bg-white p-4 ring-1 ring-[var(--line)] sm:p-6 md:grid-cols-2">
          <div className="relative overflow-hidden rounded-2xl" style={{ background: p.tile }}>
            {p.old && <span className="absolute right-0 top-0 z-10 rounded-bl-lg bg-[var(--pink)] px-2.5 py-1 text-xs font-black text-white">-{off}% OFF</span>}
            {p.img ? <img src={p.img} alt={p.name} className="aspect-square w-full object-cover" /> :
              <div className="flex aspect-square w-full flex-col items-center justify-center gap-2 p-6 text-center">
                <TileIcon group={p.group} />
                <span className="font-extrabold uppercase tracking-widest text-[var(--muted)] [overflow-wrap:anywhere]">{p.sub}</span>
              </div>}
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--pink)]">{p.audience} · {p.group}{p.sub ? " · " + p.sub : ""}</p>
            <h1 className="mt-1.5 text-2xl font-black leading-tight [overflow-wrap:anywhere] sm:text-3xl">{p.name}</h1>
            <p className="mt-3 flex flex-wrap items-baseline gap-x-2.5">
              {p.old && <span className="text-lg font-bold text-[var(--red)] line-through">{rs(p.old)}</span>}
              <span className="text-3xl font-black text-[var(--green)]">{rs(p.price)}</span>
              {off > 0 && <span className="font-extrabold text-[var(--pink)]">Save {off}%</span>}
            </p>
            <p className="mt-1 text-sm font-bold text-[var(--green)]">Delivery bilkul FREE — jo price hai, wohi deni hai.</p>
            {p.note && <p className="mt-3 text-[15px] leading-relaxed text-[var(--muted)]">{p.note}</p>}
            <ul className="mt-3 space-y-1 text-sm font-semibold">
              <li>Category: {p.audience} — {p.group}{p.sub ? " / " + p.sub : ""}</li>
              {p.sizes && p.sizes.length > 0 && <li>Available sizes: {p.sizes.join(", ")}</li>}
            </ul>
            {p.sizes && p.sizes.length > 0 && (
              <>
                <p className="mt-4 text-sm font-extrabold">Size choose karein:</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {p.sizes.map((s) => (
                    <button key={s} onClick={() => setSizes((v) => ({ ...v, [p.id]: s }))} aria-pressed={chosen === s}
                      className={`min-w-11 border px-3 py-2 font-bold ${chosen === s ? "border-[var(--pink)] bg-[var(--pink)] text-white" : "border-[var(--line)] bg-white hover:border-[var(--pink)]"}`}>{s}</button>
                  ))}
                </div>
              </>
            )}
            <div className="mt-4 flex items-center gap-3">
              <p className="text-sm font-extrabold">Quantity:</p>
              <div className="flex items-center gap-2">
                <button aria-label="Quantity kam karein" onClick={() => setProdQty((q) => Math.max(1, q - 1))} className="rounded-full p-1.5 ring-1 ring-[var(--line)] hover:ring-[var(--pink)]"><Minus className="h-4 w-4" /></button>
                <span className="min-w-6 text-center text-lg font-black">{prodQty}</span>
                <button aria-label="Quantity barhayein" onClick={() => setProdQty((q) => Math.min(20, q + 1))} className="rounded-full p-1.5 ring-1 ring-[var(--line)] hover:ring-[var(--pink)]"><Plus className="h-4 w-4" /></button>
              </div>
              <p className="text-sm font-bold text-[var(--muted)]">Total: <span className="text-[var(--green)]">{rs(p.price * prodQty)}</span></p>
            </div>
            <button onClick={() => addToCart(p, prodQty)} className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--pink)] py-3.5 font-extrabold uppercase tracking-wide text-white hover:bg-[var(--pink-dark)]">
              <ShoppingBag className="h-5 w-5" /> Add to Cart
            </button>
            <a href={waUrl(productWaText(p) + "\nQuantity: " + prodQty + "\nProduct link: " + productUrl(p.id))} target="_blank" rel="noopener"
              className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] py-3.5 font-extrabold uppercase tracking-wide text-white transition hover:bg-[#1eb856]">
              <WhatsAppIcon className="h-5 w-5" /> WhatsApp par Order Karein
            </a>
            <button onClick={() => shareProduct(p)} className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-full py-3 font-extrabold uppercase tracking-wide ring-2 ring-[var(--ink)] transition hover:ring-[var(--pink)] hover:text-[var(--pink)]">
              🔗 Share / Link Copy Karein
            </button>
            <div className="mt-5 grid grid-cols-2 gap-2 text-[13px] font-bold">
              <div className="rounded-2xl bg-[var(--pink-soft)] p-3"><Truck className="mb-1 h-5 w-5 text-[var(--pink)]" />Free Delivery<br /><span className="font-semibold text-[var(--muted)]">4 din mein, poore Pakistan</span></div>
              <div className="rounded-2xl bg-[var(--pink-soft)] p-3"><ShieldCheck className="mb-1 h-5 w-5 text-[var(--pink)]" />Cash on Delivery<br /><span className="font-semibold text-[var(--muted)]">Paisay delivery par dein</span></div>
              <div className="rounded-2xl bg-[var(--pink-soft)] p-3"><RefreshCcw className="mb-1 h-5 w-5 text-[var(--pink)]" />Exchange / Wapsi<br /><span className="font-semibold text-[var(--muted)]">1 haftay ke andar</span></div>
              <button onClick={() => openPage("payment")} className="rounded-2xl bg-[var(--pink-soft)] p-3 text-left"><BadgePercent className="mb-1 h-5 w-5 text-[var(--pink)]" />Payment Methods<br /><span className="font-semibold text-[var(--muted)]">COD, EasyPaisa, UPaisa, SadaPay — tafseel dekhein →</span></button>
            </div>
          </div>
        </div>
        {related.length > 0 && (
          <section className="mt-10">
            <h2 className="font-display text-2xl font-black">Isi category ke aur products</h2>
            <div className="mt-4 grid grid-cols-2 gap-x-2.5 gap-y-6 sm:grid-cols-3 sm:gap-x-4 lg:grid-cols-4">
              {related.map((r) => (
                <article key={r.id} className="group flex flex-col">
                  <button onClick={() => openProduct(r.id)} className="relative block overflow-hidden rounded-xl text-left" style={{ background: r.tile }} aria-label={r.name + " ki tafseel dekhein"}>
                    {r.img ? <img src={r.img} alt={r.name} loading="lazy" className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105" /> :
                      <div className="flex aspect-square w-full flex-col items-center justify-center gap-1.5 p-3 text-center"><TileIcon group={r.group} /><span className="text-sm font-extrabold uppercase tracking-widest text-[var(--muted)]">{r.sub}</span></div>}
                  </button>
                  <button onClick={() => openProduct(r.id)} className="mt-2 text-center text-xs font-semibold uppercase leading-snug tracking-[0.1em] [overflow-wrap:anywhere] hover:text-[var(--pink)]">{r.name}</button>
                  <p className="mt-1.5 flex flex-wrap items-baseline justify-center gap-x-2 text-sm">
                    {r.old && <span className="font-bold text-[var(--red)] line-through">{rs(r.old)}</span>}
                    <span className="font-extrabold text-[var(--green)]">{rs(r.price)}</span>
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  // ---- Policy / info pages (#/shipping, #/payment, ...) ----
  function renderPolicy(page: string) {
    const waBtn = (
      <a href={WA_GENERAL} target="_blank" rel="noopener" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-extrabold uppercase tracking-wide text-white transition hover:bg-[#1eb856]">
        <WhatsAppIcon className="h-5 w-5" /> WhatsApp par baat karein
      </a>
    );
    const contactLines = (
      <ul className="mt-2 space-y-1.5 font-semibold">
        <li>WhatsApp / Call: <a href={WA_GENERAL} target="_blank" rel="noopener" className="font-extrabold text-[#128C4B] underline">{SHOP.phoneDisplay}</a></li>
        <li>Phone: <a href={SHOP.phoneHref} className="font-extrabold text-[var(--pink)] underline">{SHOP.phoneDisplay}</a></li>
        <li>Email: <a href={"mailto:" + SHOP.email} className="font-extrabold text-[var(--pink)] underline [overflow-wrap:anywhere]">{SHOP.email}</a></li>
        <li>Instagram: <a href={SHOP.instagram} target="_blank" rel="noopener" className="font-extrabold text-[var(--pink)] underline">{SHOP.instagramHandle}</a></li>
      </ul>
    );
    const catalogSizes = Array.from(new Set(PRODUCTS.flatMap((p) => p.sizes ?? []))).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    const pages: Record<string, { title: string; intro: string; body: any }> = {
      shipping: { title: "Shipping & Delivery", intro: "Delivery bilkul FREE hai — jo price product par likhi hai, bas wohi deni hai.", body: (<>
        <ul className="list-disc space-y-2 pl-5">
          <li><b>Delivery charges: FREE.</b> Koi extra delivery fees nahi — product ki price hi total hai.</li>
          <li><b>Delivery time: 4 din.</b> Order confirm honay ke baad parcel 4 din mein aap tak pohanch jata hai.</li>
          <li><b>Poore Pakistan mein delivery</b> hoti hai — har sheher, har ilaqa.</li>
          <li>Parcel <b>Dera Ismail Khan</b> se bheja jata hai, <b>TCS, LCS</b> waghera mashhoor courier companies ke zariye.</li>
          <li>Cash on Delivery available hai — paisay parcel milne par dein.</li>
        </ul>{waBtn}</>) },
      returns: { title: "Returns & Exchange", intro: "Size ya product ka masla ho to fikar na karein — 1 haftay ke andar exchange/wapsi ho jati hai.", body: (<>
        <ul className="list-disc space-y-2 pl-5">
          <li>Exchange ya wapsi <b>1 haftay (7 din) ke andar</b> kar sakte hain.</li>
          <li>Exchange/wapsi ke liye WhatsApp par rabta karein: <a href={WA_GENERAL} target="_blank" rel="noopener" className="font-extrabold text-[#128C4B] underline">{SHOP.phoneDisplay}</a> — apna naam, order ki tafseel aur masla likh dein, hum guide kar dein ge.</li>
          <li>Product waisa hi rakhein jaisa mila tha, taake exchange asaan ho.</li>
        </ul>{waBtn}</>) },
      payment: { title: "Payment Methods", intro: "Paisay dena asaan hai — Cash on Delivery bhi hai aur mobile payment bhi. Delivery FREE hai, extra charges koi nahi.", body: (<>
        <div className="space-y-3">
          <div className="rounded-2xl bg-[var(--pink-soft)] p-4">
            <p className="font-black">💵 Cash on Delivery (COD)</p>
            <p className="mt-1 text-sm font-semibold text-[var(--muted)]">Pehle parcel check karein, phir paisay dein. Ye sab se asaan tareeqa hai.</p>
          </div>
          {PAYMENTS.map((pay) => (
            <div key={pay.name} className="flex flex-wrap items-center justify-between gap-2 rounded-2xl ring-1 ring-[var(--line)] p-4">
              <p className="font-black">{pay.name}</p>
              <p className="text-lg font-black tracking-wide text-[var(--pink-dark)]">{pay.number}</p>
            </div>
          ))}
          <p className="text-sm font-semibold text-[var(--muted)]">Mobile payment karne ke baad screenshot WhatsApp par bhej dein taake order jald confirm ho jaye.</p>
        </div>{waBtn}</>) },
      contact: { title: "Contact Us", intro: "Sawal ho, order karna ho ya koi masla ho — hum se rabta karein, jawab milega.", body: (<>{contactLines}{waBtn}</>) },
      faqs: { title: "FAQs — Aam Sawal", intro: "Aksar pooche janay walay sawalon ke jawab.", body: (<>
        <div className="space-y-4">
          {[
            ["Delivery free hai?", "Ji haan, delivery bilkul FREE hai. Jo price product par likhi hai, bas wohi deni hai — koi extra charges nahi."],
            ["Delivery kitne din mein milegi?", "Order confirm honay ke baad 4 din mein parcel aap tak pohanch jata hai. Parcel Dera Ismail Khan se TCS, LCS waghera courier se bheja jata hai."],
            ["Cash on Delivery (COD) hai?", "Ji haan. Paisay parcel milne par dein. Is ke ilawa EasyPaisa, UPaisa aur SadaPay se bhi payment kar sakte hain — numbers Payment Methods page par hain."],
            ["Exchange ya wapsi ho sakti hai?", "Ji haan, 1 haftay ke andar exchange/wapsi ho jati hai. WhatsApp par rabta karein: " + SHOP.phoneDisplay],
            ["Order kaise karein?", "Product par click kar ke size choose karein, phir Add to Cart ya WhatsApp Order dabayein. Ya seedha WhatsApp par product ka naam bhej dein: " + SHOP.phoneDisplay],
            ["Kya poore Pakistan mein delivery hoti hai?", "Ji haan, poore Pakistan mein delivery hoti hai."],
          ].map(([q, a]) => (
            <div key={q} className="rounded-2xl ring-1 ring-[var(--line)] p-4">
              <p className="font-black">{q}</p>
              <p className="mt-1 text-[15px] leading-relaxed text-[var(--muted)]">{a}</p>
            </div>
          ))}
        </div>{waBtn}</>) },
      "our-story": { title: "Our Story", intro: "Seeman Stylo — Shop Smart, Live Better.", body: (<>
        <p className="leading-relaxed">Seeman Stylo ek online shopping store hai jahan ladies suits, shoes, bags aur accessories ghar baithe milte hain. Humara maqsad simple hai: achi cheez, saaf price aur asaan order — baghair bazaar ke chakkar ke.</p>
        <p className="mt-3 leading-relaxed">Har order Dera Ismail Khan se poore Pakistan mein bheja jata hai, delivery bilkul free hai, aur Cash on Delivery ki sahulat hai taake aap pehle product check kar ke phir paisay dein.</p>
        {waBtn}</>) },
      tracking: { title: "Order Tracking", intro: "Apne order ki maloomat WhatsApp par asani se mil jati hai.", body: (<>
        <p className="leading-relaxed">Order ki halat janne ke liye WhatsApp par apna <b>order number</b> (ya naam aur mobile number jo order mein diya tha) bhej dein. Hum aap ko bata dein ge ke parcel kahan tak pohancha hai.</p>
        <p className="mt-3 leading-relaxed">Yaad rahe: delivery 4 din mein hoti hai aur parcel TCS, LCS waghera courier se aata hai.</p>
        <a href={waUrl("Assalam-o-Alaikum! Mujhe apne order ki maloomat chahiye. Mera order number / naam ye hai: ")} target="_blank" rel="noopener" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-extrabold uppercase tracking-wide text-white transition hover:bg-[#1eb856]">
          <WhatsAppIcon className="h-5 w-5" /> WhatsApp par order maloom karein
        </a></>) },
      "size-chart": { title: "Size Chart", intro: "Har product ke available sizes usi product ke page par likhe hote hain. Neeche woh tamam sizes hain jo hamare catalog mein milte hain.", body: (<>
        {catalogReady && catalogSizes.length > 0 ? (
          <div className="flex flex-wrap gap-1.5">
            {catalogSizes.map((s) => <span key={s} className="min-w-11 border border-[var(--line)] bg-white px-3 py-2 text-center font-bold">{s}</span>)}
          </div>
        ) : <p className="font-semibold text-[var(--muted)]">Sizes load ho rahe hain…</p>}
        <p className="mt-4 leading-relaxed">Size samajh na aaye ya fitting ka sawal ho to order se pehle WhatsApp par pooch lein — hum sahi size choose karne mein madad kar dein ge. Aur agar size phir bhi theek na aaye to 1 haftay ke andar exchange ho jata hai.</p>
        {waBtn}</>) },
      "store-locations": { title: "Store Locations", intro: "Seeman Stylo ek online store hai — dukaan aap ke mobile mein hai.", body: (<>
        <p className="leading-relaxed">Hamari koi physical dukaan nahi jahan aana pare — saari shopping is website aur WhatsApp se hoti hai. Parcel <b>Dera Ismail Khan</b> se dispatch hota hai aur <b>poore Pakistan</b> mein free delivery hoti hai, 4 din ke andar.</p>
        {contactLines}{waBtn}</>) },
      discount: { title: "Discount Policy", intro: "Sale wale products par purani price kaat kar nayi price saaf likhi hoti hai.", body: (<>
        <ul className="list-disc space-y-2 pl-5">
          <li>Har product par jo price likhi hai, wohi final price hai — delivery bhi free hai, upar se koi charges nahi.</li>
          <li>Sale products par discount % bhi product ke saath likha hota hai.</li>
          <li>Khaas offers ke liye neeche email subscribe karein ya WhatsApp par poochein.</li>
        </ul>{waBtn}</>) },
      privacy: { title: "Privacy Policy", intro: "Aap ki maloomat sirf aap ke order ke liye istemal hoti hai.", body: (<>
        <ul className="list-disc space-y-2 pl-5">
          <li>Order ke liye diya gaya naam, mobile number aur address sirf order confirm karne aur parcel pohanchane ke liye istemal hota hai.</li>
          <li>Hum aap ki maloomat kisi ko bechte nahi hain.</li>
          <li>Apni maloomat ke baray mein sawal ho to WhatsApp ya email par rabta karein.</li>
        </ul>{contactLines}</>) },
      terms: { title: "Terms of Service", intro: "Seeman Stylo se order karne ki bunyadi shartein.", body: (<>
        <ul className="list-disc space-y-2 pl-5">
          <li>Har product ki price website par saaf likhi hai; delivery bilkul free hai aur 4 din mein hoti hai.</li>
          <li>Payment Cash on Delivery, EasyPaisa, UPaisa ya SadaPay se ho sakti hai.</li>
          <li>Exchange/wapsi 1 haftay ke andar WhatsApp par rabta kar ke ho sakti hai.</li>
          <li>Order confirm honay ke baad parcel Dera Ismail Khan se TCS, LCS waghera courier ke zariye poore Pakistan mein bheja jata hai.</li>
        </ul>{waBtn}</>) },
    };
    const entry = pages[page] || pages.contact;
    return (
      <div className="pt-2">
        <button onClick={() => goHome()} className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-extrabold ring-1 ring-[var(--line)] hover:ring-[var(--pink)]">
          <ArrowLeft className="h-4 w-4" /> Wapas shopping par
        </button>
        <article className="pop mt-4 rounded-3xl bg-white p-5 ring-1 ring-[var(--line)] sm:p-8">
          <h1 className="font-display text-3xl font-black">{entry.title}</h1>
          <p className="mt-2 text-[15px] font-semibold leading-relaxed text-[var(--muted)]">{entry.intro}</p>
          <div className="mt-5 text-[15px] leading-relaxed">{entry.body}</div>
        </article>
      </div>
    );
  }

  const sidebar = (
    <div className="flex h-full flex-col gap-4 overflow-y-auto p-3.5">
      <nav aria-label="Shop menu">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--muted)]">Menu</p>
        <ul className="space-y-0.5">
          <li><button onClick={() => pickMenu("All")} className={`w-full rounded-lg px-3 py-1.5 text-left text-sm font-semibold ${menu === "All" && !sub ? "bg-[var(--pink)] text-white" : "hover:bg-[var(--pink-soft)]"}`}>Sab Kuch (All)</button></li>
          {visibleMenu.map((m) => (
            <li key={m}>
              <button onClick={() => pickMenu(m)} className={`w-full rounded-lg px-3 py-1.5 text-left text-sm font-semibold ${menu === m ? "bg-[var(--pink)] text-white" : m === "Sale" ? "text-[var(--pink)] hover:bg-[var(--pink-soft)]" : "hover:bg-[var(--pink-soft)]"}`}>{m === "Apparels" ? "Dresses" : m}</button>
            </li>
          ))}
        </ul>
      </nav>

      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--muted)]">Categories</p>
        {!catalogReady && <p className="text-sm font-semibold text-[var(--muted)]">Categories load ho rahi hain…</p>}
        {catalogReady && visibleCategoryTree.map((cat) => (
          <div key={cat.audience} className="mb-3">
            <button onClick={() => { goHome(); setAudience(cat.audience); setSub(""); setMenu("All"); setSidebarOpen(false); }} className="text-[15px] font-extrabold uppercase tracking-wide text-[var(--pink-dark)]">{cat.audience} Category</button>
            {cat.groups.map((g) => (
              <div key={g.group} className="mt-1 pl-2">
                <p className="text-sm font-bold">{g.group}</p>
                <div className="flex flex-wrap gap-1 py-1">
                  {g.subs.map((s) => (
                    <button key={s} onClick={() => pickSub(cat.audience, s)} className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${sub === s && audience === cat.audience ? "border-[var(--pink)] bg-[var(--pink)] text-white" : "border-[var(--line)] bg-white hover:border-[var(--pink)]"}`}>{s}</button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="mt-auto border-t border-[var(--line)] pt-4">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--muted)]">Social Media</p>
        <div className="flex gap-2">
          {[
            { label: "X", href: "", node: <span className="text-base font-black">𝕏</span> },
            { label: "Facebook", href: "", node: <Facebook className="h-5 w-5" /> },
            { label: "Instagram " + SHOP.instagramHandle, href: SHOP.instagram, node: <Instagram className="h-5 w-5" /> },
            { label: "YouTube " + SHOP.youtubeHandle, href: SHOP.youtube, node: <Youtube className="h-5 w-5" /> },
            { label: "LinkedIn", href: "", node: <Linkedin className="h-5 w-5" /> },
          ].map((s) => s.href ? (
            <a key={s.label} aria-label={s.label} href={s.href} target="_blank" rel="noopener"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--pink)] text-white transition hover:bg-[var(--pink-dark)]">{s.node}</a>
          ) : (
            <button key={s.label} aria-label={s.label} onClick={() => setNotice(s.label + " page ka link jald add hoga — abhi Instagram aur YouTube par follow karein.")}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--ink)] text-white transition hover:bg-[var(--pink)]">{s.node}</button>
          ))}
        </div>
        <div className="mt-4 space-y-1.5 text-sm font-semibold">
          <a href={WA_GENERAL} target="_blank" rel="noopener" className="flex items-center gap-2 font-bold text-[#128C4B] hover:text-[#25D366]"><WhatsAppIcon className="h-4 w-4" /> WhatsApp Order — {SHOP.phoneDisplay}</a>
          <a href={SHOP.phoneHref} target="_blank" rel="noopener" className="flex items-center gap-2 hover:text-[var(--pink)]"><Phone className="h-4 w-4 text-[var(--pink)]" /> {SHOP.phoneDisplay}</a>
          <a href={"mailto:" + SHOP.email} target="_blank" rel="noopener" className="flex items-center gap-2 [overflow-wrap:anywhere] hover:text-[var(--pink)]"><Mail className="h-4 w-4 shrink-0 text-[var(--pink)]" /> {SHOP.email}</a>
        </div>
        {notice && <p className="pop mt-3 rounded-lg bg-[var(--pink-soft)] px-3 py-2 text-sm font-medium [overflow-wrap:anywhere]">{notice}</p>}
      </div>
    </div>
  );

  return (
    <div data-safe-area-inset-root className="min-h-screen overflow-x-clip bg-[var(--surface)]" style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}>
      {/* Top sale strip */}
      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5 bg-[var(--pink)] px-3 py-1 text-center text-xs font-bold tracking-wide text-white">
        <span>🔥 SALE — khaas discounts · FREE Delivery · Cash on Delivery poore Pakistan mein</span>
        <a href={SHOP.phoneHref} target="_blank" rel="noopener" className="inline-flex items-center gap-1 underline underline-offset-2"><Phone className="h-3.5 w-3.5" /> {SHOP.phoneDisplay}</a>
      </div>

      {/* Header: menu left, shop name center, search + cart right */}
      <header data-safe-area-sticky-top className="sticky z-30 border-b border-[var(--line)] bg-white/95 shadow-[0_2px_16px_rgba(230,0,126,0.07)] backdrop-blur" style={{ top: "var(--safe-area-inset-top)" }}>
        <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 py-1.5 sm:px-5">
          <div className="flex items-center gap-1">
            <button aria-label="Menu kholein" onClick={() => setSidebarOpen(true)} className="rounded-full p-2 hover:bg-[var(--pink-soft)] lg:hidden"><Menu className="h-6 w-6" /></button>
          </div>
          <button onClick={() => { pickMenu("All"); setAudience("All"); }} className="justify-self-center" aria-label="Seeman Stylo home">
            <img src={logoImg} alt="Seeman Stylo — Shop Smart, Live Better" className="shop-logo h-11 w-auto max-w-[62vw] object-contain sm:h-14" />
          </button>
          <div className="flex items-center justify-end gap-1">
            <button aria-label="Search" onClick={() => setSearchOpen((v) => !v)} className={`rounded-full p-2 hover:bg-[var(--pink-soft)] ${searchOpen ? "bg-[var(--pink-soft)] text-[var(--pink)]" : ""}`}><Search className="h-6 w-6" /></button>
            <button aria-label={"Cart, " + cartCount + " items"} onClick={() => { if (checkoutStep === "success") setCheckoutStep("cart"); setCartOpen(true); }} className="relative rounded-full p-2 hover:bg-[var(--pink-soft)]">
              <ShoppingBag className="h-6 w-6" />
              {cartCount > 0 && <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--pink)] px-1 text-[11px] font-black text-white">{cartCount}</span>}
            </button>
          </div>
        </div>

        {/* Top menu row — desktop, pic style */}
        <nav className="hidden flex-wrap items-center justify-center gap-x-6 gap-y-1 px-5 pb-2 text-xs font-bold uppercase tracking-wide lg:flex" aria-label="Top menu">
          {visibleTopNav.map((item) => (
            <button key={item.label} onClick={() => pickMenu(item.value)}
              className={`${menu === item.value ? "underline underline-offset-4" : "hover:underline hover:underline-offset-4"} ${item.tone === "pink" ? "text-[var(--pink)]" : item.tone === "light" ? "text-[#f06292]" : "text-[var(--ink)]"}`}>
              {item.label}
            </button>
          ))}
        </nav>

        {searchOpen && (
          <div className="pop mx-auto max-w-7xl px-3 pb-3 sm:px-5">
            <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search karein — khussa, peshawari, jacket, watch…"
              className="w-full rounded-full border-2 border-[var(--pink)] bg-white px-5 py-2.5 text-base outline-none placeholder:text-[var(--muted)]" />
          </div>
        )}
      </header>

      <div className="mx-auto flex max-w-7xl items-start">
        {/* Left menu — desktop */}
        <aside className="sticky hidden w-52 shrink-0 border-r border-[var(--line)] bg-white lg:block" style={{ top: "calc(var(--safe-area-inset-top) + 92px)", height: "calc(100dvh - var(--safe-area-inset-top) - 92px)" }}>
          {sidebar}
        </aside>

        <main className="min-w-0 flex-1 px-3 pb-12 pt-3 sm:px-4">
          {route.kind === "page" ? renderPolicy(route.page) : route.kind === "product" ? renderProduct(route.id) : (<>
          {/* Audience tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {visibleAudiences.map((a) => (
              <button key={a} onClick={() => { goHome(); setAudience(a); setSub(""); if (menu === "Kids" && a !== "Kids") setMenu("All"); else if (menu !== "All" && a !== "All" && !PRODUCTS.some((p) => p.audience === a && p.tags.includes(menu))) setMenu("All"); }} className={`rounded-full px-3 py-1.5 text-xs font-extrabold uppercase tracking-wide ${audience === a ? "bg-[var(--ink)] text-white" : "bg-white ring-1 ring-[var(--line)] hover:ring-[var(--pink)]"}`}>
                {a === "All" ? "Sab" : a}
              </button>
            ))}
            <label className="ml-auto flex items-center gap-2 text-sm font-semibold text-[var(--muted)]">
              Sort
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-full border border-[var(--line)] bg-white px-3 py-2 text-sm font-semibold text-[var(--ink)]">
                <option value="featured">Featured</option>
                <option value="low">Price: Kam → Zyada</option>
                <option value="high">Price: Zyada → Kam</option>
                <option value="discount">Sab se zyada discount</option>
              </select>
            </label>
          </div>

          {/* Hero — professional banner */}
          {menu === "All" && audience === "All" && !sub && !query.trim() && (
            <section className="hero-grad pop relative mt-3 overflow-hidden rounded-2xl text-white">
              <div className="grid items-center gap-4 p-4 sm:p-5 md:grid-cols-[1.6fr_1fr]">
                <div>
                  <p className="font-display text-[clamp(1.35rem,4vw,2.1rem)] font-black leading-[1.05]">Shop Smart <span className="text-[var(--gold)]">◆</span> Live Better</p>
                  <p className="mt-2 max-w-md text-sm font-medium text-white/90 sm:text-base">Men, Ladies aur Kids ke liye shoes, dresses, bags aur accessories — Cash on Delivery poore Pakistan mein.</p>
                  <div className="mt-3.5 flex flex-wrap gap-2">
                    <button onClick={() => pickMenu("Sale")} className="flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold uppercase tracking-wide text-[var(--pink-dark)] shadow-lg transition hover:scale-105 active:scale-95">
                      <BadgePercent className="h-5 w-5" /> Sale Dekhein
                    </button>
                    <a href={WA_GENERAL} target="_blank" rel="noopener" className="flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-extrabold uppercase tracking-wide text-white shadow-lg transition hover:scale-105 active:scale-95">
                      <WhatsAppIcon className="h-5 w-5" /> WhatsApp Order
                    </a>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {[
                      { icon: <Truck className="h-5 w-5" />, t: "Free Delivery", s: "4 din · poore Pakistan" },
                      { icon: <ShieldCheck className="h-5 w-5" />, t: "COD Available", s: "Paisay delivery par" },
                      { icon: <RefreshCcw className="h-5 w-5" />, t: "Easy Exchange", s: "1 haftay ke andar" },
                      { icon: <Headset className="h-5 w-5" />, t: "WhatsApp Support", s: SHOP.phoneDisplay },
                    ].map((f) => (
                      <div key={f.t} className="rounded-2xl bg-white/15 p-3 backdrop-blur-sm">
                        <div className="flex items-center gap-2 text-[13px] font-extrabold">{f.icon}{f.t}</div>
                        <p className="mt-1 text-[11px] font-semibold text-white/85">{f.s}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="hidden md:block">
                  <div className="rounded-3xl bg-white p-4 shadow-2xl">
                    <img src={logoImg} alt="Seeman Stylo — Shop Smart, Live Better" className="w-full object-contain" />
                  </div>
                </div>
              </div>
            </section>
          )}

          <div className="mt-4 flex flex-wrap items-end justify-between gap-2">
            <h1 className="font-display text-[clamp(1.4rem,4.5vw,2.1rem)] font-black leading-none">
              {sub ? sub : menu === "All" ? (audience === "All" ? "Ladies Suits, Shoes & Bags — COD Pakistan" : audience + " Category") : menu === "Apparels" ? "Dresses" : menu}
              {sub && <span className="text-[var(--pink)]"> · {audience}</span>}
            </h1>
            <p className="text-sm font-semibold text-[var(--muted)]">{catalogReady ? filtered.length + " products" : "Products load ho rahe hain…"}</p>
          </div>
          {(sub || query) && (
            <button onClick={() => { setSub(""); setQuery(""); }} className="mt-2 rounded-full bg-[var(--pink-soft)] px-3 py-1 text-sm font-bold text-[var(--pink-dark)]">
              Filter hatayein ✕ {sub || ("“" + query + "”")}
            </button>
          )}

          {!catalogReady ? (
            <div className="mt-10 rounded-2xl bg-white p-8 text-center ring-1 ring-[var(--line)]" role="status" aria-live="polite">
              <p className="text-lg font-bold">Products load ho rahe hain…</p>
              <p className="mt-1 text-sm font-semibold text-[var(--muted)]">Ek lamha rukain, asal catalog aa raha hai.</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="mt-10 rounded-2xl bg-white p-8 text-center ring-1 ring-[var(--line)]">
              <p className="text-lg font-bold">Is filter mein koi product nahi mila.</p>
              <button onClick={() => { pickMenu("All"); setAudience("All"); setQuery(""); }} className="mt-3 rounded-full bg-[var(--pink)] px-5 py-2.5 font-bold text-white">Sab products dekhein</button>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-2 gap-x-2.5 gap-y-6 sm:grid-cols-3 sm:gap-x-4 lg:grid-cols-4 xl:grid-cols-5">
              {filtered.slice(0, limit).map((p, i) => {
                const off = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
                const chosen = sizes[p.id] ?? p.sizes?.[0];
                return (
                  <article key={p.id} className="fade-up group flex flex-col transition-transform duration-300 hover:-translate-y-1" style={{ animationDelay: (i % 8) * 45 + "ms" }}>
                    <div className="relative overflow-hidden rounded-xl" style={{ background: p.tile }}>
                      {p.tags.includes("Online Exclusive") && <span className="absolute left-0 top-0 z-10 bg-[var(--pink)] px-2 py-1 text-[11px] font-bold text-white">Online Exclusives</span>}
                      {p.old && <span className="absolute right-0 top-0 z-10 rounded-bl-lg bg-[var(--pink)] px-2 py-1 text-[11px] font-black text-white">-{off}% OFF</span>}
                      <button onClick={() => openProduct(p.id)} className="block w-full cursor-pointer" aria-label={p.name + " ki tafseel dekhein"}>
                      {p.img ? (
                        <img src={p.img} alt={p.name} className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
                      ) : (
                        <div className="flex aspect-square w-full flex-col items-center justify-center gap-1.5 p-3 text-center">
                          <TileIcon group={p.group} />
                          <span className="text-sm font-extrabold uppercase tracking-widest text-[var(--muted)] [overflow-wrap:anywhere]">{p.sub}</span>
                        </div>
                      )}
                      </button>
                      <button onClick={() => setQuick(p)} className="absolute inset-x-3 bottom-3 flex items-center justify-center gap-1.5 bg-[var(--pink)] py-2 text-sm font-semibold text-white transition hover:bg-[var(--pink-dark)]">
                        <Eye className="h-4 w-4" /> Quick view
                      </button>
                    </div>
                    <h2 className="mt-2 text-center text-xs font-semibold uppercase leading-snug tracking-[0.1em] [overflow-wrap:anywhere]"><button onClick={() => openProduct(p.id)} className="hover:text-[var(--pink)]">{p.name}</button></h2>
                    <p className="mt-1 text-center text-xs font-bold uppercase tracking-wider text-[var(--muted)]">{p.audience} · {p.group}</p>
                    <p className="mt-1.5 flex flex-wrap items-baseline justify-center gap-x-2 text-sm">
                      {p.old && <span className="font-bold text-[var(--red)] line-through">{rs(p.old)}</span>}
                      <span className="font-extrabold text-[var(--green)]">{rs(p.price)}</span>
                      {off > 0 && <span className="text-[var(--pink)]">Save {off}%</span>}
                    </p>
                    {p.sizes && (
                      <div className="mt-2 flex flex-wrap justify-center gap-1.5">
                        {p.sizes.map((s) => (
                          <button key={s} onClick={() => setSizes((v) => ({ ...v, [p.id]: s }))} aria-pressed={chosen === s}
                            className={`min-w-9 border px-2 py-1 text-[13px] font-semibold ${chosen === s ? "border-[var(--pink)] bg-[var(--pink)] text-white" : "border-[var(--line)] bg-white hover:border-[var(--pink)]"}`}>{s}</button>
                        ))}
                      </div>
                    )}
                    <button onClick={() => addToCart(p)} className="mt-2.5 flex items-center justify-center gap-1.5 rounded-full border-2 border-[var(--ink)] py-1.5 text-xs font-extrabold uppercase tracking-wide transition hover:border-[var(--pink)] hover:bg-[var(--pink)] hover:text-white">
                      <ShoppingBag className="h-4 w-4" /> Add to Cart
                    </button>
                    <a href={waUrl(productWaText(p))} target="_blank" rel="noopener" aria-label={"WhatsApp par order karein: " + p.name}
                      className="mt-1.5 flex items-center justify-center gap-1.5 rounded-full bg-[#25D366] py-1.5 text-xs font-extrabold uppercase tracking-wide text-white transition hover:bg-[#1eb856]">
                      <WhatsAppIcon className="h-4 w-4" /> WhatsApp Order
                    </a>
                  </article>
                );
              })}
            </div>
          )}

          {catalogReady && filtered.length > limit && (
            <button onClick={() => setLimit(limit + 40)} className="mx-auto mt-8 block rounded-full bg-[var(--pink)] px-6 py-2.5 font-bold text-white">Aur products dikhayein</button>
          )}

          {/* Showing + progress — pic style */}
          {catalogReady && (
          <div className="mt-12">
            <p className="text-center text-sm text-[var(--muted)]">Showing {Math.min(limit, filtered.length)} of {PRODUCTS.length} total</p>
            <div className="mx-auto mt-3 h-1.5 max-w-md overflow-hidden rounded-full bg-[var(--pink-soft)]">
              <div className="h-full rounded-full bg-[var(--pink)] transition-all" style={{ width: Math.max(8, Math.round((filtered.length / PRODUCTS.length) * 100)) + "%" }} />
            </div>
          </div>
          )}

          {/* How to order */}
          <section className="mt-14 rounded-3xl bg-white p-6 ring-1 ring-[var(--line)] sm:p-8">
            <h2 className="font-display text-2xl font-black">Order karna kitna asaan hai</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-3">
              {[
                { n: "1", t: "Product choose karein", s: "Size select kar ke Add to Cart dabayein, ya WhatsApp par direct order karein." },
                { n: "2", t: "Form bhar dein", s: "Naam, mobile number aur address likhein — bas 1 minute lagega." },
                { n: "3", t: "Paisay delivery par dein", s: "Cash on Delivery — pehle product check karein, phir paisay dein." },
              ].map((s) => (
                <div key={s.n} className="flex gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--pink)] font-display text-xl font-black text-white">{s.n}</span>
                  <div>
                    <p className="font-extrabold">{s.t}</p>
                    <p className="mt-1 text-sm text-[var(--muted)]">{s.s}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Footer — pic style */}
          <footer className="mt-14 border-t border-[var(--line)] pt-8">
            <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-3 xl:grid-cols-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em]">Get in Touch</p>
                <p className="mt-3 text-sm font-bold">Phone / Mobile:</p>
                <a href={SHOP.phoneHref} target="_blank" rel="noopener" className="text-sm font-semibold text-[var(--muted)] hover:text-[var(--pink)]">{SHOP.phoneDisplay}</a>
                <p className="mt-3 text-sm font-bold">WhatsApp:</p>
                <a href={WA_GENERAL} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#128C4B] hover:text-[#25D366]"><WhatsAppIcon className="h-4 w-4" /> WhatsApp par Order Karein</a>
                <p className="mt-3 text-sm font-bold">Email:</p>
                <a href={"mailto:" + SHOP.email} target="_blank" rel="noopener" className="text-sm text-[var(--muted)] underline hover:text-[var(--pink)] [overflow-wrap:anywhere]">{SHOP.email}</a>
                <p className="mt-3 text-sm font-bold">Instagram:</p>
                <a href={SHOP.instagram} target="_blank" rel="noopener" className="text-sm text-[var(--muted)] hover:text-[var(--pink)]">{SHOP.instagramHandle}</a>
                <p className="mt-3 text-sm font-bold">YouTube:</p>
                <a href={SHOP.youtube} target="_blank" rel="noopener" className="text-sm text-[var(--muted)] hover:text-[var(--pink)]">{SHOP.youtubeHandle}</a>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em]">Information</p>
                <ul className="mt-3 space-y-2">
                  {INFO_LINKS.map((l) => (
                    <li key={l.label}><button onClick={() => openPage(l.page)} className="text-left text-sm text-[var(--muted)] hover:text-[var(--pink)]">{l.label}</button></li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em]">About</p>
                <ul className="mt-3 space-y-2">
                  {ABOUT_LINKS.map((l) => (
                    <li key={l.label}><button onClick={() => l.page ? openPage(l.page) : setToast(l.label + " jald aa raha hai — filhaal shopping jaari rakhein.")} className="text-left text-sm text-[var(--muted)] hover:text-[var(--pink)]">{l.label}</button></li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em]">Explore</p>
                <ul className="mt-3 space-y-2">
                  {[
                    { label: "Sab Kuch", fn: () => pickMenu("All") },
                    { label: "Women Shoes", fn: () => { goHome(); setAudience("Ladies"); setMenu("Shoes"); setSub(""); } },
                    { label: "Bags", fn: () => pickMenu("Bags") },
                    { label: "Kids", fn: () => pickMenu("Kids") },
                    { label: "Accessories", fn: () => pickMenu("Accessories") },
                    { label: "Sale", fn: () => pickMenu("Sale") },
                  ].map((l) => (
                    <li key={l.label}><button onClick={l.fn} className="text-left text-sm text-[var(--muted)] hover:text-[var(--pink)]">{l.label}</button></li>
                  ))}
                </ul>
              </div>
              <div className="col-span-2 md:col-span-1">
                <p className="text-xs font-bold uppercase tracking-[0.25em]">Sign Up and Save</p>
                <p className="mt-3 text-sm text-[var(--muted)]">Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
                <div className="mt-3 flex items-center gap-2 border-b-2 border-[var(--ink)] pb-1.5">
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") subscribe(); }} placeholder="Enter your email" aria-label="Email likhein"
                    className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--muted)]" />
                  <button onClick={subscribe} aria-label="Subscribe karein" className="shrink-0 rounded-full p-1 transition hover:text-[var(--pink)]"><Mail className="h-5 w-5" /></button>
                </div>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {[
                    { label: "Instagram " + SHOP.instagramHandle, href: SHOP.instagram, node: <Instagram className="h-5 w-5" /> },
                    { label: "Facebook", href: "", node: <Facebook className="h-5 w-5" /> },
                    { label: "YouTube " + SHOP.youtubeHandle, href: SHOP.youtube, node: <Youtube className="h-5 w-5" /> },
                    { label: "X", href: "", node: <span className="text-base font-black">𝕏</span> },
                    { label: "LinkedIn", href: "", node: <Linkedin className="h-5 w-5" /> },
                  ].map((s) => s.href ? (
                    <a key={s.label} aria-label={s.label} href={s.href} target="_blank" rel="noopener"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--pink)] text-white transition hover:bg-[var(--pink-dark)]">{s.node}</a>
                  ) : (
                    <button key={s.label} aria-label={s.label} onClick={() => setToast(s.label + " page ka link jald add hoga — abhi Instagram aur YouTube par follow karein.")}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--ink)] text-white transition hover:bg-[var(--pink)]">{s.node}</button>
                  ))}
                </div>
              </div>
            </div>
            <img src={logoImg} alt="Seeman Stylo — Shop Smart, Live Better" className="logo-blend mx-auto mt-10 h-24 w-auto max-w-[88vw] object-contain sm:h-28" />
            <p className="mt-2 text-center text-xs text-[var(--muted)]">© 2026 Seeman Stylo | All Rights Reserved · {SHOP.phoneDisplay}</p>
            {ownerMode && (
            <p className="mt-3 text-center">
              <button onClick={loadOrders} className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold ring-1 ring-[var(--line)] transition hover:text-[var(--pink)] hover:ring-[var(--pink)]">
                <ClipboardList className="h-4 w-4" /> Shop Owner — Orders Dekhein
              </button>
            </p>
            )}
          </footer>
          </>)}
        </main>
      </div>

      {/* Mobile left menu drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 overflow-y-auto bg-black/50 pt-[max(1rem,var(--safe-area-inset-top))]" role="dialog" aria-label="Menu">
          <div className="slidein flex min-h-full w-[85vw] max-w-xs flex-col bg-white">
            <div className="flex items-center justify-between border-b border-[var(--line)] px-5 py-3">
              <img src={logoImg} alt="Seeman Stylo — Shop Smart, Live Better" className="logo-blend h-14 w-auto max-w-[62vw] object-contain" />
              <button aria-label="Menu band karein" onClick={() => setSidebarOpen(false)} className="rounded-full p-1.5 hover:bg-[var(--pink-soft)]"><X className="h-6 w-6" /></button>
            </div>
            <div className="min-h-0 flex-1">{sidebar}</div>
          </div>
        </div>
      )}

      {/* Cart drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-40 overflow-y-auto bg-black/50 pt-[max(1rem,var(--safe-area-inset-top))]" role="dialog" aria-label="Shopping cart">
          <div className="flex min-h-full items-stretch justify-end">
            <div className="slidein flex w-[92vw] max-w-sm flex-col bg-white p-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-black">{checkoutStep === "form" ? "Order Form" : checkoutStep === "success" ? "Order Mil Gaya ✓" : <>Your Cart {cartCount > 0 && <span className="text-[var(--pink)]">({cartCount})</span>}</>}</h2>
                <button aria-label="Cart band karein" onClick={() => setCartOpen(false)} className="rounded-full p-1.5 hover:bg-[var(--pink-soft)]"><X className="h-6 w-6" /></button>
              </div>
              {checkoutStep === "success" && placedOrder ? (
                <div className="mt-8 flex-1 overflow-y-auto text-center">
                  <CheckCircle2 className="mx-auto h-16 w-16 text-[var(--green)]" />
                  <p className="mt-3 text-lg font-extrabold [overflow-wrap:anywhere]">Shukriya {placedOrder.customerName}!</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">Aapka order <b className="text-[var(--pink)]">#{placedOrder.id}</b> Seeman Stylo ko mil gaya hai.</p>
                  <div className="mt-4 rounded-xl bg-[var(--pink-soft)] p-4 text-left text-sm">
                    {placedOrder.items.map((item, i) => (
                      <p key={i} className="flex justify-between gap-3 py-0.5"><span className="[overflow-wrap:anywhere]">{item.name} ({item.size}) × {item.qty}</span><b>{rs(item.price * item.qty)}</b></p>
                    ))}
                    <p className="flex justify-between gap-3 py-0.5"><span>Delivery</span><b className="text-[var(--green)]">FREE</b></p>
                    <p className="mt-2 flex justify-between gap-3 border-t border-white pt-2 text-base font-black"><span>Total (delivery par dein)</span><span>{rs(placedOrder.total)}</span></p>
                    <p className="mt-2 text-[var(--muted)] [overflow-wrap:anywhere]">{placedOrder.address}, {placedOrder.city} · {placedOrder.phone}</p>
                  </div>
                  <p className="mt-3 text-sm text-[var(--muted)]">Hum jald {placedOrder.phone} par call kar ke order confirm kareinge. Sawal ho to call karein <a href={SHOP.phoneHref} target="_blank" rel="noopener" className="font-bold text-[var(--pink)] underline">{SHOP.phoneDisplay}</a></p>
                  <button onClick={() => { setCartOpen(false); setCheckoutStep("cart"); setOrderForm({ name: "", phone: "", address: "", city: "", note: "" }); }} className="mt-5 rounded-full bg-[var(--pink)] px-6 py-3 font-extrabold text-white hover:bg-[var(--pink-dark)]">Shopping Jaari Rakhein</button>
                </div>
              ) : checkoutStep === "form" ? (
                <div className="mt-4 min-h-0 flex-1 overflow-y-auto pr-0.5">
                  <button onClick={() => setCheckoutStep("cart")} className="flex items-center gap-1 text-sm font-bold text-[var(--pink)]"><ArrowLeft className="h-4 w-4" /> Cart par wapas</button>
                  <div className="mt-3 rounded-xl bg-[var(--pink-soft)] p-3.5 text-sm">
                    {cart.map((l) => { const p = PRODUCTS.find((x) => x.id === l.id)!; return (
                      <p key={l.key} className="flex justify-between gap-3 py-0.5"><span className="[overflow-wrap:anywhere]">{p.name} ({l.size}) × {l.qty}</span><b>{rs(p.price * l.qty)}</b></p> ); })}
                    <p className="flex justify-between gap-3 py-0.5"><span>Delivery</span><b className="text-[var(--green)]">FREE</b></p>
                    <p className="mt-1.5 flex justify-between gap-3 border-t border-white pt-1.5 font-black"><span>Total</span><span>{rs(cartTotal)}</span></p>
                  </div>
                  <div className="mt-4 space-y-3">
                    <label className="block text-sm font-bold">Poora Naam *
                      <input value={orderForm.name} onChange={(e) => setOrderForm({ ...orderForm, name: e.target.value })} placeholder="Maslan: Ahmed Khan" className="mt-1 w-full rounded-xl border-2 border-[var(--line)] px-3.5 py-2.5 text-base font-medium outline-none focus:border-[var(--pink)]" />
                    </label>
                    <label className="block text-sm font-bold">Mobile Number *
                      <input value={orderForm.phone} onChange={(e) => setOrderForm({ ...orderForm, phone: e.target.value })} placeholder="03xxxxxxxxx" inputMode="tel" className="mt-1 w-full rounded-xl border-2 border-[var(--line)] px-3.5 py-2.5 text-base font-medium outline-none focus:border-[var(--pink)]" />
                    </label>
                    <label className="block text-sm font-bold">Sheher (City) *
                      <input value={orderForm.city} onChange={(e) => setOrderForm({ ...orderForm, city: e.target.value })} placeholder="Maslan: Lahore" className="mt-1 w-full rounded-xl border-2 border-[var(--line)] px-3.5 py-2.5 text-base font-medium outline-none focus:border-[var(--pink)]" />
                    </label>
                    <label className="block text-sm font-bold">Poora Address *
                      <textarea value={orderForm.address} onChange={(e) => setOrderForm({ ...orderForm, address: e.target.value })} placeholder="Ghar number, gali, area, qareebi mashhoor jagah" rows={3} className="mt-1 w-full rounded-xl border-2 border-[var(--line)] px-3.5 py-2.5 text-base font-medium outline-none focus:border-[var(--pink)]" />
                    </label>
                    <label className="block text-sm font-bold">Note (optional)
                      <input value={orderForm.note} onChange={(e) => setOrderForm({ ...orderForm, note: e.target.value })} placeholder="Koi khaas baat ho to likh dein" className="mt-1 w-full rounded-xl border-2 border-[var(--line)] px-3.5 py-2.5 text-base font-medium outline-none focus:border-[var(--pink)]" />
                    </label>
                  </div>
                  {orderError && <p className="pop mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm font-bold text-[var(--red)] [overflow-wrap:anywhere]">{orderError}</p>}
                  <button onClick={placeOrder} disabled={placing} className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--pink)] py-3.5 text-base font-extrabold uppercase tracking-wide text-white hover:bg-[var(--pink-dark)] disabled:opacity-60">
                    <Truck className="h-5 w-5" /> {placing ? "Order bhej raha hai…" : "Order Confirm Karein — " + rs(cartTotal)}
                  </button>
                  <div className="mt-3 rounded-xl ring-1 ring-[var(--line)] p-3.5 text-sm">
                    <p className="font-black">Payment tareeqay:</p>
                    <p className="mt-1 font-semibold">💵 Cash on Delivery — paisay parcel milne par dein</p>
                    {PAYMENTS.map((pay) => (
                      <p key={pay.name} className="mt-0.5 flex justify-between gap-3 font-semibold"><span>{pay.name}</span><b className="tracking-wide">{pay.number}</b></p>
                    ))}
                    <p className="mt-1.5 text-xs font-semibold text-[var(--muted)]">Delivery FREE hai · 4 din mein milega · Exchange/wapsi 1 haftay ke andar</p>
                  </div>
                  <p className="mt-2 text-center text-xs font-semibold text-[var(--muted)]">Order ke baad hum call kar ke confirm kareinge.</p>
                  <a href={waUrl(cartWaText())} target="_blank" rel="noopener" className="mb-2 mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 text-sm font-extrabold uppercase tracking-wide text-white transition hover:bg-[#1eb856]">
                    <WhatsAppIcon className="h-5 w-5" /> Ya WhatsApp par Order Karein
                  </a>
                </div>
              ) : cart.length === 0 ? (
                <div className="mt-10 text-center">
                  <ShoppingBag className="mx-auto h-14 w-14 text-[var(--line)]" />
                  <p className="mt-3 font-bold">Cart khaali hai.</p>
                  <button onClick={() => setCartOpen(false)} className="mt-3 rounded-full bg-[var(--pink)] px-5 py-2.5 font-bold text-white">Shopping shuru karein</button>
                </div>
              ) : (
                <>
                  <ul className="mt-4 flex-1 space-y-3 overflow-y-auto">
                    {cart.map((l) => {
                      const p = PRODUCTS.find((x) => x.id === l.id)!;
                      return (
                        <li key={l.key} className="flex gap-3 rounded-xl ring-1 ring-[var(--line)] p-3">
                          {p.img ? <img src={p.img} alt={p.name} className="h-16 w-14 shrink-0 rounded-lg object-cover" /> :
                            <div className="flex h-16 w-14 shrink-0 items-center justify-center rounded-lg" style={{ background: p.tile }}><TileIcon group={p.group} small /></div>}
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-bold leading-snug [overflow-wrap:anywhere]">{p.name}</p>
                            <p className="text-xs font-semibold text-[var(--muted)]">Size: {l.size} · {rs(p.price)}</p>
                            <div className="mt-1.5 flex items-center gap-2">
                              <button aria-label="Quantity kam karein" onClick={() => setCart((c) => c.map((x) => x.key === l.key ? { ...x, qty: x.qty - 1 } : x).filter((x) => x.qty > 0))} className="rounded-full ring-1 ring-[var(--line)] p-1 hover:ring-[var(--pink)]"><Minus className="h-4 w-4" /></button>
                              <span className="min-w-5 text-center font-extrabold">{l.qty}</span>
                              <button aria-label="Quantity barhayein" onClick={() => setCart((c) => c.map((x) => x.key === l.key ? { ...x, qty: x.qty + 1 } : x))} className="rounded-full ring-1 ring-[var(--line)] p-1 hover:ring-[var(--pink)]"><Plus className="h-4 w-4" /></button>
                              <span className="ml-auto font-extrabold text-[var(--green)]">{rs(p.price * l.qty)}</span>
                              <button aria-label="Item hatayein" onClick={() => setCart((c) => c.filter((x) => x.key !== l.key))} className="rounded-full p-1 text-[var(--red)] hover:bg-red-50"><Trash2 className="h-4 w-4" /></button>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                  <div className="mt-4 border-t border-[var(--line)] pt-4">
                    <p className="flex justify-between text-base font-bold"><span>Delivery</span><span className="text-[var(--green)]">FREE</span></p>
                    <p className="mt-1 flex justify-between text-xl font-black"><span>Total</span><span>{rs(cartTotal)}</span></p>
                    <button onClick={() => { setNotice(""); setOrderError(""); setCheckoutStep("form"); }}
                      className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--pink)] py-3 text-base font-extrabold uppercase tracking-wide text-white hover:bg-[var(--pink-dark)]"><Truck className="h-5 w-5" /> Checkout — Order Karein</button>
                    <a href={waUrl(cartWaText())} target="_blank" rel="noopener"
                      className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 text-base font-extrabold uppercase tracking-wide text-white transition hover:bg-[#1eb856]">
                      <WhatsAppIcon className="h-5 w-5" /> Cart WhatsApp par Bhejein
                    </a>
                    <p className="mt-2 text-center text-xs font-semibold text-[var(--muted)]">Free delivery · Cash on Delivery, EasyPaisa, UPaisa, SadaPay · Sawal ho to call karein <a href={SHOP.phoneHref} target="_blank" rel="noopener" className="text-[var(--pink)] underline">{SHOP.phoneDisplay}</a></p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Quick view */}
      {quick && (
        <div className="fixed inset-0 z-40 overflow-y-auto bg-black/50 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]" role="dialog" aria-label={"Quick view " + quick.name}>
          <div className="flex min-h-full items-center justify-center">
            <div className="pop relative grid w-full max-w-2xl overflow-hidden rounded-2xl bg-white sm:grid-cols-2">
              <button aria-label="Band karein" onClick={() => setQuick(null)} className="absolute right-3 top-3 z-10 rounded-full bg-white p-1.5 shadow hover:bg-[var(--pink-soft)]"><X className="h-6 w-6" /></button>
              {quick.img ? <img src={quick.img} alt={quick.name} className="max-h-[calc(100dvh-var(--safe-area-inset-top)-6rem)] w-full object-cover" /> :
                <div className="flex min-h-64 flex-col items-center justify-center gap-2 p-6" style={{ background: quick.tile }}>
                  <TileIcon group={quick.group} />
                  <span className="font-extrabold uppercase tracking-widest text-[var(--muted)]">{quick.sub}</span>
                </div>}
              <div className="p-5">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--pink)]">{quick.audience} · {quick.group}</p>
                <h2 className="mt-1 text-xl font-extrabold uppercase leading-snug tracking-wide [overflow-wrap:anywhere]">{quick.name}</h2>
                <p className="mt-2 text-sm text-[var(--muted)]">{quick.note}</p>
                <p className="mt-3 flex flex-wrap items-baseline gap-x-2">
                  {quick.old && <span className="font-bold text-[var(--red)] line-through">{rs(quick.old)}</span>}
                  <span className="text-2xl font-black text-[var(--green)]">{rs(quick.price)}</span>
                  {quick.old && <span className="font-bold text-[var(--pink)]">Save {Math.round((1 - quick.price / quick.old) * 100)}%</span>}
                </p>
                {quick.sizes && (
                  <>
                    <p className="mt-4 text-sm font-bold">Size choose karein:</p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {quick.sizes.map((s) => (
                        <button key={s} onClick={() => setSizes((v) => ({ ...v, [quick.id]: s }))}
                          className={`min-w-10 border px-2.5 py-1.5 font-semibold ${(sizes[quick.id] ?? quick.sizes![0]) === s ? "border-[var(--pink)] bg-[var(--pink)] text-white" : "border-[var(--line)] hover:border-[var(--pink)]"}`}>{s}</button>
                      ))}
                    </div>
                  </>
                )}
                <button onClick={() => { const id = quick.id; setQuick(null); openProduct(id); }}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-full py-3 font-extrabold uppercase tracking-wide ring-2 ring-[var(--ink)] transition hover:ring-[var(--pink)] hover:text-[var(--pink)]">
                  <Eye className="h-5 w-5" /> Poori Tafseel Dekhein
                </button>
                <button onClick={() => { addToCart(quick); setQuick(null); setCartOpen(true); }}
                  className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--pink)] py-3 font-extrabold uppercase tracking-wide text-white hover:bg-[var(--pink-dark)]">
                  <Check className="h-5 w-5" /> Add to Cart
                </button>
                <a href={waUrl(productWaText(quick))} target="_blank" rel="noopener"
                  className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 font-extrabold uppercase tracking-wide text-white transition hover:bg-[#1eb856]">
                  <WhatsAppIcon className="h-5 w-5" /> WhatsApp par Order Karein
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Owner orders */}
      {ordersOpen && (
        <div className="fixed inset-0 z-40 overflow-y-auto bg-black/50 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]" role="dialog" aria-label="Shop orders">
          <div className="flex min-h-full items-start justify-center py-4">
            <div className="pop w-full max-w-2xl rounded-2xl bg-white p-5">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-display text-2xl font-black">Orders {orders.length > 0 && <span className="text-[var(--pink)]">({orders.length})</span>}</h2>
                <button aria-label="Orders band karein" onClick={() => setOrdersOpen(false)} className="rounded-full p-1.5 hover:bg-[var(--pink-soft)]"><X className="h-6 w-6" /></button>
              </div>
              {ordersLoading ? <p className="mt-6 text-center font-bold text-[var(--muted)]">Orders load ho rahe hain…</p>
              : ordersError ? (
                <div className="mt-6 text-center">
                  <p className="rounded-xl bg-[var(--pink-soft)] px-4 py-3 font-bold [overflow-wrap:anywhere]">{ordersError}</p>
                  <button onClick={loadOrders} className="mt-3 rounded-full bg-[var(--pink)] px-5 py-2.5 font-bold text-white">Dobara try karein</button>
                </div>
              ) : orders.length === 0 ? <p className="mt-6 text-center font-bold text-[var(--muted)]">Abhi tak koi order nahi aaya.</p>
              : (
                <ul className="mt-4 space-y-3">
                  {orders.map((o) => (
                    <li key={o.id} className="rounded-xl p-4 ring-1 ring-[var(--line)]">
                      <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-extrabold">
                        <span>Order #{o.id}</span>
                        <span className={`rounded-full px-2 py-0.5 text-xs font-black uppercase ${o.status === "done" ? "bg-green-100 text-[var(--green)]" : o.status === "cancelled" ? "bg-red-100 text-[var(--red)]" : "bg-[var(--pink-soft)] text-[var(--pink-dark)]"}`}>{o.status === "done" ? "Done" : o.status === "cancelled" ? "Cancelled" : "New"}</span>
                        <span className="ml-auto text-[var(--green)]">{rs(o.total)}</span>
                      </p>
                      <p className="mt-1 text-sm font-bold [overflow-wrap:anywhere]">{o.customerName} · <a href={"tel:" + o.phone} target="_blank" rel="noopener" className="text-[var(--pink)] underline">{o.phone}</a></p>
                      <p className="text-sm text-[var(--muted)] [overflow-wrap:anywhere]">{o.address}, {o.city}{o.note ? " · Note: " + o.note : ""}</p>
                      <p className="mt-1 text-sm [overflow-wrap:anywhere]">{o.items.map((i) => i.name + " (" + i.size + ") × " + i.qty).join(", ")}</p>
                      <p className="mt-1 text-xs text-[var(--muted)]">{new Date(o.createdAt).toLocaleString()}</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {o.status !== "done" && <button onClick={() => changeOrderStatus(o.id, "done")} className="rounded-full bg-[var(--green)] px-3.5 py-1.5 text-sm font-bold text-white">Done mark karein</button>}
                        {o.status !== "cancelled" && <button onClick={() => changeOrderStatus(o.id, "cancelled")} className="rounded-full px-3.5 py-1.5 text-sm font-bold text-[var(--red)] ring-1 ring-[var(--red)]">Cancel karein</button>}
                        {o.status !== "new" && <button onClick={() => changeOrderStatus(o.id, "new")} className="rounded-full px-3.5 py-1.5 text-sm font-bold ring-1 ring-[var(--line)]">New par wapas</button>}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Added toast */}
      {toast && !cartOpen && !sidebarOpen && !ordersOpen && (
        <button onClick={() => { const openCart = toast.includes("cart mein add"); setToast(""); if (openCart) { if (checkoutStep === "success") setCheckoutStep("cart"); setCartOpen(true); } }} className="pop fixed bottom-24 left-1/2 z-30 w-[calc(100vw-2rem)] max-w-md -translate-x-1/2 rounded-full bg-[var(--ink)] px-5 py-3 text-center text-sm font-bold text-white shadow-xl [overflow-wrap:anywhere]">
          {toast}{toast.includes("cart mein add") ? " — Cart dekhein →" : ""}
        </button>
      )}

      {/* Floating WhatsApp order button — har page par */}
      <a href={WA_GENERAL} target="_blank" rel="noopener" aria-label="WhatsApp par order karein — Seeman Stylo"
        className="wa-float fixed bottom-5 right-4 z-30 flex items-center gap-2 rounded-full bg-[#25D366] py-3 pl-3.5 pr-4 text-white shadow-2xl transition hover:scale-105 hover:bg-[#1eb856]">
        <span className="relative flex h-6 w-6 items-center justify-center">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-30" />
          <WhatsAppIcon className="relative h-6 w-6" />
        </span>
        <span className="text-sm font-extrabold leading-tight">WhatsApp<br />Order</span>
      </a>
    </div>
  );
}
