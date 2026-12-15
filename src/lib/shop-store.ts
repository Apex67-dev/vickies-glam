import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useEffect, useState } from "react";
import { publishedShop } from "@/lib/shop-public";
import type { PayMethod } from "@/lib/catalog";

export type CartItem = {
  key: string;
  slug: string;
  name: string;
  variantId: string;
  variantName: string;
  unitPrice: number;
  qty: number;
  image: string;
  note: string;
};

export type OrderLine = {
  slug: string;
  name: string;
  variantName: string;
  unitPrice: number;
  qty: number;
  note: string;
  image: string;
};

export type OrderStatus = "placed" | "sent" | "received" | "done";
export type EmailStatus = "waiting" | "sent" | "replied";

export type ShopOrder = {
  ref: string;
  createdAt: string;
  status: OrderStatus;
  emailStatus: EmailStatus;
  lines: OrderLine[];
  customer: { name: string; phone: string; email: string; note: string };
  fulfilment: { areaLabel: string; zone: "pickup" | "accra" | "outside"; fee: number };
  payment: { method: PayMethod; payerPhone: string };
  payout: { momoNumber: string; momoName: string; whatsapp: string };
  subtotal: number;
  total: number;
};

export type Settings = {
  whatsapp: string;
  momoNumber: string;
  momoName: string;
  accraFee: number;
  outsideFee: number;
};

export const defaultSettings: Settings = {
  whatsapp: "",
  momoNumber: "",
  momoName: "",
  accraFee: 20,
  outsideFee: 45,
};

type ShopState = {
  cart: CartItem[];
  orders: ShopOrder[];
  settings: Settings;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addItem: (item: CartItem) => void;
  setQty: (key: string, qty: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  placeOrder: (draft: Omit<ShopOrder, "ref" | "createdAt" | "status" | "emailStatus">) => string;
  setStatus: (ref: string, status: OrderStatus) => void;
  setEmailStatus: (ref: string, emailStatus: EmailStatus) => void;
  setSettings: (settings: Settings) => void;
};

function makeRef() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  let code = "";
  for (const byte of bytes) code += alphabet[byte % alphabet.length];
  return `VG-${code}`;
}

export const useShopStore = create<ShopState>()(
  persist(
    (set) => ({
      cart: [],
      orders: [],
      settings: defaultSettings,
      cartOpen: false,
      setCartOpen: (cartOpen) => set({ cartOpen }),
      addItem: (item) =>
        set((state) => {
          const index = state.cart.findIndex((line) => line.key === item.key);
          if (index === -1) return { cart: [...state.cart, { ...item, qty: Math.min(10, item.qty) }] };
          const cart = state.cart.slice();
          const previous = cart[index];
          if (!previous) return {};
          cart[index] = {
            ...previous,
            qty: Math.min(10, previous.qty + item.qty),
            note: item.note || previous.note,
          };
          return { cart };
        }),
      setQty: (key, qty) =>
        set((state) => ({
          cart:
            qty <= 0
              ? state.cart.filter((line) => line.key !== key)
              : state.cart.map((line) => (line.key === key ? { ...line, qty: Math.min(10, qty) } : line)),
        })),
      removeItem: (key) => set((state) => ({ cart: state.cart.filter((line) => line.key !== key) })),
      clearCart: () => set({ cart: [] }),
      placeOrder: (draft) => {
        const ref = makeRef();
        const order: ShopOrder = {
          ...draft,
          ref,
          createdAt: new Date().toISOString(),
          status: "placed",
          emailStatus: "waiting",
        };
        set((state) => ({ orders: [order, ...state.orders].slice(0, 40), cart: [] }));
        return ref;
      },
      setStatus: (ref, status) =>
        set((state) => ({
          orders: state.orders.map((order) => (order.ref === ref ? { ...order, status } : order)),
        })),
      setEmailStatus: (ref, emailStatus) =>
        set((state) => ({
          orders: state.orders.map((order) => (order.ref === ref ? { ...order, emailStatus } : order)),
        })),
      setSettings: (settings) => set({ settings }),
    }),
    {
      name: "vickies-glam",
      partialize: (state) => ({ cart: state.cart, orders: state.orders, settings: state.settings }),
    },
  ),
);

export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    const unsub = useShopStore.persist.onFinishHydration(() => setHydrated(true));
    if (useShopStore.persist.hasHydrated()) setHydrated(true);
    return unsub;
  }, []);
  return hydrated;
}

export function cartCount(items: CartItem[]) {
  return items.reduce((sum, item) => sum + item.qty, 0);
}

export function cartSubtotal(items: CartItem[]) {
  return items.reduce((sum, item) => sum + item.qty * item.unitPrice, 0);
}

export function lineTitle(item: { name: string; variantName: string }) {
  return item.variantName ? `${item.name} · ${item.variantName}` : item.name;
}

