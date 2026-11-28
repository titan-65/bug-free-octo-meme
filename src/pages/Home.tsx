import { For } from "solid-js";
import { FEATURED_CAKES } from "~/lib/catalog";
import { CakeCard } from "~/components/CakeCard";
import { ArrowIcon, CheckIcon, SparkIcon, StarIcon } from "~/components/icons";

const MARQUEE = [
  "Celebration cakes",
  "Cupcakes by the dozen",
  "Sunday pastries",
  "Custom flavours",
];

export default function Home() {
  return (
    <>
      <section class="hero">
        <div class="hero-copy">
          <p class="eyebrow">Kingston, Jamaica · small batch since 2015</p>
          <h1>
            Baked with grace.
            <br />
            <em>Shared with joy.</em>
          </h1>
          <p class="hero-lede">
            Christ Cakes is a home bakery for the moments that gather people: birthdays, Sunday
            dinner, a quiet Tuesday that needed something better. Every cake is made to order, in
            small batches, with real butter and no shortcuts.
          </p>
          <div class="hero-actions">
            <a class="button button-primary" href="/menu">
              See the counter
              <ArrowIcon size={17} />
            </a>
            <a class="button button-ghost" href="/about">
              Our story
            </a>
          </div>
          <div class="hero-proof">
            <div class="stars" role="img" aria-label="Five-star reviews">
              <For each={[1, 2, 3, 4, 5]}>{() => <StarIcon size={14} />}</For>
            </div>
            <p>“The cake was the first thing gone.” — Renae, Kingston</p>
          </div>
        </div>

        <div class="hero-visual">
          <div class="hero-arch">
            <img
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1100&q=85"
              alt="Chocolate layer cake with swirls of frosting"
              loading="eager"
            />
          </div>
          <div class="hero-card">
            <span class="hero-card-icon">
              <SparkIcon size={18} />
            </span>
            <div>
              <p class="hero-card-label">This week’s counter</p>
              <p class="hero-card-title">Brown Butter Vanilla</p>
              <p class="hero-card-meta">Three layers · serves 10–12</p>
            </div>
          </div>
          <div class="hero-stamp" aria-hidden="true">
            <span>Made</span>
            <strong>to order</strong>
            <span>Kingston</span>
          </div>
        </div>
      </section>

      <section class="marquee" aria-label="What we bake">
        <div class="marquee-track" aria-hidden="true">
          <For each={MARQUEE}>
            {(item) => (
              <>
                <span>{item}</span>
                <span aria-hidden="true">·</span>
              </>
            )}
          </For>
          <For each={MARQUEE}>
            {(item) => (
              <>
                <span>{item}</span>
                <span aria-hidden="true">·</span>
              </>
            )}
          </For>
        </div>
      </section>

      <section class="section">
        <div class="section-heading">
          <div>
            <p class="eyebrow">On the counter</p>
            <h2>A short menu, made properly.</h2>
          </div>
          <a class="text-link" href="/menu">
            Browse everything
            <ArrowIcon size={15} />
          </a>
        </div>

        <div class="cake-grid cake-grid-featured">
          <For each={FEATURED_CAKES}>{(cake) => <CakeCard cake={cake} />}</For>
        </div>
      </section>

      <section class="story-strip">
        <div class="story-image">
          <img
            src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=1000&q=85"
            alt="Fresh cakes cooling on a bakery rack"
            loading="lazy"
          />
        </div>
        <div class="story-copy">
          <p class="eyebrow">Our story</p>
          <h2>It started with one cake and a full table.</h2>
          <p>
            In 2015, Naomi baked a cake for a family dinner. It was not a business plan. It was
            a way to say thank you. The table went quiet, then it went back for seconds.
          </p>
          <p>
            Christ Cakes grew from that table: a home bakery for people who want something honest,
            beautiful, and made by a person who remembers your name.
          </p>
          <a class="text-link" href="/about">
            Meet the baker
            <ArrowIcon size={15} />
          </a>
        </div>
      </section>

      <section class="section section-process">
        <div class="section-heading section-heading-center">
          <div>
            <p class="eyebrow">How it works</p>
            <h2>Pick a cake. We do the rest.</h2>
          </div>
        </div>
        <div class="process-grid">
          <article class="process-card">
            <span class="process-number">01</span>
            <h3>Choose from the counter</h3>
            <p>Classic cakes and small-batch pastries, or start a custom cake conversation.</p>
          </article>
          <article class="process-card">
            <span class="process-number">02</span>
            <h3>Tell us the occasion</h3>
            <p>Pickup date, serving size, and any words you want written on top.</p>
          </article>
          <article class="process-card">
            <span class="process-number">03</span>
            <h3>Pick it up, still boxed</h3>
            <p>We confirm the details by phone or email, then have it ready for your table.</p>
          </article>
        </div>
      </section>

      <section class="quote-section">
        <blockquote>
          <StarIcon size={22} />
          <p>
            “I asked for a cake that felt like Sunday dinner. She sent back something my grandmother
            would have claimed she baked.”
          </p>
          <footer>
            <strong>Renae P.</strong>
            <span>Anniversary cake · Kingston</span>
          </footer>
        </blockquote>
        <div class="quote-details">
          <p class="eyebrow">Why people come back</p>
          <ul>
            <li>
              <CheckIcon size={16} /> Real butter, real vanilla, real eggs
            </li>
            <li>
              <CheckIcon size={16} /> Made to order, never frozen
            </li>
            <li>
              <CheckIcon size={16} /> Pickup or local delivery arranged
            </li>
          </ul>
        </div>
      </section>

      <section class="cta-band">
        <div>
          <p class="eyebrow">Have an occasion?</p>
          <h2>Let’s put something on the table.</h2>
        </div>
        <a class="button button-light" href="/order">
          Start an order
          <ArrowIcon size={17} />
        </a>
      </section>
    </>
  );
}
