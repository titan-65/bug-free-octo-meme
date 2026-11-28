import type { Cake, Category } from "./types";

export const CATEGORIES: Array<Category | "All"> = ["All", "Cakes", "Cupcakes", "Pastries"];

export const CAKES: Cake[] = [
  {
    id: "brown-butter-vanilla",
    name: "Brown Butter Vanilla",
    category: "Cakes",
    price: 48,
    description:
      "Three layers of vanilla bean sponge, browned butter buttercream, and a quiet pinch of sea salt.",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80",
    tags: ["vanilla", "brown butter", "celebration"],
    featured: true,
  },
  {
    id: "chocolate-grace",
    name: "Chocolate Grace",
    category: "Cakes",
    price: 54,
    description:
      "Dark cocoa, espresso, and ganache. The cake we make when the occasion deserves a second slice.",
    image:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80",
    tags: ["chocolate", "ganache", "espresso"],
    featured: true,
  },
  {
    id: "strawberry-communion",
    name: "Strawberry Communion",
    category: "Cakes",
    price: 46,
    description:
      "Vanilla sponge, macerated strawberries, and mascarpone cream. Light, bright, and made for sharing.",
    image:
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=900&q=80",
    tags: ["strawberry", "mascarpone", "summer"],
    featured: true,
  },
  {
    id: "lemon-hallelujah",
    name: "Lemon Hallelujah",
    category: "Cakes",
    price: 42,
    description:
      "Lemon curd between soft almond layers, finished with a glaze that stays just this side of sharp.",
    image:
      "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=900&q=80",
    tags: ["lemon", "almond", "citrus"],
  },
  {
    id: "red-velvet-psalm",
    name: "Red Velvet Psalm",
    category: "Cakes",
    price: 52,
    description:
      "Buttermilk crumb, cocoa, and cream cheese frosting. A classic that still knows how to behave.",
    image:
      "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=900&q=80",
    tags: ["red velvet", "cream cheese", "classic"],
  },
  {
    id: "coconut-cloud",
    name: "Coconut Cloud",
    category: "Cakes",
    price: 44,
    description:
      "Toasted coconut, coconut milk sponge, and a whipped frosting that tastes like the first day of vacation.",
    image:
      "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=900&q=80",
    tags: ["coconut", "toasted", "soft"],
  },
  {
    id: "vanilla-bean-dozen",
    name: "Vanilla Bean Dozen",
    category: "Cupcakes",
    price: 28,
    description:
      "Twelve vanilla bean cupcakes with a swirl of buttercream. Add sprinkles if the day calls for it.",
    image:
      "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=900&q=80",
    tags: ["vanilla", "dozen", "party"],
  },
  {
    id: "chocolate-sabbath",
    name: "Chocolate Sabbath",
    category: "Cupcakes",
    price: 30,
    description:
      "Deep chocolate cupcakes, whipped ganache, and a cocoa nib crunch. Rest is included.",
    image:
      "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=80",
    tags: ["chocolate", "ganache", "dozen"],
  },
  {
    id: "cinnamon-roll-call",
    name: "Cinnamon Roll Call",
    category: "Pastries",
    price: 6,
    description:
      "Overnight dough, brown sugar, and cinnamon. Baked in the morning and gone by the afternoon.",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80",
    tags: ["cinnamon", "morning", "single"],
    note: "Sold per roll",
  },
  {
    id: "key-lime-tart",
    name: "Key Lime Tart",
    category: "Pastries",
    price: 8,
    description:
      "A crisp shell, cold key lime custard, and a cap of barely sweet cream. Small, but it makes a point.",
    image:
      "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=900&q=80",
    tags: ["key lime", "tart", "citrus"],
    note: "Sold per tart",
  },
];

export async function fetchCakes(): Promise<Cake[]> {
  const { promise, resolve } = Promise.withResolvers<void>();
  setTimeout(resolve, 260);
  await promise;
  return CAKES;
}

export const FEATURED_CAKES = CAKES.filter((cake) => cake.featured);
