function createMenuGroup(category, defaultPrice, entries) {
  return entries.map(([name, description, overridePrice], index) => ({
    id: `${category}-${index}`,
    category,
    name,
    description,
    price: overridePrice ?? defaultPrice,
    vegetarian: true,
  }))
}

function createFeaturedGroup(category, entries) {
  return entries.map(([name, description, photo], index) => ({
    id: `${category}-featured-${index}`,
    category,
    name,
    description,
    photo,
    price: entries[index][3],
  }))
}

export const MENU_CATEGORIES = [
  "Chinese Starters",
  "Maggi",
  "Sandwiches",
  "Burgers",
  "Italian Rice",
  "Snacks",
  "Rolls",
  "Momos",
  "Pasta",
  "Street Style",
  "Veg Soups",
  "Coffee",
  "Tea",
  "Cold Coffee",
  "Desserts",
  "Pizza",
]

// Names and prices are transcribed from the supplied printed menu. Promotional items
// without a printed price stay non-orderable until the café verifies price and availability.
export const MENU_ITEMS = [
  ...createMenuGroup("Chinese Starters", 249, [
    ["Hakka Noodles", "Classic wok-style noodles."],
    ["Chilli Paneer", "Paneer with a punch of chilli."],
    ["Veg Manchurian", "Vegetable bites, Manchurian style."],
    ["Fried Rice", "Classic wok-style fried rice."],
    ["Crispy Corn", "Golden, crunchy corn bites."],
    ["Schezwan Noodles", "Noodles tossed Schezwan style."],
    ["Chilli Garlic Fried Rice", "Fried rice with chilli and garlic."],
    ["Honey Chilli Potatoes", "Potatoes with a sweet chilli kick."],
    ["Burned Garlic Noodles", "Noodles with toasted garlic flavour."],
    ["Burned Garlic Rice", "Rice with toasted garlic flavour."],
    ["Schezwan Fried Rice", "Fried rice with Schezwan seasoning."],
  ]),
  ...createMenuGroup("Maggi", 160, [
    ["Cheese Maggi", "Maggi noodles with cheese."],
    ["Cheese Garlic Maggi", "Maggi with cheese and garlic."],
    ["Double Masala Maggi", "Maggi with an extra hit of masala."],
    ["Chinese Style Maggi", "Maggi with a Chinese-style twist."],
    ["Punjabi Tadka Maggi", "Maggi seasoned with Punjabi tadka."],
    ["Tandoori Maggi", "Maggi with tandoori-style seasoning."],
  ]),
  ...createMenuGroup("Sandwiches", 190, [
    ["Cheese Chutney Sandwich", "A classic pairing of cheese and chutney."],
    ["Paneer Tikka Sandwich", "Paneer tikka between slices of bread."],
    ["Potato Masala Sandwich", "A sandwich with spiced potato filling."],
    ["Exotic Mayo Sandwich", "A club sandwich with a mayo filling."],
    ["Veg Club Sandwich (Pizza Style)", "A vegetable club sandwich, pizza style."],
    ["Bombay Kaccha Sandwich", "A Bombay-style kaccha sandwich."],
    ["Spinach Corn Sandwich", "Spinach and corn in a sandwich."],
    ["Coleslaw Sandwich", "A sandwich with coleslaw."],
    ["Nutella Sandwich", "A sweet sandwich filled with Nutella."],
  ]),
  ...createMenuGroup("Burgers", undefined, [
    ["Classic Veg Burger", "A classic vegetable burger.", 99],
    ["Cheese Burst Burger", "A cheese-forward burger.", 149],
    ["Paneer Tikka Burger", "A burger with paneer tikka.", 149],
    ["Veg Tadka Burger", "A vegetable burger with a tadka-style kick.", 149],
  ]),
  ...createMenuGroup("Italian Rice", 299, [
    ["Exotic Paprika Rice", "Italian-style rice seasoned with paprika."],
    ["White Sauce Paprika Rice", "Paprika rice with white sauce."],
  ]),
  ...createMenuGroup("Snacks", 180, [
    ["Hara Bhara Kebab", "A green vegetable kebab."],
    ["Spring Rolls", "Crisp rolls with a savoury filling."],
    ["Cheese Jalapeno Pockets", "Savoury pockets with cheese and jalapeno."],
    ["Saute Edamame", "Sautéed young soybeans.", 200],
  ]),
  ...createMenuGroup("Rolls", 180, [
    ["Veg Exotic Roll", "A roll with a vegetable filling."],
    ["Paneer Roll", "A wrap filled with paneer."],
    ["Falafel Roll", "A wrap with savoury falafel."],
  ]),
  ...createMenuGroup("Momos", 160, [
    ["Fried Veg Momos", "Crisp-fried vegetable dumplings."],
    ["Fried Paneer Momos", "Crisp-fried dumplings filled with paneer."],
    ["Fried Cheese Corn Momos", "Fried dumplings with cheese and corn."],
  ]),
  ...createMenuGroup("Pasta", 299, [
    ["White Cheese Pasta", "Pasta tossed in a white cheese sauce."],
    ["Red Sauce Pasta", "Pasta tossed in red sauce."],
    ["Mix Sauce Pasta", "Pasta with a mix of sauces."],
    ["Peri Peri Pasta", "Pasta with a peri peri kick."],
  ]),
  ...createMenuGroup("Street Style", 180, [
    ["Plain Pav Bhaji", "Classic vegetable bhaji with pav."],
    ["Butter Pav Bhaji", "Pav bhaji with butter."],
    ["Cheese Pav Bhaji", "Pav bhaji topped with cheese."],
    ["Paneer Pav Bhaji", "Pav bhaji with paneer."],
    ["Chole Kulche", "Spiced chickpeas with kulche."],
    ["Paneer Bhurji Pav", "Crumbled, spiced paneer with pav."],
    ["Soya Keema Pav", "Soya keema served with pav."],
  ]),
  ...createMenuGroup("Veg Soups", 150, [
    ["Tomato Soup", "A classic tomato soup."],
    ["Hot and Sour Soup", "A vegetable soup with a hot and tangy finish."],
    ["Manchow Soup", "A savoury Manchow-style vegetable soup."],
  ]),
  ...createFeaturedGroup("Tea", [
    ["Chai & Bun-Maska", "A warm cup of chai with a buttery bun.", "chai.jpg", 160],
  ]),
  ...createFeaturedGroup("Cold Coffee", [
    ["Cold Choco Crunch Coffee", "Cold coffee with a chocolate crunch topping.", "choco.webp", 220],
    ["Cold Mochanicco", "A chilled mocha-style coffee.", "mocha.webp", 220],
    ["Oreo Cold Coffee", "Cold coffee topped with Oreo.", "oreo.webp", 220],
  ]),
  ...createFeaturedGroup("Desserts", [
    ["Sizzling Brownie", "A warm chocolate brownie topped with ice cream.", "brownie.jpg", 249],
    ["Chocolate Hazelnut Cheesecake", "Creamy cheesecake with chocolate and hazelnut.", "cake.webp", 249],
  ]),
  ...createFeaturedGroup("Pizza", [
    ["Mushroom Pizza", "A creamy, cheesy mushroom pizza.", "pizza.jpg", 299],
  ]),
]

