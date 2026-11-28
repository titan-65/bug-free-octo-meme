import { createMemo, createSignal, For, onSettled, Show } from "solid-js";
import { cart, cartSubtotal, clearCart, formatMoney, placeOrder } from "~/lib/cart";
import type { OrderDraft, PlacedOrder } from "~/lib/types";
import { ArrowIcon, CheckIcon, ClockIcon, PinIcon } from "~/components/icons";

type SubmitState = "idle" | "submitting" | "error";

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

function nextWeek(): string {
  const date = new Date();
  date.setDate(date.getDate() + 14);
  return date.toISOString().slice(0, 10);
}

function prettyDate(value: string): string {
  if (!value) return "To be confirmed";
  return new Date(`${value}T12:00:00`).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export default function Checkout() {
  const [name, setName] = createSignal("");
  const [email, setEmail] = createSignal("");
  const [phone, setPhone] = createSignal("");
  const [pickupDate, setPickupDate] = createSignal("");
  const [notes, setNotes] = createSignal("");
  const [submitted, setSubmitted] = createSignal(false);
  const [status, setStatus] = createSignal<SubmitState>("idle");
  const [placed, setPlaced] = createSignal<PlacedOrder | null>(null);

  const errors = createMemo(() => ({
    name: name().trim().length >= 2 ? "" : "Tell us who the order is for.",
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email())
      ? ""
      : "A valid email keeps the confirmation together.",
    phone: phone().trim().length >= 7 ? "" : "A phone number helps us confirm pickup.",
    pickupDate: pickupDate() ? "" : "Choose a pickup date.",
  }));

  const isValid = createMemo(() => Object.values(errors()).every((message) => message === ""));

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    setSubmitted(true);
    if (!isValid() || cart.items.length === 0) return;

    setStatus("submitting");

    const customer: OrderDraft = {
      name: name().trim(),
      email: email().trim(),
      phone: phone().trim(),
      pickupDate: pickupDate(),
      notes: notes().trim(),
    };

    try {
      const order = await placeOrder(
        cart.items.map((item) => ({ ...item })),
        cartSubtotal(),
        customer,
      );
      clearCart();
      setPlaced(order);
      setStatus("idle");
      onSettled(() => window.scrollTo({ top: 0, behavior: "auto" }));
    } catch {
      setStatus("error");
    }
  }

  return (
    <section class="section checkout-page">
      <Show
        when={!placed()}
        fallback={
          <div class="confirmation">
            <div class="confirmation-mark">
              <CheckIcon size={28} />
            </div>
            <p class="eyebrow">Order received</p>
            <h1>Thank you, {placed()?.customer.name.split(" ")[0]}.</h1>
            <p class="confirmation-lede">
              Your order is in. We will confirm the details by email at{" "}
              <strong>{placed()?.customer.email}</strong> within one working day.
            </p>

            <div class="confirmation-card">
              <div class="confirmation-row">
                <span>Order</span>
                <strong>{placed()?.id}</strong>
              </div>
              <div class="confirmation-row">
                <span>Pickup</span>
                <strong>{prettyDate(placed()?.pickupDate ?? "")}</strong>
              </div>
              <div class="confirmation-row">
                <span>Total</span>
                <strong>{formatMoney(placed()?.total ?? 0)}</strong>
              </div>
            </div>

            <ul class="confirmation-lines">
              <For each={placed()?.items ?? []}>
                {(item) => (
                  <li>
                    <span>
                      {item.quantity} × {item.name}
                    </span>
                    <strong>{formatMoney(item.price * item.quantity)}</strong>
                  </li>
                )}
              </For>
            </ul>

            <div class="confirmation-actions">
              <a class="button button-primary" href="/menu">
                Back to the counter
                <ArrowIcon size={16} />
              </a>
              <a class="text-link" href="/">
                Return home
              </a>
            </div>
          </div>
        }
      >
        <Show
          when={cart.items.length > 0}
          fallback={
            <div class="empty-state empty-state-large">
              <h1>Your cake box is empty.</h1>
              <p>Start with the counter, then come back here to arrange pickup.</p>
              <a class="button button-primary" href="/menu">
                Browse the menu
                <ArrowIcon size={16} />
              </a>
            </div>
          }
        >
          <div class="checkout-header">
            <p class="eyebrow">Almost there</p>
            <h1>Tell us where this is going.</h1>
            <p>
              No payment is taken here. Send the order and we will confirm pickup, timing, and any
              custom details by email.
            </p>
          </div>

          <div class="checkout-grid">
            <form class="order-form" onSubmit={handleSubmit} novalidate>
              <div class="form-section">
                <h2>Your details</h2>
                <div class="field-grid">
                  <label class="field">
                    <span>Name</span>
                    <input
                      type="text"
                      name="name"
                      value={name()}
                      onInput={(event) => setName(event.currentTarget.value)}
                      placeholder="Your full name"
                      autocomplete="name"
                      aria-invalid={submitted() && errors().name ? "true" : "false"}
                    />
                    <Show when={submitted() && errors().name}>
                      <em class="field-error">{errors().name}</em>
                    </Show>
                  </label>

                  <label class="field">
                    <span>Email</span>
                    <input
                      type="email"
                      name="email"
                      value={email()}
                      onInput={(event) => setEmail(event.currentTarget.value)}
                      placeholder="you@example.com"
                      autocomplete="email"
                      aria-invalid={submitted() && errors().email ? "true" : "false"}
                    />
                    <Show when={submitted() && errors().email}>
                      <em class="field-error">{errors().email}</em>
                    </Show>
                  </label>

                  <label class="field">
                    <span>Phone</span>
                    <input
                      type="tel"
                      name="phone"
                      value={phone()}
                      onInput={(event) => setPhone(event.currentTarget.value)}
                      placeholder="(876) 000-0000"
                      autocomplete="tel"
                      aria-invalid={submitted() && errors().phone ? "true" : "false"}
                    />
                    <Show when={submitted() && errors().phone}>
                      <em class="field-error">{errors().phone}</em>
                    </Show>
                  </label>

                  <label class="field">
                    <span>Pickup date</span>
                    <input
                      type="date"
                      name="pickupDate"
                      value={pickupDate()}
                      min={today()}
                      max={nextWeek()}
                      onInput={(event) => setPickupDate(event.currentTarget.value)}
                      aria-invalid={submitted() && errors().pickupDate ? "true" : "false"}
                    />
                    <Show when={submitted() && errors().pickupDate}>
                      <em class="field-error">{errors().pickupDate}</em>
                    </Show>
                  </label>
                </div>
              </div>

              <div class="form-section">
                <h2>Anything we should know?</h2>
                <label class="field">
                  <span>
                    Notes <small>optional</small>
                  </span>
                  <textarea
                    rows="4"
                    name="notes"
                    value={notes()}
                    onInput={(event) => setNotes(event.currentTarget.value)}
                    placeholder="Writing on the cake, allergies, a colour palette, the occasion..."
                  />
                </label>
              </div>

              <Show when={status() === "error"}>
                <p class="form-error" role="alert">
                  Something went wrong sending the order. Please try again or call the bakery.
                </p>
              </Show>

              <button
                class="button button-primary button-wide"
                type="submit"
                disabled={status() === "submitting"}
              >
                {status() === "submitting" ? "Sending the order…" : "Send the order"}
                <ArrowIcon size={16} />
              </button>
              <p class="form-legal">
                This is a demo order flow. No payment is collected and no real order is placed.
              </p>
            </form>

            <aside class="order-summary">
              <h2>Your box</h2>
              <ul class="summary-lines">
                <For each={cart.items}>
                  {(item) => (
                    <li>
                      <img src={item.image} alt="" />
                      <div>
                        <span>{item.name}</span>
                        <small>
                          {item.quantity} × {formatMoney(item.price)}
                        </small>
                      </div>
                      <strong>{formatMoney(item.price * item.quantity)}</strong>
                    </li>
                  )}
                </For>
              </ul>
              <div class="summary-total">
                <span>Subtotal</span>
                <strong>{formatMoney(cartSubtotal())}</strong>
              </div>
              <div class="summary-note">
                <p>
                  <ClockIcon size={15} /> Pickup is confirmed by email.
                </p>
                <p>
                  <PinIcon size={15} /> Kingston, Jamaica.
                </p>
              </div>
            </aside>
          </div>
        </Show>
      </Show>
    </section>
  );
}
