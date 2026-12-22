export interface Guide { slug: string; title: string; short: string; answer: string; tool: "stamps" | "reward" | "slow" | "scripts" | "review" | "rules"; toolTitle: string; icon: string; parts: { h: string; p: string[] }[] }
export const guides: Guide[] = [
  { slug: "how-many-stamps", title: "How many stamps should a card have?", short: "Match it to how often people visit.", icon: "Stamp", tool: "stamps", toolTitle: "How long will your card take to fill?",
    answer: "Weekly shops can ask for 8 to 10 stamps. If people come once a month, ask for 4 to 6. The reward should feel close from the first visit.",
    parts: [
      { h: "Think in weeks, not in stamps", p: ["Ten stamps is quick for a coffee drinker who comes three times a week. For a haircut, ten stamps is almost a year. Same card, very different feeling."] },
      { h: "Keep the end in sight", p: ["As a rule of thumb, aim for a card that a regular fills in one to three months. This is our advice from thinking about how shops work, so adjust it to what you see at your own counter."] },
      { h: "Start short, then change", p: ["If you are unsure, start with fewer stamps and a smaller reward. It is much nicer to announce a bigger reward later than to explain why the card got longer."] },
    ] },
  { slug: "afford-the-reward", title: "Can you afford the reward?", short: "Count what it costs you, not the menu price.", icon: "Calculator", tool: "reward", toolTitle: "Try it with your own numbers",
    answer: "Ten coffees at ₱140 bring in ₱1,400. A free cup that costs you ₱35 to make is 2.5% of that. Look at your cost, never at the price on the menu.",
    parts: [
      { h: "Use your real cost", p: ["Add the ingredients, the cup and the lid. For services, count supplies and the time you could have sold to someone else. On a quiet afternoon that time costs you little. On a full Saturday it costs you a lot."] },
      { h: "Choose rewards that feel big and cost small", p: ["A bigger size, a free add-on, or a slice of something you baked this morning. Customers see the menu price. You pay the cost."] },
      { h: "Write the limit down", p: ["Say exactly what is free: one regular brewed coffee, not any drink. Clear words keep the cost where you planned it."] },
    ] },
  { slug: "slow-afternoon", title: "How to fill a slow afternoon", short: "Pick one quiet window and double the stamps.", icon: "Clock", tool: "slow", toolTitle: "Mark your slow hours",
    answer: "Choose one slow window, on one or two days, and give double stamps only then. A short window gives people a reason to come now.",
    parts: [
      { h: "Find the real gap", p: ["Look at last week. Which two or three hours were your staff waiting? Choose those, not the hours you wish were busier."] },
      { h: "Tell the right people", p: ["Send it to customers who already have your card. They know the way. A message an hour or two before works better than one the night before, because the plan is still open."] },
      { h: "Give it two weeks", p: ["One quiet Tuesday proves nothing. Run the same window for two weeks, compare it with the two weeks before, then keep it or move it."] },
    ] },
  { slug: "what-to-say", title: "What to say at the counter", short: "One short line, said every time.", icon: "MessageCircle", tool: "scripts", toolTitle: "Tap a line to copy it",
    answer: "One short line, the same one every time, from every person at the counter. The card sells itself once it is on the phone. Getting there takes a sentence.",
    parts: [
      { h: "Say it while they pay", p: ["The phone is already in their hand. Point at the QR, say the line, and carry on with the order."] },
      { h: "Give the first stamp right away", p: ["A card that already has one stamp feels started. An empty one is easy to forget."] },
      { h: "Offer the alerts, don't push", p: ["If they like the card, show them how to turn on alerts. On Android they press Allow. On iPhone they add the card to the Home Screen first. If they say no, the messages still show on the card."] },
    ] },
  { slug: "google-reviews", title: "How to ask for Google reviews", short: "Ask after a good visit. Never pay for it.", icon: "Star", tool: "review", toolTitle: "A message you can send",
    answer: "Ask after a good visit, make the link easy to find, and never give anything in return. Google does not allow rewards for reviews.",
    parts: [
      { h: "Choose the moment", p: ["The best time is right after a reward, or when someone tells you they loved it. Ask everyone the same way, not only the people you expect to be kind."] },
      { h: "No stamps, no discounts, no freebies", p: ["Keep reviews and rewards apart. A stamp for a review breaks Google's rules and your reviews may be taken down."] },
      { h: "Answer the hard ones", p: ["Thank them, say what you will fix, and invite them back. The next customer reads your answer more closely than the complaint."] },
    ] },
  { slug: "stamp-card-rules", title: "Stamp card rules that avoid arguments", short: "Five short lines cover almost everything.", icon: "ListChecks", tool: "rules", toolTitle: "Let the rules write themselves",
    answer: "Say what earns a stamp, the limit per visit, the reward, and when stamps expire. Five short lines cover almost every question at the counter.",
    parts: [
      { h: "What earns a stamp", p: ["A drink, a visit, a load, a haircut. Pick one. If there is a minimum purchase, write the amount."] },
      { h: "The limit and the reward", p: ["Decide how many stamps one visit can earn, so a big group order doesn't fill a card in one go. Then name the exact item that is free."] },
      { h: "When stamps expire", p: ["Expiry is fair when people know about it. We suggest counting from the last visit, so a loyal customer never loses stamps."] },
      { h: "If you change the rules", p: ["Tell customers first, and honor the rewards they already earned. If you advertise a promo widely, ask DTI if it needs a permit."] },
    ] },
];
