/** What each shop page says. Cards, rewards and menus come from cards.ts and menus.ts. */
export interface ShopType {
  slug: string; id: string; title: string; text: string; seo: string; press: string; dayTitle: string;
  day: { when: string; what: string; text: string }[];
  rewards: { stamps: number; prize: string; why: string }[];
  event: { name: string; rule: string; stamps: number; reward: string; icon: string };
  alert: string; say: string; menuTitle: string; asks: { q: string; a: string }[];
}
export const shopTypes: ShopType[] = [
  {
    slug: "cafes", id: "kapihan", title: "Make the tenth coffee yours.", text: "A stamp card on their phone, designed to look like your café. It gives your regulars a reason to walk past the next one.",
    seo: "Digital stamp cards for cafés and coffee shops in the Philippines, designed for your shop.", press: "Ten visits, one free brewed coffee.", dayTitle: "A day at the café",
    day: [
      { when: "7:30 AM", what: "The line is long", text: "The customer flips their card, your barista scans it, and the next order starts." },
      { when: "2:00 PM", what: "The tables are empty", text: "Send double stamps for the next three hours to people who already like your coffee." },
      { when: "Saturday", what: "Friends come together", text: "New faces scan the counter QR while they wait, and leave with your card on their phone." },
    ],
    rewards: [
      { stamps: 10, prize: "Free brewed coffee", why: "Simple to say, and low cost for you." },
      { stamps: 5, prize: "Free pastry", why: "Gets coffee drinkers to try your bread." },
      { stamps: 6, prize: "Free bigger size", why: "Feels generous and costs very little." },
    ],
    event: { name: "Summer iced coffee", rule: "One stamp per iced drink", stamps: 8, reward: "Free large iced coffee", icon: "CupSoda" },
    alert: "Double stamps from 2 to 5 PM today.", say: "May stamp card na po kami sa phone. Scan niyo lang po ito, libre lang.", menuTitle: "Your menu, one tap from the card.",
    asks: [
      { q: "Will it slow down my morning line?", a: "It is one scan. The customer flips their card, staff point a phone at the code, and the stamp lands." },
      { q: "Can I give a stamp only for drinks?", a: "Yes. You set the rule, such as one stamp per drink or one per visit, and your team follows it." },
      { q: "Can I run a summer card beside the regular one?", a: "Yes. Starter runs 2 stamp events at once, Growth runs 5, and Max runs 10." },
    ],
  },
  {
    slug: "flower-shops", id: "rosal", title: "Their eighth bouquet comes with a thank you.", text: "Birthdays, anniversaries, or just because. Your card stays on their phone, so your shop is the one they remember.",
    seo: "Digital stamp cards for flower shops in the Philippines, designed for your shop.", press: "Eight bouquets, one on the house.", dayTitle: "A week at the flower shop",
    day: [
      { when: "Monday", what: "Fresh stems arrive", text: "Tell your regulars what came in today, before the best ones are gone." },
      { when: "Friday, 5 PM", what: "A bouquet on the way home", text: "One scan while you tie the ribbon, and the stamp lands on their card." },
      { when: "February 14", what: "The line is out the door", text: "First-time buyers scan the counter QR while they wait, so they have a reason to come back in March." },
    ],
    rewards: [
      { stamps: 8, prize: "Free small bouquet", why: "Your own flowers are the best thank you." },
      { stamps: 3, prize: "Free single rose", why: "Quick to earn, so new customers finish their first card." },
      { stamps: 5, prize: "Free gift wrap and card", why: "Costs you little, and makes the gift feel special." },
    ],
    event: { name: "Mother's Day", rule: "One stamp per bouquet in May", stamps: 3, reward: "Free single rose", icon: "Heart" },
    alert: "Fresh sunflowers just arrived this morning.", say: "May stamp card na po kami sa phone. Walong bouquet, may libre na po kayong isa.", menuTitle: "Every bouquet, with its price.",
    asks: [
      { q: "My customers buy only a few times a year. Is it worth it?", a: "Yes. Choose a shorter card, such as three or five stamps, and send a message before the big flower days." },
      { q: "Can I give a stamp only for bouquets?", a: "Yes. You set the rule, such as one stamp per bouquet or one over your minimum, and your team follows it." },
      { q: "Can customers order flowers on the page?", a: "The page shows your bouquets and prices. Orders still go through you, by call, message or in person." },
    ],
  },
  {
    slug: "barbershops", id: "gupit", title: "Stay their barber, three weeks later.", text: "Haircuts are far apart, and people forget. Your card stays on their phone and reminds them where to go.",
    seo: "Digital stamp cards for barbershops in the Philippines, designed for your shop.", press: "Six haircuts, the reward is on you.", dayTitle: "A week at the barbershop",
    day: [
      { when: "Tuesday", what: "Two chairs are free", text: "Send a message to customers who have been away for a month." },
      { when: "Payday Saturday", what: "Every chair is full", text: "Each barber stamps with their own PIN, so you know who looked after whom." },
      { when: "Sunday", what: "Father and son day", text: "Dad gets a stamp, and scans the QR to start a card of his son's own." },
    ],
    rewards: [
      { stamps: 6, prize: "Free haircut", why: "Short enough to reach, even with weeks between cuts." },
      { stamps: 4, prize: "Free beard trim", why: "Shows a service they may not have tried." },
      { stamps: 5, prize: "Free hot towel shave", why: "Feels special and fills a slower hour." },
    ],
    event: { name: "Back to school", rule: "One stamp per student haircut", stamps: 5, reward: "Free kids' haircut", icon: "Scissors" },
    alert: "It has been a while, Paolo. Time for a trim?", say: "Boss, may card na kami sa phone. Pang-anim na gupit, libre na.", menuTitle: "Your services and prices, before they sit down.",
    asks: [
      { q: "How many stamps should I ask for?", a: "Haircuts are weeks apart, so keep it short. We suggest 5 or 6, so the reward still feels close." },
      { q: "Can I see which barber gave a stamp?", a: "Yes. Everyone has their own 4-digit PIN, and each stamp shows who gave it." },
      { q: "What if a customer forgets their phone?", a: "Staff can look them up by mobile number if they already joined your shop." },
    ],
  },
  {
    slug: "bakeries", id: "panaderia", title: "Pandesal every morning. A free dozen for the loyal ones.", text: "Some customers visit you more often than they visit family. Thank them with a card as warm as your oven.",
    seo: "Digital stamp cards for bakeries and panaderias in the Philippines, designed for your shop.", press: "Ten mornings, one free dozen.", dayTitle: "A day at the panaderia",
    day: [
      { when: "6:00 AM", what: "The pandesal line", text: "One scan per customer. A double tap still counts once, even when everyone is in a hurry." },
      { when: "3:00 PM", what: "Merienda", text: "Tell your regulars when the ensaymada is fresh." },
      { when: "Any day", what: "A birthday cake order", text: "They check your cakes and prices on your page before they call." },
    ],
    rewards: [
      { stamps: 10, prize: "Free dozen pandesal", why: "The thing they already come for." },
      { stamps: 5, prize: "Free mamon", why: "A small sweet that brings them back at merienda." },
      { stamps: 8, prize: "Free Spanish bread, four pieces", why: "Something to share at home." },
    ],
    event: { name: "Simbang Gabi mornings", rule: "Any visit before 7 AM", stamps: 5, reward: "Free bibingka", icon: "Star" },
    alert: "Fresh ensaymada until 4 PM today.", say: "Suki, may stamp card na po kami. Sampung bili, may libreng isang dosena.", menuTitle: "Bread, cakes and prices in one place.",
    asks: [
      { q: "My customers are older. Will they manage?", a: "They scan a QR once to join. After that, staff can also find them by mobile number, so they don't have to open anything." },
      { q: "Can I set a minimum purchase?", a: "Yes. You write the rule, such as one stamp for every ₱60, and it shows on the card." },
      { q: "Can customers order cakes on the page?", a: "The page shows your items and prices. Orders still go through you, by call, message or in person." },
    ],
  },
  {
    slug: "laundry", id: "linis", title: "Every load counts toward a free one.", text: "People do laundry every week. A card on their phone makes sure they bring it to you.",
    seo: "Digital stamp cards for laundry shops in the Philippines, designed for your shop.", press: "Eight loads, one free wash.", dayTitle: "A week at the laundry shop",
    day: [
      { when: "Monday, 7 AM", what: "Drop-off before work", text: "Scan, stamp, done. They can still catch their jeep." },
      { when: "Wednesday", what: "Machines are resting", text: "Send double stamps for loads brought in before 5 PM." },
      { when: "Rainy season", what: "Nothing dries at home", text: "Run a rainy day card and be the shop they remember." },
    ],
    rewards: [
      { stamps: 8, prize: "Free 7 kg wash", why: "About two months of weekly loads." },
      { stamps: 4, prize: "Free folding", why: "Costs time, not soap, and people love it." },
      { stamps: 10, prize: "Free comforter wash", why: "A big job they usually put off." },
    ],
    event: { name: "Rainy day loads", rule: "One stamp per load, two on Wednesdays", stamps: 8, reward: "Free wash and dry", icon: "Shirt" },
    alert: "One more load and your next wash is free.", say: "Kada load po may stamp. Pang-walo, may libreng wash na kayo.", menuTitle: "Services, weights and prices, all clear.",
    asks: [
      { q: "Can I count by load instead of by visit?", a: "Yes. You choose what earns a stamp. For laundry, one stamp per load is the easiest to explain." },
      { q: "I have two branches. Does one card work in both?", a: "Growth covers up to 3 branches and shows a report for each one." },
      { q: "Do I need a new device?", a: "No. Any phone with a camera and a browser can scan and stamp." },
    ],
  },
  {
    slug: "nail-studios", id: "ganda", title: "A card as pretty as the set you just finished.", text: "Your clients care how things look. Give them a card they are happy to show, with petals that bloom at every visit.",
    seo: "Digital stamp cards for nail studios in the Philippines, designed for your studio.", press: "Five visits, one free gel polish.", dayTitle: "A week at the nail studio",
    day: [
      { when: "Payday Friday", what: "The book is full", text: "Stamp while the top coat dries. Their hands stay still, you do the scan." },
      { when: "Tuesday", what: "A quiet afternoon", text: "Invite clients who have been away for a month to come back this week." },
      { when: "Their birthday", what: "A small surprise", text: "A birthday greeting with a stamp, sent for you." },
    ],
    rewards: [
      { stamps: 5, prize: "Free gel polish", why: "The reward they would have paid for anyway." },
      { stamps: 3, prize: "Free nail art on two nails", why: "Quick, pretty, and gets photographed." },
      { stamps: 8, prize: "Free spa pedicure", why: "Introduces manicure clients to a new service." },
    ],
    event: { name: "Valentine's set", rule: "Any gel service in February", stamps: 3, reward: "Free nail art", icon: "Heart" },
    alert: "Happy birthday, Ana! We added a stamp to your card.", say: "Ma'am, may stamp card po kami sa phone. Limang visit, may libreng gel polish.", menuTitle: "Every service, with time and price.",
    asks: [
      { q: "Can the card match my studio's look?", a: "Yes. We design the material, colors, lettering and stamps around your brand, on all plans." },
      { q: "Can clients book through the page?", a: "The page shows your services, times and prices. Bookings still go through you." },
      { q: "Can I add my own seasonal cards?", a: "Yes. Choose an icon, a shape, the number of stamps and the reward. It takes a few taps." },
    ],
  },
];
