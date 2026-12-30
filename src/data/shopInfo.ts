const peso = (n: number) => `₱${n.toLocaleString("en-US")}`;
// A year costs ten months, so two are free. Change only the monthly price.
const prices = (month: number) => ({ monthly: peso(month), annual: peso(month * 10), fullYear: peso(month * 12), saved: peso(month * 2) });

export const plans = [
  {
    id: "starter",
    name: "Starter",
    who: "One shop with regulars",
    ...prices(399),
    features: [
      "Unlimited members and staff*",
      "2 stamp events at once",
      "100 texts each month",
      "Card designed for your shop",
      "Own events and stamps, from our icons and shapes",
      "Shop page with menu or services",
      "Phone alerts and automatic messages",
      "Google review request",
      "Customer list download, without full numbers",
      "Basic reports",
    ],
    featured: true,
  },
  {
    id: "growth",
    name: "Growth",
    who: "Up to 3 branches",
    ...prices(799),
    features: [
      "Everything in Starter",
      "5 stamp events at once",
      "250 texts each month",
      "Full reports and branch comparison",
      "Birthday and win-back messages",
      "Messages to everyone or a group",
      "Double stamps and halfway reward",
      "Invite a friend",
    ],
    featured: false,
  },
  {
    id: "max",
    name: "Max",
    who: "Up to 10 branches",
    ...prices(1499),
    features: [
      "Everything in Growth",
      "10 stamp events at once",
      "500 texts each month",
      "Multi-branch setup",
      "Staff training per branch",
      "Priority support",
    ],
    featured: false,
  },
];

export const faqs = {
  custom: {
    q: "Do I have to pick one of the sample cards?",
    a: "No. The cards on this page are samples. We design yours around your business, brand and preferences, on all plans.",
  },
  stamps: {
    q: "Can I make my own events and stamps?",
    a: "Yes, on all plans. Name the event, choose an icon and a shape for the stamp, then set how many stamps are needed and the reward.",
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
    a: "Yes, free on all plans. Send us your logo, colors and menu or service list, even as a photo. We design the card, set up your page and counter poster, and train your staff. Only hand-made artwork is a paid extra.",
  },
  trial: {
    q: "How does the free trial work?",
    a: "Your 14 days include everything in Growth and start at your shop's first real stamp, so setup does not use up a day. No payment details are asked upfront. After the trial and 7 more days, an unpaid shop pauses, while customers can still see their cards and claim earned rewards.",
  },
  phone: {
    q: "What if a customer forgets their phone?",
    a: "Staff can look them up by mobile number, but only if they already joined your shop.",
  },
  cancel: {
    q: "What happens if I stop or move down a plan?",
    a: "Your shop stays active until the end of the period you paid for, and customers get 30 days to claim earned rewards. Moving to a smaller plan lets you pick which active events stay, and people on the others get 30 days to finish and claim.",
  },
};
