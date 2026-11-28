import { createEffect, createSignal, For, Show } from "solid-js";
import { useLocation } from "@solidjs/router";
import { cartCount } from "~/lib/cart";
import { openCart } from "~/lib/cart-ui";
import { CloseIcon, MenuIcon, CartIcon } from "./icons";

const NAV = [
  { href: "/menu", label: "Cakes" },
  { href: "/about", label: "Our story" },
  { href: "/order", label: "Order" },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = createSignal(false);
  const location = useLocation();

  createEffect(
    () => location.pathname,
    () => {
      setMobileOpen(false);
    },
  );

  return (
    <header class="site-header">
      <div class="announcement">
        <span>Small-batch pickup in Kingston</span>
        <span class="announcement-dot" aria-hidden="true" />
        <span>Order by Thursday for the weekend</span>
      </div>

      <div class="header-inner">
        <a class="brand" href="/" aria-label="Christ Cakes home">
          <span class="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span class="brand-word">
            Christ <em>Cakes</em>
          </span>
        </a>

        <nav class="desktop-nav" aria-label="Primary">
          <For each={NAV}>
            {(item) => (
              <a
                class={location.pathname === item.href ? "nav-link is-active" : "nav-link"}
                href={item.href}
              >
                {item.label}
              </a>
            )}
          </For>
        </nav>

        <div class="header-actions">
          <button class="cart-button" type="button" onClick={openCart}>
            <CartIcon size={18} />
            <span class="cart-button-label">Cart</span>
            <span class="cart-count" aria-label={`${cartCount()} items in cart`}>
              {cartCount()}
            </span>
          </button>
          <button
            class="mobile-menu-button"
            type="button"
            aria-expanded={mobileOpen() ? "true" : "false"}
            aria-controls="mobile-nav"
            onClick={() => {
              setMobileOpen((open) => !open);
            }}
          >
            <Show when={mobileOpen()} fallback={<MenuIcon />}>
              <CloseIcon />
            </Show>
            <span class="visually-hidden">{mobileOpen() ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      <Show when={mobileOpen()}>
        <nav id="mobile-nav" class="mobile-nav" aria-label="Mobile">
          <For each={NAV}>
            {(item) => (
              <a
                class={
                  location.pathname === item.href ? "mobile-nav-link is-active" : "mobile-nav-link"
                }
                href={item.href}
              >
                {item.label}
              </a>
            )}
          </For>
          <a class="mobile-nav-link mobile-nav-cta" href="/order">
            Start an order
          </a>
        </nav>
      </Show>
    </header>
  );
}