export const BEST_SELLERS = [
  {
    name: "Cold Choco Crunch Coffee",
    caption: "A little crunch in every sip.",
    photo: "choco.webp",
    category: "Cold Coffee",
    label: "The coffee",
  },
  {
    name: "Mushroom Pizza",
    caption: "Creamy, cheesy, worth sharing.",
    photo: "pizza-detail.webp",
    category: "Pizza",
    label: "The savoury",
  },
  {
    name: "Sizzling Brownie",
    caption: "Warm, fudgy and unapologetically chocolatey.",
    photo: "brownie-detail.webp",
    category: "Desserts",
    label: "The sweet",
  },
]

export const HERO_SLIDES = [
  {
    file: "cafeimgs/Every sip is a little moment of happiness! From rich chocolate crunch to creamy mocha and Oreo .webp",
    tag: "Coffee moments",
    title: "Every sip is happiness",
    alt: "Rich chocolate and creamy cold coffee drinks",
    position: "[--photo-position:center_70%]",
  },
  {
    file: "cafeimgs/A dessert that knows exactly how to steal the spotlight! 🍫🤎Warm, rich chocolate brownie, topped .jpg",
    tag: "Café signatures",
    title: "Chocolate brownie",
    alt: "Warm chocolate brownie topped with chocolate",
    position: "[--photo-position:center_45%]",
  },
  {
    file: "cafeimgs/Cheese pulls, creamy bites and mushrooms in every mouthful. 🍕🤎Some cravings don’t need a reason,.jpg",
    tag: "From the kitchen",
    title: "Cheese & mushroom pizza",
    alt: "Cheese and mushroom pizza",
    position: "[--photo-position:center_55%]",
  },
  {
    file: "cafeimgs/Cold weather, hot chai and bun maska. ☕❤️Tea and bun maska in Pune, best tea places in Pune, bun (1).jpg",
    tag: "Tea time",
    title: "Chai & bun-maska",
    alt: "Hot chai with bun-maska",
    position: "[--photo-position:center_55%]",
  },
]

