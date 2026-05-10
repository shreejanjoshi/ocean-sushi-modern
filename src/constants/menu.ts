export const CATEGORIES = [
  "Wok", "Sushi Boat", "Sushi Menu", "Ocean House Menu", "Special Rolls",
  "California Rolls", "Maki 4 st", "Maki 8 st", "In/out roll", "Nigiri",
  "Sashimi", "Hand Roll", "Fris dranken", "Bieren", "Wijnen", "Aperitief",
  "Voorgerechten", "Soep", "Salades", "Pad Thai", "Udon noodles", "Curry",
  "Yakitori", "Teriyaki", "Dessert"
];

export const POPULAR_ITEMS = [
  { id: 1, name: "Ocean Sushi Boat", description: "Chef's selection of premium sushi", price: 35.00, category: "Sushi Boat" },
  { id: 2, name: "Dragon Roll", description: "Eel, avocado and cucumber", price: 16.00, category: "Special Rolls" },
  { id: 3, name: "Salmon Sashimi", description: "Fresh sliced premium salmon", price: 14.00, category: "Sashimi" },
  { id: 4, name: "Pad Thai", description: "Classic Thai noodles with shrimp", price: 12.00, category: "Pad Thai" },
  { id: 5, name: "California Roll", description: "Crab, avocado and cucumber", price: 11.00, category: "California Rolls" },
];

export const PRODUCTS = [
  // Wok
  { id: 101, name: "Mixed Wok", description: "Fresh vegetables with tofu or chicken", price: 14.50, category: "Wok" },
  { id: 102, name: "Beef Wok", description: "Tender beef with mixed vegetables", price: 15.50, category: "Wok" },
  // Sushi Boat
  { id: 201, name: "Sushiboat Small", description: "Assorted sushi for 2 persons", price: 28.00, category: "Sushi Boat" },
  { id: 202, name: "Sushiboat Large", description: "Assorted sushi for 4 persons", price: 52.00, category: "Sushi Boat" },
  // Special Rolls
  { id: 301, name: "Dragon Roll", description: "Eel, avocado and cucumber", price: 16.00, category: "Special Rolls" },
  { id: 302, name: "Tiger Roll", description: "Tempura shrimp, avocado and mango", price: 17.00, category: "Special Rolls" },
  // California Rolls
  { id: 401, name: "California Roll", description: "Crab, avocado and cucumber", price: 11.00, category: "California Rolls" },
  { id: 402, name: "Spi-California Roll", description: "Spicy mayo, crab and avocado", price: 12.00, category: "California Rolls" },
  // Nigiri
  { id: 501, name: "Salmon Nigiri (2st)", description: "Fresh salmon on sushi rice", price: 5.50, category: "Nigiri" },
  { id: 502, name: "Tuna Nigiri (2st)", description: "Fresh tuna on sushi rice", price: 6.00, category: "Nigiri" },
  // Sashimi
  { id: 601, name: "Salmon Sashimi", description: "Fresh sliced premium salmon", price: 14.00, category: "Sashimi" },
  { id: 602, name: "Tuna Sashimi", description: "Fresh sliced premium tuna", price: 15.00, category: "Sashimi" },
  // Pad Thai
  { id: 701, name: "Pad Thai Shrimp", description: "Classic Thai noodles with shrimp", price: 12.00, category: "Pad Thai" },
  { id: 702, name: "Pad Thai Chicken", description: "Classic Thai noodles with chicken", price: 11.00, category: "Pad Thai" },
  // Drinks
  { id: 801, name: "Coca Cola", description: "Refreshing cola", price: 3.50, category: "Fris dranken" },
  { id: 802, name: "Spa Water", description: "Still water", price: 2.50, category: "Fris dranken" },
  // Dessert
  { id: 901, name: "Mochi Ice Cream", description: "Assorted mochi flavors", price: 6.00, category: "Dessert" },
  { id: 902, name: "Fresh Fruit", description: "Slices of seasonal fruits", price: 5.00, category: "Dessert" },
];

export const RESTAURANT_DETAILS = {
  name: "Ocean Sushi",
  address: "Graaf van Egmontstraat 11, 2000 Antwerpen",
  phone: "03-257 55 57",
  deliveryZone: "2000 Antwerpen",
  minDelivery: 25,
  prepTime: "45 minutes",
  openingHours: [
    { day: "Maandag - Zaterdag", hours: "12:00 - 22:00" },
    { day: "Zondag", hours: "Gesloten" },
  ]
};
