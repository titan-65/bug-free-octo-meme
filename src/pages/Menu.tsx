import { createMemo, createSignal, Errored, For, Loading, Show } from "solid-js";
import type { Cake, Category } from "~/lib/types";
import { CATEGORIES, fetchCakes } from "~/lib/catalog";
import { CakeCard } from "~/components/CakeCard";
import { SparkIcon } from "~/components/icons";

type Filter = Category | "All";

function MenuSkeleton() {
  return (
    <div class="cake-grid" aria-label="Loading cakes">
      <For each={[1, 2, 3, 4, 5, 6]}>
        {() => (
          <div class="cake-card skeleton-card" aria-hidden="true">
            <div class="skeleton-image" />
            <div class="skeleton-body">
              <div class="skeleton-line skeleton-line-short" />
              <div class="skeleton-line" />
              <div class="skeleton-line skeleton-line-medium" />
            </div>
          </div>
        )}
      </For>
    </div>
  );
}

function MenuContent(props: { cakes: Cake[] }) {
  const [filter, setFilter] = createSignal<Filter>("All");

  const visible = createMemo(() =>
    filter() === "All" ? props.cakes : props.cakes.filter((cake) => cake.category === filter()),
  );

  const counter = createMemo(() => {
    if (filter() === "All") return props.cakes.length;
    return props.cakes.filter((cake) => cake.category === filter()).length;
  });

  return (
    <>
      <div class="menu-toolbar">
        <div class="filter-row" role="group" aria-label="Filter cakes">
          <For each={CATEGORIES}>
            {(category) => (
              <button
                type="button"
                class={filter() === category ? "filter-chip is-active" : "filter-chip"}
                aria-pressed={filter() === category ? "true" : "false"}
                onClick={() => {
                  setFilter(category);
                }}
              >
                {category}
              </button>
            )}
          </For>
        </div>
        <p class="menu-count">
          {counter()} {counter() === 1 ? "thing" : "things"} on the counter
        </p>
      </div>

      <Show
        when={visible().length > 0}
        fallback={
          <div class="empty-state">
            <SparkIcon size={26} />
            <h2>That shelf is empty.</h2>
            <p>Try another category, or ask about a custom cake.</p>
            <a class="button button-dark" href="/order">
              Start a custom order
            </a>
          </div>
        }
      >
        <div class="cake-grid">
          <For each={visible()}>{(cake) => <CakeCard cake={cake} />}</For>
        </div>
      </Show>
    </>
  );
}

export default function Menu() {
  const cakes = createMemo(() => fetchCakes());

  return (
    <>
      <section class="page-hero page-hero-menu">
        <div>
          <p class="eyebrow">The counter</p>
          <h1>Pick something worth cutting into.</h1>
          <p>
            A small menu, baked to order. Cakes serve 10–12; cupcakes come by the dozen; pastries
            are sold one at a time because that is how they disappear.
          </p>
        </div>
        <div class="page-hero-note">
          <span class="note-number">05</span>
          <p>Custom cakes need five days. Tell us the occasion and we will take it from there.</p>
        </div>
      </section>

      <section class="section section-menu">
        <Errored
          fallback={(error) => {
            const value = error();
            return (
              <div class="empty-state">
                <h2>The counter did not load.</h2>
                <p>{value instanceof Error ? value.message : String(value)}</p>
              </div>
            );
          }}
        >
          <Loading fallback={<MenuSkeleton />}>
            <MenuContent cakes={cakes()} />
          </Loading>
        </Errored>
      </section>

      <section class="menu-footnote">
        <div>
          <p class="eyebrow">Something else in mind?</p>
          <h2>We take custom orders.</h2>
          <p>
            Flavours, sizes, writing on top, dietary notes — start the conversation and we will tell
            you what is possible this week.
          </p>
        </div>
        <a class="button button-primary" href="/order">
          Start an order
        </a>
      </section>
    </>
  );
}
