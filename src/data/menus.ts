/** What each sample shop sells, as written on the Figma customer screens. `draft` is the item the visitor adds. */
type Item = { name: string; note: string; price: string; photo?: string; draft?: boolean };
type List = { shop: string; word: "Menu" | "Services"; sections: { name: string; items: Item[] }[] };

export const menus: List[] = [
  { shop: "kapihan", word: "Menu", sections: [
    { name: "Coffee", items: [
      { name: "Barako", note: "Brewed Batangas coffee", price: "₱75", photo: "barako" },
      { name: "Coconut latte", note: "Iced, with coconut cream", price: "₱140", photo: "coconut-latte" },
      { name: "Tablea mocha", note: "Espresso and local cacao", price: "₱150" } ] },
    { name: "Pastries", items: [
      { name: "Ensaymada", note: "Butter, sugar and cheese", price: "₱65", photo: "ensaymada" },
      { name: "Pan de coco", note: "Sweet coconut filling", price: "₱30", draft: true } ] } ] },
  { shop: "perlas", word: "Menu", sections: [
    { name: "Milk tea", items: [
      { name: "Classic pearl", note: "Black tea, brown sugar pearls", price: "₱95" },
      { name: "Wintermelon", note: "Caramel notes, light ice", price: "₱100" },
      { name: "Ube cheese", note: "Purple yam, salty cream", price: "₱125" } ] },
    { name: "Fruit tea", items: [
      { name: "Calamansi green", note: "Jasmine tea, fresh calamansi", price: "₱90" },
      { name: "Mango pomelo", note: "Mango, pomelo, sago", price: "₱120", draft: true } ] } ] },
  { shop: "gupit", word: "Services", sections: [
    { name: "Hair", items: [
      { name: "Haircut", note: "30 minutes", price: "₱180" },
      { name: "Haircut and shave", note: "50 minutes", price: "₱280" },
      { name: "Hair colour", note: "90 minutes", price: "₱650" } ] },
    { name: "Beard", items: [
      { name: "Beard trim", note: "15 minutes", price: "₱120" },
      { name: "Hot towel shave", note: "30 minutes", price: "₱200", draft: true } ] } ] },
  { shop: "panaderia", word: "Menu", sections: [
    { name: "Bread", items: [
      { name: "Pandesal", note: "Per dozen, from 5 AM", price: "₱60" },
      { name: "Spanish bread", note: "Sweet butter filling", price: "₱15" },
      { name: "Monay", note: "Soft, dense crumb", price: "₱12" } ] },
    { name: "Cakes", items: [
      { name: "Mamon", note: "Light sponge, butter top", price: "₱35" },
      { name: "Ube halaya roll", note: "Whole roll, serves 8", price: "₱380", draft: true } ] } ] },
  { shop: "linis", word: "Services", sections: [
    { name: "Wash", items: [
      { name: "Wash and dry", note: "Up to 7 kg, 2 hours", price: "₱160" },
      { name: "Wash, dry and fold", note: "Up to 7 kg, same day", price: "₱210" } ] },
    { name: "Special care", items: [
      { name: "Comforter", note: "One piece, next day", price: "₱250" },
      { name: "Shoes", note: "One pair, 2 days", price: "₱180", draft: true } ] } ] },
  { shop: "ganda", word: "Services", sections: [
    { name: "Hands", items: [
      { name: "Classic manicure", note: "40 minutes", price: "₱250" },
      { name: "Gel polish", note: "60 minutes", price: "₱480" },
      { name: "Nail art", note: "Per nail", price: "₱60" } ] },
    { name: "Feet", items: [
      { name: "Spa pedicure", note: "60 minutes", price: "₱420", draft: true } ] } ] },
];
