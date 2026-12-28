/** Businesses people come back to, grouped by how often. Stamp counts and rewards are suggestions the owner can change. */
export interface Business { name: string; icon: string; goal: number; reward: string; rule: string; page?: string }
export const rhythms: { when: string; tip: string; ink: string; list: Business[] }[] = [
  { when: "Every day or two", tip: "Up to ten stamps works well, because they fill up fast.", ink: "coffee", list: [
    { name: "Coffee shop", icon: "Coffee", goal: 10, reward: "Free brewed coffee", rule: "One stamp each visit", page: "cafes" },
    { name: "Milk tea shop", icon: "CupSoda", goal: 8, reward: "Free milk tea", rule: "One stamp per drink" },
    { name: "Bakery", icon: "Croissant", goal: 10, reward: "Free dozen pandesal", rule: "One stamp each day they buy", page: "bakeries" },
    { name: "Carinderia", icon: "Utensils", goal: 8, reward: "Free ulam", rule: "One stamp per meal" },
    { name: "Water refilling", icon: "Droplets", goal: 10, reward: "Free refill", rule: "One stamp per container" },
  ] },
  { when: "Every week", tip: "Eight to ten stamps is about two months of weekly visits.", ink: "navy", list: [
    { name: "Laundry shop", icon: "Shirt", goal: 8, reward: "Free 7 kg wash", rule: "One stamp per load", page: "laundry" },
    { name: "Car wash", icon: "Car", goal: 8, reward: "Free wash", rule: "One stamp per wash" },
    { name: "Gym or studio", icon: "Dumbbell", goal: 10, reward: "Free day pass", rule: "One stamp per session" },
    { name: "Flower shop", icon: "Flower", goal: 8, reward: "Free small bouquet", rule: "One stamp per bouquet", page: "flower-shops" },
    { name: "Mini mart", icon: "ShoppingBasket", goal: 10, reward: "₱50 off", rule: "One stamp over your minimum" },
  ] },
  { when: "Every month", tip: "Keep it to five or six, so the reward still feels close.", ink: "berry", list: [
    { name: "Barbershop", icon: "Scissors", goal: 6, reward: "Free haircut", rule: "One stamp per haircut", page: "barbershops" },
    { name: "Hair salon", icon: "Sparkles", goal: 5, reward: "Free treatment", rule: "One stamp per service" },
    { name: "Nail studio", icon: "Flower2", goal: 5, reward: "Free gel polish", rule: "One stamp each visit", page: "nail-studios" },
    { name: "Spa", icon: "Leaf", goal: 5, reward: "Free foot massage", rule: "One stamp per session" },
    { name: "Pet grooming", icon: "PawPrint", goal: 6, reward: "Free nail trim", rule: "One stamp per groom" },
  ] },
  { when: "Now and then", tip: "Five stamps is plenty. A reminder matters more here.", ink: "green", list: [
    { name: "Restaurant", icon: "UtensilsCrossed", goal: 5, reward: "Free dessert to share", rule: "One stamp per table" },
    { name: "Boutique", icon: "ShoppingBag", goal: 5, reward: "₱200 off", rule: "One stamp per purchase" },
    { name: "Sports court", icon: "Trophy", goal: 5, reward: "One free hour", rule: "One stamp per booking" },
    { name: "Auto service", icon: "Wrench", goal: 5, reward: "Free check-up", rule: "One stamp per service" },
    { name: "Cake shop", icon: "Cake", goal: 5, reward: "Free cupcakes", rule: "One stamp per cake" },
  ] },
];
