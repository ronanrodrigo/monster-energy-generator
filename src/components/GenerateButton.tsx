"use client";

interface GenerateButtonProps {
  onClick: () => void;
  isLoading?: boolean;
}

export default function GenerateButton({ onClick, isLoading = false }: GenerateButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={isLoading}
      className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 text-lg font-black uppercase tracking-wider text-black bg-[#76ff03] rounded-xl transition-all duration-300 hover:bg-[#64dd17] hover:scale-105 hover:shadow-[0_0_40px_rgba(118,255,3,0.5)] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
    >
      <span className="relative z-10 flex items-center gap-3">
        {isLoading ? (
          <>
            <svg
              className="animate-spin h-5 w-5"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Generating...
          </>
        ) : (
          <>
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
          </>
        )}
      </span>
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#76ff03] via-[#b2ff59] to-[#76ff03] opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl" />
    </button>
  );
}
