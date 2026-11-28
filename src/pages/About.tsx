import { For } from "solid-js";
import { CheckIcon, SparkIcon, StarIcon } from "~/components/icons";

const VALUES = [
  {
    title: "Small batch, on purpose",
    body: "We bake what the week can hold. That means fewer cakes, more attention, and a menu that changes with the season.",
  },
  {
    title: "Real ingredients",
    body: "Butter, eggs, vanilla, chocolate, citrus. If a shortcut would cost the flavour, we do not take it.",
  },
  {
    title: "Made for your table",
    body: "Every order is a conversation. Tell us who is coming, what they love, and what the occasion needs.",
  },
];

const TIMELINE = [
  {
    year: "2015",
    title: "The first cake",
    body: "A family dinner, a chocolate cake, and a table that went quiet.",
  },
  {
    year: "2018",
    title: "The home bakery",
    body: "Friends started ordering for birthdays. The kitchen got a second mixer.",
  },
  {
    year: "2021",
    title: "The website",
    body: "A small HTML page, built to stop answering the same questions in DMs.",
  },
  {
    year: "2026",
    title: "The rebuild",
    body: "The same bakery, rebuilt in SolidJS as a teaching project.",
  },
];

export default function About() {
  return (
    <>
      <section class="page-hero page-hero-about">
        <div>
          <p class="eyebrow">Our story</p>
          <h1>Made by a person, for your people.</h1>
          <p>
            Christ Cakes is a home bakery in Kingston, Jamaica. We make celebration cakes, cupcakes,
            and pastries in small batches — the kind of food that makes a table linger a little
            longer.
          </p>
        </div>
        <div class="about-portrait">
          <img
            src="https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=85"
            alt="A bright home kitchen with citrus and baking tools on the counter"
            loading="lazy"
          />
          <div class="about-portrait-caption">
            <StarIcon size={14} />
            <span>“The cake was the first thing gone.”</span>
          </div>
        </div>
      </section>

      <section class="section about-intro">
        <div class="about-intro-copy">
          <p class="eyebrow">The baker</p>
          <h2>Naomi Clarke</h2>
          <p>
            Naomi started baking the way a lot of good things start: someone needed a cake, and
            she said yes. The first order was a birthday. The second was a christening. The third
            was a neighbour who had heard about the first two.
          </p>
          <p>
            Ten years later, the philosophy has not changed. Bake it properly. Write the name
            carefully. Wrap it so it arrives looking like it was made for you — because it was.
          </p>
          <div class="about-signature">Naomi</div>
        </div>
        <div class="about-intro-image">
          <img
            src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=900&q=85"
            alt="A tray of freshly baked pastries"
            loading="lazy"
          />
        </div>
      </section>

      <section class="section section-values">
        <div class="section-heading">
          <div>
            <p class="eyebrow">What we believe</p>
            <h2>Three things we will not rush.</h2>
          </div>
        </div>
        <div class="values-grid">
          <For each={VALUES}>
            {(value, index) => (
              <article class="value-card">
                <span class="value-number">0{index() + 1}</span>
                <h3>{value.title}</h3>
                <p>{value.body}</p>
              </article>
            )}
          </For>
        </div>
      </section>

      <section class="section section-timeline">
        <div class="section-heading">
          <div>
            <p class="eyebrow">A short history</p>
            <h2>From one cake to a counter.</h2>
          </div>
        </div>
        <ol class="timeline">
          <For each={TIMELINE}>
            {(item) => (
              <li>
                <span class="timeline-year">{item.year}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </li>
            )}
          </For>
        </ol>
      </section>

      <section class="about-note">
        <div class="about-note-icon">
          <SparkIcon size={26} />
        </div>
        <div>
          <p class="eyebrow">A note on the rebuild</p>
          <h2>This site is also a lesson.</h2>
          <p>
            The original Christ Cakes page was a 2021 HTML experiment. This version is a SolidJS
            rebuild used in the Vantol Bennett learn series: signals, stores, routing, async data,
            and a real order flow, one step at a time.
          </p>
          <ul class="about-note-list">
            <li>
              <CheckIcon size={15} /> Solid 2 signals and stores
            </li>
            <li>
              <CheckIcon size={15} /> File-style page structure
            </li>
            <li>
              <CheckIcon size={15} /> Accessible cart and checkout
            </li>
          </ul>
          <a class="text-link" href="https://vantolbennett.com/learn/solidjs-christ-cakes">
            Read the build series
          </a>
        </div>
      </section>
    </>
  );
}