export const GALLERY_ITEMS = [
  {
    file: "cafeimgs/Every sip is a little moment of happiness! From rich chocolate crunch to creamy mocha and Oreo .webp",
    title: "Cold Coffee Moments",
    position: "[--photo-position:center_35%]",
    feature: true,
  },
  { file: "cafeimgs/A dessert that knows exactly how to steal the spotlight! 🍫🤎Warm, rich chocolate brownie, topped .jpg", title: "Chocolate Brownie", position: "[--photo-position:center_55%]" },
  { file: "cafeimgs/Cheese pulls, creamy bites and mushrooms in every mouthful. 🍕🤎Some cravings don’t need a reason,.jpg", title: "Cheese & Mushroom Pizza", position: "" },
  { file: "cafeimgs/Cold weather, hot chai and bun maska. ☕❤️Tea and bun maska in Pune, best tea places in Pune, bun (1).jpg", title: "Chai & Bun-Maska", position: "[--photo-position:center_55%]" },
  { file: "cafeimgs/Cold weather, hot chai and bun maska. ☕❤️Tea and bun maska in Pune, best tea places in Pune, bun.jpg", title: "Hot Chai", position: "[--photo-position:center_55%]" },
  { file: "cafeimgs/Some cravings don’t need convincing. One sip, and TCC has your heart! ☕🤎-Follow @thecoffeeconce.webp", title: "Coffee & Good Company", position: "" },
  { file: "cafeimgs/Three things that make every moment special — great coffee, irresistible desserts, and conversa (1).webp", title: "Coffee, Desserts & Conversations", position: "" },
  { file: "cafeimgs/Three things that make every moment special — great coffee, irresistible desserts, and conversa (2).webp", title: "Moments Worth Savouring", position: "" },
  { file: "cafeimgs/Three things that make every moment special — great coffee, irresistible desserts, and conversa.webp", title: "The Perfect Table", position: "" },
  { file: "cafeimgs/Two cups, one beautiful vibe! ✨ -Because happiness tastes better when shared. Grab your favouri.webp", title: "Two Cups, One Vibe", position: "" },
  { file: "cafeimgs/Wake up to rich coffee, delicious bites, and moments worth savouring! ☕🍽️✨-Follow @thecoffeecon.webp", title: "A Delicious Morning", position: "" },
]

export const HIGHLIGHT_PILLARS = [
  { icon: "cup", text: "Coffee Solves Everything." },
  { icon: "food", text: "Good food, good company." },
  { icon: "pin", text: "Proudly from Viman Nagar." },
]

export const WHY_CHOOSE_US = [
  {
    icon: "cup",
    title: "Coffee for every mood",
    text: "A comforting cup when you need a pause, or something cold and creamy when you want a treat.",
  },
  {
    icon: "food",
    title: "More than a coffee stop",
    text: "From street-style plates to something sweet, there’s always a reason to stay a little longer.",
  },
  {
    icon: "heart",
    title: "Your neighbourhood café",
    text: "A place to bring a friend, open your laptop, or have a moment all to yourself.",
  },
]
