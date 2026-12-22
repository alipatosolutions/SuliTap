/* Stamp shapes are drawn with the same number of points, so any shape can morph into another. */
const N = 144;
const polar = (r: (a: number) => number) =>
  Array.from({ length: N }, (_, i) => {
    const a = (i / N) * Math.PI * 2, d = r(a);
    return `${(50 + d * Math.cos(a)).toFixed(2)},${(50 + d * Math.sin(a)).toFixed(2)}`;
  }).join(" ");
const box = (a: number, w: number, h: number, p: number) => 1 / (Math.abs(Math.cos(a) / w) ** p + Math.abs(Math.sin(a) / h) ** p) ** (1 / p);
const ticket = (a: number) => {
  const r = box(a, 48, 36, 12), notch = 9, side = Math.abs(Math.cos(a)) * 48, gap = side * side - (48 * 48 - notch * notch);
  return gap > 0 ? Math.min(r, side - Math.sqrt(gap)) : r;
};
const hexagon = (a: number) => { const t = Math.PI / 3; return 46 * Math.cos(t / 2) / Math.cos((((a + t / 2) % t) + t) % t - t / 2); };

export const shapes = [
  { id: "circle", label: "Circle", points: polar(() => 46) },
  { id: "square", label: "Square", points: polar((a) => box(a, 44, 44, 6)) },
  { id: "seal", label: "Seal", points: polar((a) => 45 + 3 * Math.cos(a * 18)) },
  { id: "flower", label: "Flower", points: polar((a) => 32 + 16 * Math.abs(Math.cos(a * 3))) },
  { id: "hexagon", label: "Hexagon", points: polar(hexagon) },
  { id: "ticket", label: "Ticket", points: polar(ticket) },
];

export const icons = [
  ["Coffee", "Coffee"], ["CupSoda", "Cold drink"], ["Croissant", "Bread"], ["Pizza", "Food"], ["Scissors", "Scissors"], ["Flower2", "Flower"],
  ["PawPrint", "Paw"], ["Dumbbell", "Gym"], ["Shirt", "Laundry"], ["Car", "Car"], ["Heart", "Heart"], ["Star", "Star"],
] as const;

/* Card, text, stamp, and icon colors. */
export const inks = [
  { id: "green", label: "Green", bg: "#043F2E", ink: "#F0FDF4", mark: "#D9F99D", on: "#065F46" },
  { id: "coffee", label: "Coffee", bg: "#3A2114", ink: "#F8E7CF", mark: "#F0C98B", on: "#3A2114" },
  { id: "berry", label: "Berry", bg: "#7A1238", ink: "#FFE6EC", mark: "#FFC2CF", on: "#7A1238" },
  { id: "navy", label: "Navy", bg: "#12305C", ink: "#E6F0FF", mark: "#FFD35C", on: "#12305C" },
  { id: "cream", label: "Cream", bg: "#F6E9CF", ink: "#3A2114", mark: "#B8412B", on: "#FFF6E3" },
];

export const presets = [
  { label: "Grand opening", name: "Grand Opening", reward: "Free upsize", goal: 5, icon: "Star", shape: "seal", ink: "green" },
  { label: "Birthday month", name: "Birthday Month", reward: "Free dessert", goal: 6, icon: "Heart", shape: "flower", ink: "berry" },
  { label: "Payday weekend", name: "Payday Weekend", reward: "Free iced drink", goal: 8, icon: "CupSoda", shape: "ticket", ink: "navy" },
];
export const goals = [5, 6, 8, 10];
