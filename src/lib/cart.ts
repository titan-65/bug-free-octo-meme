import { createMemo, createStore } from "solid-js";
import type { Cake, CartItem, OrderDraft, PlacedOrder } from "./types";

const STORAGE_KEY = "christ-cakes-cart-v1";

function isCartItem(item: unknown): item is CartItem {
  if (!item || typeof item !== "object") return false;
  const line = item as Record<string, unknown>;
  return (
    typeof line.id === "string" &&
    typeof line.name === "string" &&
    typeof line.price === "number" &&
    typeof line.image === "string" &&
    typeof line.quantity === "number" &&
    line.quantity > 0
  );
}

function readCart(): CartItem[] {
  if (typeof localStorage === "undefined") return [];

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isCartItem);
  } catch {
    return [];
  }
}

const [cart, setCart] = createStore<{ items: CartItem[] }>({ items: readCart() });

export { cart };

export const cartCount = createMemo(() =>
  cart.items.reduce((total, item) => total + item.quantity, 0),
);

export const cartSubtotal = createMemo(() =>
  cart.items.reduce((total, item) => total + item.price * item.quantity, 0),
);

export function addToCart(cake: Cake): void {
  setCart((draft) => {
    const existing = draft.items.find((item) => item.id === cake.id);
    if (existing) {
      existing.quantity += 1;
      return;
    }
    draft.items.push({
      id: cake.id,
      name: cake.name,
      price: cake.price,
      image: cake.image,
      quantity: 1,
    });
  });
}

export function setQuantity(id: string, quantity: number): void {
  setCart((draft) => {
    const item = draft.items.find((line) => line.id === id);
    if (!item) return;
    if (quantity <= 0) {
      draft.items = draft.items.filter((line) => line.id !== id);
      return;
    }
    item.quantity = quantity;
  });
}

export function removeItem(id: string): void {
  setCart((draft) => {
    draft.items = draft.items.filter((line) => line.id !== id);
  });
}

export function clearCart(): void {
  setCart((draft) => {
    draft.items = [];
  });
}

export function persistCart(): void {
  if (typeof localStorage === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart.items));
}

export function formatMoney(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export async function placeOrder(
  items: CartItem[],
  total: number,
  customer: OrderDraft,
): Promise<PlacedOrder> {
  const { promise, resolve } = Promise.withResolvers<void>();
  setTimeout(resolve, 900);
  await promise;
  return {
    id: `CC-${Math.floor(1000 + Math.random() * 9000)}`,
    items,
    total,
    customer,
    pickupDate: customer.pickupDate,
  };
}
