"use client";

import type { Ingredient } from "@/lib/ingredients";

interface IngredientTagProps {
  ingredient: Ingredient;
}

const categoryColors: Record<string, string> = {
  base: "border-green-500/50 bg-green-500/10 text-green-400",
  flavor: "border-purple-500/50 bg-purple-500/10 text-purple-400",
  citrus: "border-yellow-500/50 bg-yellow-500/10 text-yellow-400",
  berry: "border-pink-500/50 bg-pink-500/10 text-pink-400",
  tropical: "border-orange-500/50 bg-orange-500/10 text-orange-400",
  boost: "border-cyan-500/50 bg-cyan-500/10 text-cyan-400",
};

export default function IngredientTag({ ingredient }: IngredientTagProps) {
  const colorClass = categoryColors[ingredient.category] || categoryColors.base;

  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg border ${colorClass} backdrop-blur-sm transition-all duration-200 hover:scale-105`}
    >
      <span className="text-lg">{ingredient.emoji}</span>
      <div className="flex flex-col">
        <span className="text-sm font-bold leading-tight">{ingredient.name}</span>
        <span className="text-[10px] opacity-70 leading-tight">{ingredient.description}</span>
      </div>
    </div>
  );
}
