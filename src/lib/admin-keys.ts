import { CATEGORIES, PRODUCTS } from "./catalog";

/** Every image slot that can be replaced from the control centre. */
export const IMAGE_SLOTS = [
  ...CATEGORIES.map((c) => ({ key: `category:${c.slug}`, label: `${c.name} (category banner)`, art: c.art, group: c.name })),
  ...PRODUCTS.map((p) => ({ key: p.slug, label: p.name, art: p.art, group: CATEGORIES.find((c) => c.slug === p.category)!.name })),
];
export const IMAGE_KEYS = new Set(IMAGE_SLOTS.map((s) => s.key));
