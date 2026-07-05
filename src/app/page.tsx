"use client";

import { useState, useCallback } from "react";
import { generateFlavor, type GeneratedFlavor } from "@/lib/flavorGenerator";
import FlavorCard from "@/components/FlavorCard";

export default function Home() {
  const [flavor, setFlavor] = useState<GeneratedFlavor | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasGenerated, setHasGenerated] = useState(false);

  const handleGenerate = useCallback(() => {
    setIsGenerating(true);
    setHasGenerated(true);

    // Add a small delay for animation effect
    setTimeout(() => {
      const newFlavor = generateFlavor();
      setFlavor(newFlavor);
      setIsGenerating(false);
    }, 300);
  }, []);

  return (
    <main className="min-h-screen relative">
      {/* Background decorative elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#76ff03]/5 rounded-full blur-[128px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#76ff03]/3 rounded-full blur-[128px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12 md:py-20">
        {/* Header */}
        <header className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 text-sm font-bold uppercase tracking-widest text-[#76ff03] border border-[#76ff03]/30 rounded-full bg-[#76ff03]/5">
            <span className="w-2 h-2 bg-[#76ff03] rounded-full animate-pulse" />
            Flavor Lab
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter mb-4">
            <span className="text-white">Monster</span>
            <span className="text-[#76ff03] neon-text"> Energy</span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-wider text-gray-400 mb-2">
            Flavor Generator
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto">
            Mix unique ingredients to create your own Monster Energy flavor.
            Each combination is one-of-a-kind.
          </p>
        </header>

        {/* Main Content */}
        <section className="mb-12">
          {!hasGenerated ? (
            <div className="flex flex-col items-center justify-center py-20 animate-fade-in-up">
              <div className="relative mb-8">
                <div className="w-32 h-32 rounded-full border-4 border-dashed border-[#76ff03]/30 flex items-center justify-center animate-spin-slow">
                  <svg
                    className="w-12 h-12 text-[#76ff03]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z"
                    />
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Ready to Create?</h3>
              <p className="text-gray-400 mb-8 text-center max-w-md">
                Click the button below to generate a unique Monster Energy flavor combination
              </p>
              <button
                onClick={handleGenerate}
                className="group relative inline-flex items-center justify-center gap-3 px-10 py-5 text-xl font-black uppercase tracking-wider text-black bg-[#76ff03] rounded-xl transition-all duration-300 hover:bg-[#64dd17] hover:scale-105 hover:shadow-[0_0_60px_rgba(118,255,3,0.5)] active:scale-95"
              >
                <svg
                  className="w-7 h-7 transition-transform duration-300 group-hover:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z"
                  />
                </svg>
                Generate First Flavor
              </button>
            </div>
          ) : (
            <div className={`transition-all duration-300 ${isGenerating ? "opacity-50 scale-95" : "opacity-100 scale-100"}`}>
              {flavor && (
                <FlavorCard flavor={flavor} onGenerate={handleGenerate} />
              )}
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className="text-center py-8 border-t border-gray-800">
          <p className="text-gray-600 text-sm">
            Monster Energy Flavor Generator — Random flavor combinations for inspiration
          </p>
          <p className="text-gray-700 text-xs mt-2">
            Not affiliated with Monster Beverage Corporation
          </p>
        </footer>
      </div>
    </main>
  );
}
