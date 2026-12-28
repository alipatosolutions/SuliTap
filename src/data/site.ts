/** Pages of the site, used by the menu and the footer. */
export const shopPages = [
  { slug: "cafes", id: "kapihan", label: "Cafés" },
  { slug: "flower-shops", id: "rosal", label: "Flower shops" },
  { slug: "barbershops", id: "gupit", label: "Barbershops" },
  { slug: "bakeries", id: "panaderia", label: "Bakeries" },
  { slug: "laundry", id: "linis", label: "Laundry shops" },
  { slug: "nail-studios", id: "ganda", label: "Nail studios" },
] as const;

/**
 * Stories and legal pages. All of them show in `npm run dev`. The public build only includes the ones marked ready.
 * - stories: the shops, people and quotes in data/stories.ts are samples. Replace them with real shops that agreed in writing before setting ready.
 * - terms, privacy, shop-data: set ready when the business details are in and the wording is agreed.
 */
const waiting = [
  { slug: "stories", label: "Customer stories", ready: false },
  { slug: "terms", label: "Terms", ready: false },
  { slug: "privacy", label: "Privacy", ready: false },
  { slug: "shop-data", label: "Shop data agreement", ready: false },
];
export const readyPages = waiting.filter((p) => p.ready);
export const draftPages = waiting.filter((p) => import.meta.env.DEV || p.ready);
export const storiesOn = draftPages.some((p) => p.slug === "stories");
