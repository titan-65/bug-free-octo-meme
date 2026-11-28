import { createSignal } from "solid-js";

const [cartOpen, setCartOpen] = createSignal(false);

export { cartOpen };

export function openCart(): void {
  setCartOpen(true);
}

export function closeCart(): void {
  setCartOpen(false);
}

export function toggleCart(): void {
  setCartOpen((open) => !open);
}
