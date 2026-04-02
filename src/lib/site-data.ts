export type Category = {
  slug: string;
  name: string;
  description: string;
  focus: string;
};

export type Item = {
  slug: string;
  name: string;
  categorySlug: string;
  category: string;
  brand: string;
  priceBand: string;
  verdict: string;
  summary: string;
  whyItMadeTheList: string[];
};

export type JournalEntry = {
  slug: string;
  title: string;
  category: string;
  readingTime: string;
  excerpt: string;
};

export type Collection = {
  slug: string;
  kicker: string;
  title: string;
  summary: string;
};

export const siteStats = [
  { label: "Founding categories", value: "6" },
  { label: "Seed objects", value: "18" },
  { label: "Weekly dispatches", value: "1" },
];

export const categories: Category[] = [
  {
    slug: "watches",
    name: "Watches",
    description:
      "Mechanical classics, practical travel pieces, and understated designs that wear better over time.",
    focus: "Function-first watches with enduring proportions and honest finishing.",
  },
  {
    slug: "coffee",
    name: "Coffee",
    description:
      "Brewers, grinders, and beans selected for quiet rituals, consistency, and tactile use.",
    focus: "Daily tools that reward repetition instead of novelty.",
  },
  {
    slug: "fragrance",
    name: "Fragrance",
    description:
      "Colognes and home scents with texture, restraint, and room to develop through the day.",
    focus: "Scents that sit close and leave a cleaner impression.",
  },
  {
    slug: "photography",
    name: "Photography",
    description:
      "Cameras, lenses, straps, and bags chosen for travel, field use, and slower picture-making.",
    focus: "Portable systems with character and dependable ergonomics.",
  },
  {
    slug: "ski",
    name: "Ski",
    description:
      "Outerwear, layers, and hardware for long mountain days and weather that changes by the hour.",
    focus: "Gear that balances warmth, weight, and repairable durability.",
  },
  {
    slug: "clothing",
    name: "Clothing",
    description:
      "Well-cut basics, outerwear, and seasonal layers that anchor a small but capable wardrobe.",
    focus: "Pieces that improve outfits through shape, fabric, and repeat wear.",
  },
];

export const featuredItems: Item[] = [
  {
    slug: "seiko-alpinist",
    name: "Seiko Alpinist",
    categorySlug: "watches",
    category: "Watches",
    brand: "Seiko",
    priceBand: "$$",
    verdict: "An everyday field watch with enough character to survive long ownership.",
    summary:
      "Compact, sturdy, and quietly distinctive. The Alpinist works because it never feels fragile or over-composed.",
    whyItMadeTheList: [
      "Balanced proportions for daily wear and travel.",
      "A dial with just enough texture and warmth.",
      "Useful on a strap, bracelet, or soft leather.",
    ],
  },
  {
    slug: "comandante-c40",
    name: "Comandante C40",
    categorySlug: "coffee",
    category: "Coffee",
    brand: "Comandante",
    priceBand: "$$$",
    verdict: "A hand grinder that turns a daily task into a ritual instead of a compromise.",
    summary:
      "Precise enough for pour-over, resilient enough for years of countertop use, and satisfying in the hand.",
    whyItMadeTheList: [
      "Consistent grind quality without electric clutter.",
      "Travel-friendly and easy to maintain.",
      "Feels substantial in use, not merely portable.",
    ],
  },
  {
    slug: "le-labo-santal-33",
    name: "Le Labo Santal 33",
    categorySlug: "fragrance",
    category: "Fragrance",
    brand: "Le Labo",
    priceBand: "$$$",
    verdict: "Still one of the clearest examples of a signature scent with structure.",
    summary:
      "Dry woods, leather, and warmth in a composition that remains easy to live with when applied lightly.",
    whyItMadeTheList: [
      "Recognizable without becoming loud.",
      "Works best in cool weather and layered clothing.",
      "Maintains identity across several hours of wear.",
    ],
  },
  {
    slug: "fujifilm-x100vi",
    name: "Fujifilm X100VI",
    categorySlug: "photography",
    category: "Photography",
    brand: "Fujifilm",
    priceBand: "$$$$",
    verdict: "A carry-everywhere camera that keeps photography integrated with normal life.",
    summary:
      "A fixed lens, strong handling, and enough output quality to justify bringing it more often than a larger system.",
    whyItMadeTheList: [
      "Encourages consistency rather than gear sprawl.",
      "Portable enough for everyday carry.",
      "Rewarding color and tactile controls.",
    ],
  },
  {
    slug: "patagonia-powder-town",
    name: "Patagonia Powder Town Jacket",
    categorySlug: "ski",
    category: "Ski",
    brand: "Patagonia",
    priceBand: "$$$",
    verdict: "A pragmatic shell for skiers who care more about days outside than technical posturing.",
    summary:
      "Weather-ready, repair-friendly, and simple enough to layer across a long season without fuss.",
    whyItMadeTheList: [
      "Clean feature set with strong weather protection.",
      "Reliable layering profile.",
      "A brand with credible repair and longevity values.",
    ],
  },
  {
    slug: "orslow-fatigue-pants",
    name: "OrSlow Fatigue Pants",
    categorySlug: "clothing",
    category: "Clothing",
    brand: "OrSlow",
    priceBand: "$$$",
    verdict: "An anchor garment that makes the rest of the wardrobe calmer and easier.",
    summary:
      "Roomy through the leg, soft with wear, and versatile enough to sit between workwear and tailoring.",
    whyItMadeTheList: [
      "A forgiving silhouette that still feels intentional.",
      "Excellent fabric hand and gradual patina.",
      "Useful across most of the year with minor styling shifts.",
    ],
  },
];

export const collections: Collection[] = [
  {
    slug: "weekend-ski-kit",
    kicker: "Cold weather",
    title: "A restrained ski weekend kit",
    summary:
      "Shell, mid-layer, glove system, compact camera, and one fragrance chosen around packability and repeat use.",
  },
  {
    slug: "city-coffee-setup",
    kicker: "Home ritual",
    title: "A city apartment coffee setup",
    summary:
      "A grinder, dripper, kettle, and mug pairing designed for small kitchens and quiet mornings.",
  },
];

export const journalEntries: JournalEntry[] = [
  {
    slug: "the-case-for-fewer-watches",
    title: "The case for fewer watches",
    category: "Watches",
    readingTime: "6 min read",
    excerpt:
      "Why a smaller rotation tends to sharpen taste, increase wear, and make each purchase easier to justify.",
  },
  {
    slug: "how-to-build-a-better-coffee-corner",
    title: "How to build a better coffee corner",
    category: "Coffee",
    readingTime: "4 min read",
    excerpt:
      "The visual and practical decisions that keep a daily brewing station calm, compact, and satisfying.",
  },
  {
    slug: "traveling-with-one-camera",
    title: "Traveling with one camera",
    category: "Photography",
    readingTime: "7 min read",
    excerpt:
      "One body, one lens, one strap: enough structure to shoot more and think less about the bag.",
  },
];

export function getCollections() {
  return collections;
}

export function getJournalEntries() {
  return journalEntries;
}

export function getCategoryBySlug(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function getItemsByCategory(slug: string) {
  return featuredItems.filter((item) => item.categorySlug === slug);
}

export function getItemBySlug(slug: string) {
  return featuredItems.find((item) => item.slug === slug);
}