export function payoutFrom(settings: Settings) {
  return {
    whatsapp: settings.whatsapp.trim() || publishedShop.whatsapp,
    momoNumber: settings.momoNumber.trim() || publishedShop.momoNumber,
    momoName: (settings.momoName.trim() && settings.momoName.trim() !== "Vickie's Glam"
      ? settings.momoName.trim()
      : publishedShop.momoName),
    accraFee: settings.accraFee > 0 ? settings.accraFee : publishedShop.accraFee,
    outsideFee: settings.outsideFee > 0 ? settings.outsideFee : publishedShop.outsideFee,
  };
}

export function orderMessage(order: ShopOrder) {
  const lines = order.lines
    .map((line, index) => {
      const note = line.note ? ` (${line.note})` : "";
      return `${index + 1}. ${lineTitle(line)} × ${line.qty}${note} — GHC ${(line.unitPrice * line.qty).toFixed(2)}`;
    })
    .join("\n");
  const pay = order.payment.payerPhone
    ? `I am paying by ${methodLabel(order.payment.method)} from ${order.payment.payerPhone}.`
    : `I am paying by ${methodLabel(order.payment.method)}.`;
  const sent = order.status === "sent" || order.status === "received" || order.status === "done" ? "\nI have sent the money. Please confirm." : "";
  return [
    "Hello Vickie's Glam, I just ordered.",
    "",
    `Reference: ${order.ref}`,
    `Name: ${order.customer.name}`,
    `Phone: ${order.customer.phone}`,
    `Email: ${order.customer.email || "not given"}`,
    `Copy to: ${publishedShop.email}`,
    order.customer.note ? `Note: ${order.customer.note}` : "",
    "",
    lines,
    "",
    `Total: GHC ${order.total.toFixed(2)}`,
    `Pay MoMo to ${order.payout.momoNumber || publishedShop.momoNumber}.`,
    `Name on the wallet: ${order.payout.momoName || publishedShop.momoName}.`,
    "Put the reference on the transfer.",
    "Nothing goes out until the payment is confirmed.",
    "",
    pay + sent,
  ]
    .filter((line) => line !== "")
    .join("\n");
}

/** The shop email. Plain text, because the mail app cannot take a designed page. */
export function receiptSubject(order: ShopOrder) {
  return `Your Vickie's Glam receipt ${order.ref}`;
}

export function receiptText(order: ShopOrder) {
  const lines = order.lines
    .map((line, index) => {
      const note = line.note ? ` (${line.note})` : "";
      return `${index + 1}. ${lineTitle(line)} × ${line.qty}${note} — GHC ${(line.unitPrice * line.qty).toFixed(2)}`;
    })
    .join("\n");
  const wallet = order.payout.momoNumber || publishedShop.momoNumber;
  const name = order.payout.momoName || publishedShop.momoName;
  return [
    `Hello ${order.customer.name},`,
    "",
    "Thank you for your order from Vickie's Glam Cosmetics.",
    "Beauty at its best.",
    "",
    `Reference: ${order.ref}`,
    `Phone: ${order.customer.phone}`,
    order.customer.email ? `Email: ${order.customer.email}` : "",
    order.customer.note ? `Note: ${order.customer.note}` : "",
    "",
    "Your pieces",
    lines,
    "",
    `Total: GHC ${order.total.toFixed(2)}`,
    "",
    "How to pay",
    `Send the total by Mobile Money to ${wallet}.`,
    `The name on the wallet is ${name}, Vickie's Glam Cosmetics.`,
    `Put ${order.ref} in the reference.`,
    "The order stays until that payment is confirmed. This message never asks for a MoMo PIN.",
    "",
    "Victoria Kwao",
    "Vickie's Glam Cosmetics",
    publishedShop.location,
    publishedShop.email,
    publishedShop.whatsapp,
  ]
    .filter((line) => line !== "")
    .join("\n");
}

export function receiptMailto(order: ShopOrder) {
  const to = order.customer.email || publishedShop.email;
  const params = new URLSearchParams();
  params.set("subject", receiptSubject(order));
  params.set("body", receiptText(order));
  if (order.customer.email && order.customer.email !== publishedShop.email) params.set("cc", publishedShop.email);
  return `mailto:${to}?${params.toString()}`;
}

export function receiptGmail(order: ShopOrder) {
  const to = order.customer.email || publishedShop.email;
  const params = new URLSearchParams();
  params.set("view", "cm");
  params.set("fs", "1");
  params.set("to", to);
  params.set("su", receiptSubject(order));
  params.set("body", receiptText(order));
  if (order.customer.email && order.customer.email !== publishedShop.email) params.set("cc", publishedShop.email);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export function methodLabel(method: PayMethod) {
  if (method === "mtn") return "MTN MoMo";
  if (method === "telecel") return "Telecel Cash";
  if (method === "at") return "AirtelTigo Money";
  return "Mobile Money";
}
