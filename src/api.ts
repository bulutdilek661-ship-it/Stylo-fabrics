import { z } from "zod";
import { defineApi, mutation, query } from "@app/sdk";

export type OrderItem = { id: string; name: string; size: string; qty: number; price: number };
export type StoreProduct = {
  id: string;
  name: string;
  audience: "Men" | "Ladies" | "Kids";
  group: string;
  sub: string;
  price: number;
  old?: number;
  sizes?: string[];
  tags: string[];
  img?: string;
  tile: string;
  note: string;
  sourceUrl?: string;
};

export type FeedSyncResult = {
  styloCount: number;
  mustafaCount: number;
  errors: string[];
  syncedAt: string;
};

export type Order = {
  id: number;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  note: string;
  items: OrderItem[];
  total: number;
  status: string;
  createdAt: string;
};

export const api = defineApi({
  listProducts: query({
    description: "List active, in-stock supplier products for the Seeman Stylo storefront. Prices include the configured shop margin.",
    exposeToAgent: false,
  }).returns<StoreProduct[]>(),
  syncSupplierFeeds: mutation({
    description: "Refresh the public product catalogues from Stylo.pk and Mustafa Khattak Fabrics. Only the shop owner can run this sync.",
    exposeToAgent: false,
  }).returns<FeedSyncResult>(),
  placeOrder: mutation({
    description: "Place a cash-on-delivery order for Seeman Stylo with customer name, phone, address, city and cart items.",
    exposeToAgent: true,
    input: z.object({
      customerName: z.string().trim().min(2).max(80).describe("Customer full name"),
      phone: z.string().trim().min(10).max(20).describe("Customer mobile number"),
      address: z.string().trim().min(8).max(300).describe("Delivery address"),
      city: z.string().trim().min(2).max(60).describe("Delivery city"),
      note: z.string().trim().max(300).default("").describe("Optional note for the shop"),
      items: z.array(z.object({
        id: z.string().trim().min(1).max(60),
        size: z.string().trim().min(1).max(20),
        qty: z.number().int().min(1).max(20),
      })).min(1).max(50).describe("Cart items with product id, size and quantity"),
    }),
  }).returns<Order>(),
  listOrders: query({
    description: "List all Seeman Stylo orders, newest first. Only the shop owner can see orders.",
    exposeToAgent: true,
  }).returns<Order[]>(),
  setOrderStatus: mutation({
    description: "Mark a Seeman Stylo order as new, done or cancelled. Only the shop owner can change order status.",
    exposeToAgent: true,
    input: z.object({
      id: z.number().int(),
      status: z.enum(["new", "done", "cancelled"]),
    }),
  }).returns<Order>(),
  subscribeEmail: mutation({
    description: "Save an email address for Seeman Stylo offers and deals.",
    exposeToAgent: false,
    input: z.object({
      email: z.string().trim().max(120).regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Sahi email likhein").describe("Subscriber email"),
    }),
  }).returns<{ ok: boolean }>(),
});
