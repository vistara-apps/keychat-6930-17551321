"use client";

import { useState } from "react";

export function MarketplaceFilter() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState("all");

  const filters = [
    { id: "all", label: "All Keys" },
    { id: "trending", label: "Trending" },
    { id: "new", label: "New" },
    { id: "low-price", label: "Low Price" },
    { id: "high-price", label: "High Price" },
  ];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-3 py-2 bg-surface border border-gray-300 rounded-md text-sm hover:bg-gray-50 transition-colors"
      >
        <span>{filters.find(f => f.id === selectedFilter)?.label}</span>
        <svg
          className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-surface border border-gray-200 rounded-md shadow-lg z-10 animate-fade-in">
          <div className="py-1">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => {
                  setSelectedFilter(filter.id);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${
                  selectedFilter === filter.id ? "text-primary bg-primary/5" : "text-text"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
