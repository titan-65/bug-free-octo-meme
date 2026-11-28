import { createEffect } from "solid-js";
import type { JSX } from "@solidjs/web";
import { useLocation } from "@solidjs/router";
import { cart, persistCart } from "~/lib/cart";
import { CartDrawer } from "./CartDrawer";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

interface AppShellProps {
  children?: JSX.Element;
}

export function AppShell(props: AppShellProps) {
  const location = useLocation();

  createEffect(
    () => cart.items.map((item) => `${item.id}:${item.quantity}`).join("|"),
    () => persistCart(),
  );

  createEffect(
    () => location.pathname,
    () => window.scrollTo({ top: 0, behavior: "auto" }),
  );

  return (
    <div class="app-shell">
      <a class="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">{props.children}</main>
      <SiteFooter />
      <CartDrawer />
    </div>
  );
}
