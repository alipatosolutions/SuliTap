/** Six sample shops. Colours come from the Figma customer screens. */
export const cards = [
  { id: "kapihan", name: "Kapihan Nene", type: "Café", material: "Capiz shell", goal: 10, have: 7, unit: "visit", reward: "Free brewed coffee",
    bg: "#2B180F", ink: "#F8E7CF", back: ["#5A3B28", "#1F0F08"], edge: "#3A2114" },
  { id: "rosal", name: "Rosal Flower Shop", type: "Flower shop", material: "Fresh blooms", goal: 8, have: 5, unit: "bouquet", reward: "Free small bouquet",
    bg: "#D3C2E0", ink: "#45123A", back: ["#6E2A63", "#38102F"], edge: "#A58ABD" },
  { id: "gupit", name: "Gupit Kanto", type: "Barbershop", material: "Leather and stripe", goal: 6, have: 2, unit: "haircut", reward: "Free haircut",
    bg: "#151517", ink: "#F5F5F5", back: ["#3A3B40", "#0D0D0F"], edge: "#0B0B0C" },
  { id: "panaderia", name: "Panaderia Luz", type: "Bakery", material: "Gold foil", goal: 10, have: 4, unit: "visit", reward: "Free dozen pandesal",
    bg: "#0F2A1D", ink: "#F4DFA1", back: ["#2F5D45", "#0B2417"], edge: "#0B2013" },
  { id: "linis", name: "Linis Laundry", type: "Laundry", material: "Soap bubbles", goal: 8, have: 3, unit: "load", reward: "Free 7 kg wash",
    bg: "#D6EBFA", ink: "#0B3A63", back: ["#2A6590", "#0A3A63"], edge: "#A9D3EE" },
  { id: "ganda", name: "Ganda Nail Studio", type: "Nail studio", material: "Rose gold", goal: 5, have: 1, unit: "visit", reward: "Free gel polish",
    bg: "#F2DDD1", ink: "#4A1A10", back: ["#84493B", "#4A1A10"], edge: "#B9775F" },
] as const;

export type Card = (typeof cards)[number];

/** Stamp events for one shop, as designed in Figma. Months are 1 to 12. */
export const seasons = [
  { id: "regular", name: "Ten visits", when: "All year", months: [], stamps: 10, reward: "Free brewed coffee", rule: "One stamp each visit", art: "blank-kapihan", ink: "#FFF6E6", shade: "43 24 15" },
  { id: "summer", name: "Summer iced coffee", when: "March to May", months: [3, 4, 5], stamps: 8, reward: "Free large iced coffee", rule: "One stamp per iced drink", art: "event-summer", ink: "#FFFFFF", shade: "3 62 74" },
  { id: "halloween", name: "Halloween Nights", when: "October 1 to 31", months: [10], stamps: 5, reward: "Free ube latte", rule: "Any drink after 5 PM", art: "event-halloween", ink: "#FFE3B0", shade: "12 6 22" },
  { id: "christmas", name: "Christmas Mornings", when: "December 1 to 31", months: [12], stamps: 5, reward: "Free bibingka", rule: "Any morning visit", art: "event-parol", ink: "#FFE9C7", shade: "44 3 5" },
] as const;
