"use client";

import { getProfileColor, getProfileLabel } from "@/lib/flavorGenerator";

interface ProfileBarProps {
  profile: Record<string, number>;
  isAnimating?: boolean;
}

export default function ProfileBar({ profile, isAnimating = false }: ProfileBarProps) {
  const entries = Object.entries(profile)
    .filter(([, value]) => value > 0)
    .sort(([, a], [, b]) => b - a);

  if (entries.length === 0) return null;

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400">
        Flavor Profile
      </h3>
      <div className="space-y-2">
        {entries.map(([key, value], index) => (
          <div key={key} className="group">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-semibold text-gray-300">
                {getProfileLabel(key)}
              </span>
              <span
                className="text-xs font-bold"
                style={{ color: getProfileColor(key) }}
              >
                {value}%
              </span>
            </div>
            <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700 ease-out"
                style={{
                  width: `${value}%`,
                  backgroundColor: getProfileColor(key),
                  animationDelay: `${index * 100}ms`,
                  opacity: isAnimating ? 0 : 1,
                  transform: isAnimating ? "scaleX(0)" : "scaleX(1)",
                  transformOrigin: "left",
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
