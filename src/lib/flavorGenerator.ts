import { ingredients, flavorAdjectives, flavorNouns, type Ingredient } from "./ingredients";

export interface GeneratedFlavor {
  name: string;
  ingredients: Ingredient[];
  profile: {
    sweet: number;
    sour: number;
    tropical: number;
    berry: number;
    citrus: number;
    bitter: number;
    fresh: number;
  };
  profilePercentages: {
    sweet: number;
    sour: number;
    tropical: number;
    berry: number;
    citrus: number;
    bitter: number;
    fresh: number;
  };
  description: string;
}

function getRandomItems<T>(arr: T[], count: number): T[] {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

type ProfileKey = keyof GeneratedFlavor["profile"];

function getDominantProfile(profile: GeneratedFlavor["profile"]): ProfileKey {
  const entries = Object.entries(profile) as [ProfileKey, number][];
  const sorted = entries.sort(([, a], [, b]) => b - a);
  const [top] = sorted[0];
  return top;
}

function generateFlavorName(ingredients: Ingredient[]): string {
  const adj = flavorAdjectives[Math.floor(Math.random() * flavorAdjectives.length)];
  const noun = flavorNouns[Math.floor(Math.random() * flavorNouns.length)];

  const dominantCategory = getDominantCategory(ingredients);
  const categoryEmoji = getCategoryEmoji(dominantCategory);

  return `${adj} ${noun} ${categoryEmoji}`;
}

function getDominantCategory(ingredients: Ingredient[]): string {
  const categoryCount: Record<string, number> = {};
  ingredients.forEach((ing) => {
    categoryCount[ing.category] = (categoryCount[ing.category] || 0) + 1;
  });
  const sorted = Object.entries(categoryCount).sort(([, a], [, b]) => b - a);
  return sorted[0]?.[0] || "flavor";
}

function getCategoryEmoji(category: string): string {
  const emojis: Record<string, string> = {
    base: "⚡",
    flavor: "✨",
    citrus: "🍋",
    berry: "🫐",
    tropical: "🥭",
    boost: "🚀",
  };
  return emojis[category] || "✨";
}

function calculateProfile(ingredients: Ingredient[]): GeneratedFlavor["profile"] {
  const profile = { sweet: 0, sour: 0, tropical: 0, berry: 0, citrus: 0, bitter: 0, fresh: 0 };

  ingredients.forEach((ing) => {
    Object.keys(profile).forEach((key) => {
      const k = key as keyof typeof profile;
      profile[k] += ing.profile[k];
    });
  });

  return profile;
}

function normalizeProfile(profile: GeneratedFlavor["profile"]): GeneratedFlavor["profilePercentages"] {
  const total = Object.values(profile).reduce((a, b) => a + b, 0);
  if (total === 0) {
    return { sweet: 0, sour: 0, tropical: 0, berry: 0, citrus: 0, bitter: 0, fresh: 0 };
  }

  const percentages: GeneratedFlavor["profilePercentages"] = {
    sweet: 0,
    sour: 0,
    tropical: 0,
    berry: 0,
    citrus: 0,
    bitter: 0,
    fresh: 0,
  };

  Object.keys(profile).forEach((key) => {
    const k = key as keyof typeof profile;
    percentages[k] = Math.round((profile[k] / total) * 100);
  });

  return percentages;
}

function generateDescription(
  ingredients: Ingredient[],
  profilePercentages: GeneratedFlavor["profilePercentages"]
): string {
  const dominant = getDominantProfile(
    calculateProfile(ingredients)
  );

  const descriptions: Record<ProfileKey, string[]> = {
    sweet: [
      "A sugar-rush masterpiece that hits the spot",
      "Sweet enough to satisfy any craving",
      "A confectionery dream in a can",
    ],
    sour: [
      "Pucker up for this tangy sensation",
      "A sour punch that wakes up your taste buds",
      "Tangy notes that keep you coming back",
    ],
    tropical: [
      "Escape to paradise with every sip",
      "A tropical vacation in liquid form",
      "Island vibes in a can",
    ],
    berry: [
      "Bursting with fresh berry goodness",
      "A berry lover's ultimate indulgence",
      "Nature's finest berries, concentrated",
    ],
    citrus: [
      "Citrus sunshine in every drop",
      "A citrus explosion that refreshes",
      "Bright and zesty, pure citrus energy",
    ],
    bitter: [
      "Bold and complex with a grown-up edge",
      "A sophisticated bitter twist",
      "For those who dare to go bold",
    ],
    fresh: [
      "Crystal clean with an invigorating finish",
      "Pure refreshment from first sip to last",
      "An icy cool blast of freshness",
    ],
  };

  const options = descriptions[dominant] || descriptions.sweet;
  return options[Math.floor(Math.random() * options.length)];
}

export function generateFlavor(): GeneratedFlavor {
  const ingredientCount = Math.floor(Math.random() * 3) + 3; // 3-5 ingredients
  const selectedIngredients = getRandomItems(ingredients, ingredientCount);

  const profile = calculateProfile(selectedIngredients);
  const profilePercentages = normalizeProfile(profile);
  const name = generateFlavorName(selectedIngredients);
  const description = generateDescription(selectedIngredients, profilePercentages);

  return {
    name,
    ingredients: selectedIngredients,
    profile,
    profilePercentages,
    description,
  };
}

export function getProfileLabel(key: string): string {
  const labels: Record<string, string> = {
    sweet: "Sweet",
    sour: "Sour",
    tropical: "Tropical",
    berry: "Berry",
    citrus: "Citrus",
    bitter: "Bitter",
    fresh: "Fresh",
  };
  return labels[key] || key;
}

export function getProfileColor(key: string): string {
  const colors: Record<string, string> = {
    sweet: "#ff6b9d",
    sour: "#c4ff47",
    tropical: "#ffa726",
    berry: "#ab47bc",
    citrus: "#ffeb3b",
    bitter: "#78909c",
    fresh: "#26c6da",
  };
  return colors[key] || "#76ff03";
}
