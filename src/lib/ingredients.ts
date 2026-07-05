export interface Ingredient {
  id: string;
  name: string;
  category: "base" | "flavor" | "boost" | "citrus" | "berry" | "tropical";
  profile: {
    sweet: number;
    sour: number;
    tropical: number;
    berry: number;
    citrus: number;
    bitter: number;
    fresh: number;
  };
  emoji: string;
  description: string;
}

export const ingredients: Ingredient[] = [
  // Base ingredients
  {
    id: "taurine",
    name: "Taurine",
    category: "base",
    profile: { sweet: 10, sour: 0, tropical: 0, berry: 0, citrus: 0, bitter: 5, fresh: 20 },
    emoji: "⚡",
    description: "Amino acid that supports mental performance",
  },
  {
    id: "caffeine",
    name: "Caffeine",
    category: "base",
    profile: { sweet: 0, sour: 0, tropical: 0, berry: 0, citrus: 0, bitter: 30, fresh: 10 },
    emoji: "☕",
    description: "Natural stimulant for energy boost",
  },
  {
    id: "ginseng",
    name: "Ginseng",
    category: "base",
    profile: { sweet: 15, sour: 0, tropical: 0, berry: 0, citrus: 0, bitter: 20, fresh: 5 },
    emoji: "🌿",
    description: "Traditional adaptogen for vitality",
  },
  {
    id: "guarana",
    name: "Guarana",
    category: "base",
    profile: { sweet: 5, sour: 5, tropical: 10, berry: 0, citrus: 0, bitter: 15, fresh: 5 },
    emoji: "🫐",
    description: "Amazonian seed with natural caffeine",
  },
  {
    id: "carnitine",
    name: "L-Carnitine",
    category: "base",
    profile: { sweet: 0, sour: 0, tropical: 0, berry: 0, citrus: 0, bitter: 0, fresh: 15 },
    emoji: "💪",
    description: "Amino acid derivative for energy metabolism",
  },
  {
    id: "b-vitamins",
    name: "B-Vitamins",
    category: "base",
    profile: { sweet: 5, sour: 0, tropical: 0, berry: 0, citrus: 0, bitter: 5, fresh: 10 },
    emoji: "🧬",
    description: "Essential vitamins for energy production",
  },

  // Flavor ingredients - Sweet
  {
    id: "sugar",
    name: "Cane Sugar",
    category: "flavor",
    profile: { sweet: 40, sour: 0, tropical: 0, berry: 0, citrus: 0, bitter: 0, fresh: 0 },
    emoji: "🍬",
    description: "Pure cane sugar for smooth sweetness",
  },
  {
    id: "honey",
    name: "Honey",
    category: "flavor",
    profile: { sweet: 35, sour: 5, tropical: 5, berry: 0, citrus: 0, bitter: 0, fresh: 0 },
    emoji: "🍯",
    description: "Natural honey for rich sweetness",
  },
  {
    id: "agave",
    name: "Agave Nectar",
    category: "flavor",
    profile: { sweet: 30, sour: 0, tropical: 10, berry: 0, citrus: 0, bitter: 0, fresh: 0 },
    emoji: "🌵",
    description: "Smooth agave nectar for natural sweetness",
  },

  // Citrus flavors
  {
    id: "lemon",
    name: "Lemon",
    category: "citrus",
    profile: { sweet: 5, sour: 35, tropical: 0, berry: 0, citrus: 40, bitter: 5, fresh: 20 },
    emoji: "🍋",
    description: "Bright and zesty lemon",
  },
  {
    id: "lime",
    name: "Lime",
    category: "citrus",
    profile: { sweet: 5, sour: 30, tropical: 5, berry: 0, citrus: 35, bitter: 5, fresh: 25 },
    emoji: "🍈",
    description: "Tangy lime with tropical notes",
  },
  {
    id: "grapefruit",
    name: "Grapefruit",
    category: "citrus",
    profile: { sweet: 10, sour: 20, tropical: 5, berry: 0, citrus: 30, bitter: 15, fresh: 15 },
    emoji: "🍊",
    description: "Bittersweet grapefruit",
  },
  {
    id: "orange",
    name: "Blood Orange",
    category: "citrus",
    profile: { sweet: 20, sour: 15, tropical: 5, berry: 5, citrus: 25, bitter: 5, fresh: 10 },
    emoji: "🍊",
    description: "Rich blood orange flavor",
  },

  // Berry flavors
  {
    id: "blueberry",
    name: "Wild Blueberry",
    category: "berry",
    profile: { sweet: 25, sour: 10, tropical: 0, berry: 40, citrus: 0, bitter: 0, fresh: 5 },
    emoji: "🫐",
    description: "Intense wild blueberry",
  },
  {
    id: "raspberry",
    name: "Raspberry",
    category: "berry",
    profile: { sweet: 20, sour: 20, tropical: 0, berry: 35, citrus: 0, bitter: 0, fresh: 10 },
    emoji: "🍇",
    description: "Tart and sweet raspberry",
  },
  {
    id: "strawberry",
    name: "Strawberry",
    category: "berry",
    profile: { sweet: 30, sour: 10, tropical: 0, berry: 35, citrus: 0, bitter: 0, fresh: 5 },
    emoji: "🍓",
    description: "Sweet summer strawberry",
  },
  {
    id: "blackberry",
    name: "Blackberry",
    category: "berry",
    profile: { sweet: 15, sour: 15, tropical: 0, berry: 35, citrus: 0, bitter: 5, fresh: 5 },
    emoji: "🫐",
    description: "Deep blackberry flavor",
  },
  {
    id: "acai",
    name: "Acai",
    category: "berry",
    profile: { sweet: 15, sour: 5, tropical: 10, berry: 30, citrus: 0, bitter: 10, fresh: 0 },
    emoji: "🍇",
    description: "Superfood acai berry",
  },

  // Tropical flavors
  {
    id: "mango",
    name: "Mango",
    category: "tropical",
    profile: { sweet: 30, sour: 5, tropical: 40, berry: 0, citrus: 0, bitter: 0, fresh: 5 },
    emoji: "🥭",
    description: "Lush tropical mango",
  },
  {
    id: "pineapple",
    name: "Pineapple",
    category: "tropical",
    profile: { sweet: 25, sour: 15, tropical: 35, berry: 0, citrus: 5, bitter: 0, fresh: 10 },
    emoji: "🍍",
    description: "Sweet and tangy pineapple",
  },
  {
    id: "passion-fruit",
    name: "Passion Fruit",
    category: "tropical",
    profile: { sweet: 20, sour: 20, tropical: 35, berry: 0, citrus: 5, bitter: 5, fresh: 10 },
    emoji: "🍈",
    description: "Exotic passion fruit",
  },
  {
    id: "coconut",
    name: "Coconut",
    category: "tropical",
    profile: { sweet: 20, sour: 0, tropical: 30, berry: 0, citrus: 0, bitter: 0, fresh: 15 },
    emoji: "🥥",
    description: "Creamy coconut",
  },
  {
    id: "guava",
    name: "Guava",
    category: "tropical",
    profile: { sweet: 25, sour: 10, tropical: 35, berry: 5, citrus: 0, bitter: 0, fresh: 5 },
    emoji: "🍈",
    description: "Sweet guava with berry notes",
  },

  // Boost ingredients
  {
    id: "mint",
    name: "Peppermint",
    category: "boost",
    profile: { sweet: 0, sour: 0, tropical: 0, berry: 0, citrus: 0, bitter: 5, fresh: 40 },
    emoji: "🌿",
    description: "Cool peppermint freshness",
  },
  {
    id: "ginger",
    name: "Ginger",
    category: "boost",
    profile: { sweet: 0, sour: 5, tropical: 0, berry: 0, citrus: 0, bitter: 15, fresh: 25 },
    emoji: "🫚",
    description: "Spicy ginger kick",
  },
  {
    id: "green-tea",
    name: "Green Tea",
    category: "boost",
    profile: { sweet: 5, sour: 0, tropical: 0, berry: 0, citrus: 0, bitter: 20, fresh: 20 },
    emoji: "🍵",
    description: "Antioxidant-rich green tea",
  },
  {
    id: "electrolytes",
    name: "Electrolytes",
    category: "boost",
    profile: { sweet: 5, sour: 10, tropical: 0, berry: 0, citrus: 0, bitter: 0, fresh: 20 },
    emoji: "💧",
    description: "Hydration blend",
  },
];

export const flavorAdjectives = [
  "Electric",
  "Neon",
  "Atomic",
  "Turbo",
  "Ultra",
  "Hyper",
  "Mega",
  "Quantum",
  "Cosmic",
  "Infinite",
  "Apex",
  "Prime",
  "Extreme",
  "Total",
  "Absolute",
  "Maximum",
  "Supreme",
  "Ultimate",
  "Power",
  "Thunder",
  "Lightning",
  "Storm",
  "Venom",
  "Toxic",
  "Rogue",
  "Phantom",
  "Shadow",
  "Night",
  "Dawn",
  "Twilight",
];

export const flavorNouns = [
  "Crush",
  "Rush",
  "Surge",
  "Wave",
  "Strike",
  "Blitz",
  "Force",
  "Power",
  "Energy",
  "Charge",
  "Shock",
  "Bolt",
  "Spark",
  "Flame",
  "Fire",
  "Frost",
  "Ice",
  "Storm",
  "Thunder",
  "Lightning",
  "Vortex",
  "Pulse",
  "Burst",
  "Flow",
  "Drift",
  "Ride",
  "Quest",
  "Edge",
  "Zone",
  "Realm",
];
