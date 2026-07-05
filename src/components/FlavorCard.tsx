"use client";

import { useState, useEffect } from "react";
import type { GeneratedFlavor } from "@/lib/flavorGenerator";
import ProfileBar from "./ProfileBar";
import IngredientTag from "./IngredientTag";

interface FlavorCardProps {
  flavor: GeneratedFlavor;
  onGenerate: () => void;
}

export default function FlavorCard({ flavor, onGenerate }: FlavorCardProps) {
  const [isAnimating, setIsAnimating] = useState(true);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    setIsAnimating(true);
    setShowContent(false);

    const timer1 = setTimeout(() => {
      setIsAnimating(false);
      setShowContent(true);
    }, 100);

    return () => clearTimeout(timer1);
  }, [flavor]);

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        className={`relative overflow-hidden rounded-3xl border border-[#76ff03]/30 bg-gradient-to-br from-gray-900 via-gray-900/95 to-gray-800/90 backdrop-blur-xl shadow-[0_0_60px_rgba(118,255,3,0.15)] transition-all duration-500 ${
          showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        {/* Decorative glow */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#76ff03]/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-[#76ff03]/5 rounded-full blur-3xl" />

        <div className="relative p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-block px-4 py-1 mb-4 text-xs font-bold uppercase tracking-widest text-[#76ff03] border border-[#76ff03]/30 rounded-full bg-[#76ff03]/5">
              Monster Energy Flavor Generator
            </div>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-white mb-2">
              {flavor.name}
            </h2>
            <p className="text-gray-400 text-sm italic max-w-md mx-auto">
              {flavor.description}
            </p>
          </div>

          {/* Profile Bar */}
          <div className="mb-8">
            <ProfileBar profile={flavor.profilePercentages} isAnimating={isAnimating} />
          </div>

          {/* Ingredients */}
          <div className="mb-8">
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-3">
              Ingredients ({flavor.ingredients.length})
            </h3>
            <div className="flex flex-wrap gap-2">
              {flavor.ingredients.map((ingredient) => (
                <IngredientTag key={ingredient.id} ingredient={ingredient} />
              ))}
            </div>
          </div>

          {/* Flavor Summary */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            {Object.entries(flavor.profilePercentages)
              .filter(([, v]) => v > 0)
              .slice(0, 3)
              .map(([key, value]) => (
                <div
                  key={key}
                  className="text-center p-4 rounded-xl bg-white/5 border border-white/10"
                >
                  <div className="text-2xl font-black text-[#76ff03]">{value}%</div>
                  <div className="text-xs text-gray-400 uppercase tracking-wider">{key}</div>
                </div>
              ))}
          </div>

          {/* Generate Button */}
          <div className="flex justify-center">
            <button
              onClick={onGenerate}
              className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 text-lg font-black uppercase tracking-wider text-black bg-[#76ff03] rounded-xl transition-all duration-300 hover:bg-[#64dd17] hover:scale-105 hover:shadow-[0_0_40px_rgba(118,255,3,0.5)] active:scale-95"
            >
              <span className="relative z-10 flex items-center gap-3">
                <svg
                  className="w-6 h-6 transition-transform duration-300 group-hover:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
                Generate New Flavor
              </span>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#76ff03] via-[#b2ff59] to-[#76ff03] opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
