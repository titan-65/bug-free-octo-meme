import { createEffect, For, Show } from "solid-js";
import { Portal } from "@solidjs/web";
import { cart, cartSubtotal, formatMoney, removeItem, setQuantity } from "~/lib/cart";
import { cartOpen, closeCart } from "~/lib/cart-ui";
import { CloseIcon, MinusIcon, PlusIcon, CartIcon, ArrowIcon } from "./icons";

export function CartDrawer() {
  let closeButton: HTMLButtonElement | undefined;

  createEffect(
    () => cartOpen(),
    (open) => {
      if (!open) return;

      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") closeCart();
      };

      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      document.addEventListener("keydown", onKeyDown);
      queueMicrotask(() => closeButton?.focus());

      return () => {
        document.body.style.overflow = previousOverflow;
        document.removeEventListener("keydown", onKeyDown);
      };
    },
  );

  return (
    <Portal>
      <Show when={cartOpen()}>
        <div class="cart-overlay" onClick={closeCart}>
          <aside
            class="cart-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div class="cart-header">
              <div>
                <p class="eyebrow">Your order</p>
                <h2 id="cart-title">The cake box</h2>
              </div>
              <button
                ref={(element) => {
                  closeButton = element;
                }}
                class="icon-button"
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
              >
                <CloseIcon />
              </button>
            </div>

            <Show
              when={cart.items.length > 0}
              fallback={
                <div class="cart-empty">
                  <CartIcon size={38} />
                  <h3>Nothing in the box yet.</h3>
                  <p>Pick a cake from the counter and it will show up here.</p>
                  <a class="button button-dark" href="/menu" onClick={closeCart}>
                    Browse the menu
                  </a>
                </div>
              }
            >
              <ul class="cart-lines">
                <For each={cart.items}>
                  {(item) => (
                    <li class="cart-line">
                      <img src={item.image} alt="" class="cart-line-image" />
                      <div class="cart-line-main">
                        <div class="cart-line-heading">
                          <div>
                            <h3>{item.name}</h3>
                            <p>{formatMoney(item.price)} each</p>
                          </div>
                          <button
                            class="cart-remove"
                            type="button"
                            onClick={() => removeItem(item.id)}
                          >
                            Remove
                          </button>
                        </div>

                        <div class="cart-line-footer">
                          <div
                            class="quantity-control"
                            role="group"
                            aria-label={`Quantity for ${item.name}`}
                          >
                            <button
                              type="button"
                              onClick={() => setQuantity(item.id, item.quantity - 1)}
                              aria-label={`Decrease ${item.name}`}
                            >
                              <MinusIcon size={13} />
                            </button>
                            <span>{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => setQuantity(item.id, item.quantity + 1)}
                              aria-label={`Increase ${item.name}`}
                            >
                              <PlusIcon size={13} />
                            </button>
                          </div>
                          <strong>{formatMoney(item.price * item.quantity)}</strong>
                        </div>
                      </div>
                    </li>
                  )}
                </For>
              </ul>

              <div class="cart-summary">
                <div class="cart-total">
                  <span>Subtotal</span>
                  <strong>{formatMoney(cartSubtotal())}</strong>
                </div>
                <p class="cart-note">
                  Pickup is arranged after you send the order. No payment is taken here.
                </p>
                <a class="button button-primary button-wide" href="/order" onClick={closeCart}>
                  Continue to order
                  <ArrowIcon size={16} />
                </a>
              </div>
            </Show>
          </aside>
        </div>
      </Show>
    </Portal>
  );
}
