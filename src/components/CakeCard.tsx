import { Show } from "solid-js";
import type { Cake } from "~/lib/types";
import { addToCart, formatMoney } from "~/lib/cart";
import { PlusIcon } from "./icons";

interface CakeCardProps {
  cake: Cake;
}

export function CakeCard(props: CakeCardProps) {
  return (
    <article class="cake-card" id={props.cake.id}>
      <div class="cake-card-image">
        <img src={props.cake.image} alt={props.cake.name} loading="lazy" />
        <Show when={props.cake.featured}>
          <span class="cake-badge">Counter favourite</span>
        </Show>
      </div>

      <div class="cake-card-body">
        <div class="cake-card-heading">
          <div>
            <p class="cake-category">{props.cake.category}</p>
            <h3>{props.cake.name}</h3>
          </div>
          <p class="cake-price">
            {formatMoney(props.cake.price)}
            <Show when={props.cake.note}>
              <span class="cake-unit">{props.cake.note}</span>
            </Show>
          </p>
        </div>

        <p class="cake-description">{props.cake.description}</p>

        <div class="cake-card-footer">
          <div class="cake-tags">
            <Show when={props.cake.tags[0]}>
              <span>{props.cake.tags[0]}</span>
            </Show>
            <Show when={props.cake.tags[1]}>
              <span>{props.cake.tags[1]}</span>
            </Show>
          </div>
          <button
            class="add-button"
            type="button"
            onClick={() => addToCart(props.cake)}
            aria-label={`Add ${props.cake.name} to cart`}
          >
            <PlusIcon size={15} />
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
}
