export const plans = [
  {
    id: "starter",
    name: "Starter",
    who: "One shop with regulars",
    monthly: "₱399",
    annual: "₱3,990",
    note: "14-day free trial · Less than ₱10 a day",
    noteAnnual: "14-day free trial · 2 months free",
    features: [
      "Unlimited members*",
      "2 stamp cards at once",
      "Owner + 3 staff",
      "Card designed for your shop",
      "Shop page with your menu or services",
      "Phone alerts for your customers",
      "Make your own events and stamps",
      "Reminders and trends",
      "Priority support",
    ],
    cta: "Book a demo",
    featured: true,
  },
  {
    id: "growth",
    name: "Growth",
    who: "Up to 3 branches",
    monthly: "₱799",
    annual: "₱7,990",
    note: "14-day free trial · Per brand, not per branch",
    noteAnnual: "14-day free trial · 2 months free",
    features: [
      "Everything in Starter",
      "Card designed for your shop",
      "Shop page with your menu or services",
      "Phone alerts for your customers",
      "Make your own events and stamps",
      "5 stamp cards at once",
      "Owner + 10 staff",
      "Branch reports",
      "Campaigns",
      "Assisted setup & onboarding",
    ],
    cta: "Book a demo",
    featured: false,
  },
];

export const faqs = {
  custom: {
    q: "Do I have to pick one of the sample cards?",
    a: "No. The cards on this page are samples. We design yours around your business, brand and preferences, on both plans.",
  },
  stamps: {
    q: "Can I make my own events and stamps?",
    a: "Yes, on both plans. Name the event, choose an icon and a shape for the stamp, then set how many stamps are needed and the reward.",
  },
  app: {
    q: "Do customers need to download an app?",
    a: "No. The card opens in Chrome or Safari when they scan your counter QR. They can add it to their Home Screen for alerts, but they don't have to.",
  },
  alerts: {
    q: "Do customers get alerts on their phone?",
    a: "Yes, if they allow them. On Android, they press Allow on the card. On iPhone, they add the card to the Home Screen first. Every message also shows on the card itself.",
  },
  privacy: {
    q: "Will customers see other shops?",
    a: "No. Customers only see the shops they joined, and each shop's customer list is kept separate from every other shop.",
  },
  security: {
    q: "How do you stop fake stamps?",
    a: "The QR code changes every 45 seconds and works once, so screenshots don't work. A double tap counts once, and every cashier signs in with their own PIN.",
  },
  setup: {
    q: "Do you really set it up for me?",
    a: "Yes. We design your card, add your menu, prepare your counter QR and train your staff.",
  },
  trial: {
    q: "How does the free trial work?",
    a: "You can try either plan free for 14 days. There is no setup fee, and you don't need a credit card to start. Book a demo and our team sets up your shop with you.",
  },
  phone: {
    q: "What if a customer forgets their phone?",
    a: "Staff can look them up by mobile number, but only if they already joined your shop.",
  },
  cancel: {
    q: "What happens if I stop?",
    a: "Rewards your customers already earned are not deleted. They can still use them under the terms you set.",
  },
};
