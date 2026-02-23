"use client";

import React, { useState, useRef, useEffect } from "react";
import { PlaneTakeoff, X } from "lucide-react";
import { INDIAN_AIRPORTS, Airport } from "@/lib/airports";

interface AirportSelectProps {
  value: string;             // IATA code
  onChange: (code: string) => void;
  label?: string;
  placeholder?: string;
  accentColor?: "orange" | "blue"; // match modal theme
  excludeCode?: string;      // prevent selecting same as destination
}

export default function AirportSelect({
  value,
  onChange,
  label = "Leaving From",
  placeholder = "Search city or airport code…",
  accentColor = "orange",
  excludeCode,
}: AirportSelectProps) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const ring = accentColor === "blue"
    ? "focus:ring-blue-500 focus:border-blue-500"
    : "focus:ring-orange-500 focus:border-orange-500";

  const icon = accentColor === "blue" ? "text-blue-600" : "text-orange-500";
  const highlight = accentColor === "blue" ? "bg-blue-50 text-blue-900" : "bg-orange-50 text-orange-900";

  // Derive display string from selected code
  const selected = INDIAN_AIRPORTS.find(a => a.code === value);

  const filtered = INDIAN_AIRPORTS.filter(a => {
    if (excludeCode && a.code === excludeCode) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      a.code.toLowerCase().includes(q) ||
      a.city.toLowerCase().includes(q) ||
      a.name.toLowerCase().includes(q) ||
      a.state.toLowerCase().includes(q)
    );
  }).slice(0, 8);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery("");
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleSelect = (airport: Airport) => {
    onChange(airport.code);
    setQuery("");
    setOpen(false);
  };

  const handleClear = () => {
    onChange("");
    setQuery("");
  };

  return (
    <div ref={containerRef} className="relative">
      {label && (
        <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
          <PlaneTakeoff size={16} className={icon} />
          {label}
        </label>
      )}

      {/* Trigger input */}
      <div
        className={`flex items-center gap-2 w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 
          focus-within:ring-2 ${ring} transition-all cursor-text`}
        onClick={() => { setOpen(true); }}
      >
        {/* Airport code badge */}
        {selected && !open && (
          <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${highlight} shrink-0`}>
            {selected.code}
          </span>
        )}

        <input
          type="text"
          className="flex-1 bg-transparent outline-none text-sm text-gray-800 placeholder-gray-400"
          placeholder={selected && !open ? `${selected.city} — ${selected.name}` : placeholder}
          value={open ? query : ""}
          onChange={e => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
        />

        {/* Clear button */}
        {value && (
          <button
            type="button"
            onClick={e => { e.stopPropagation(); handleClear(); }}
            className="text-gray-400 hover:text-gray-600 shrink-0"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Dropdown */}
      {open && (
        <div className="absolute z-50 left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden max-h-64 overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="px-4 py-3 text-sm text-gray-400">No airports found</div>
          ) : (
            filtered.map(airport => (
              <button
                key={airport.code}
                type="button"
                onMouseDown={e => e.preventDefault()} // prevent blur before click
                onClick={() => handleSelect(airport)}
                className="w-full text-left px-4 py-3 hover:bg-orange-50 flex items-center gap-3 transition-colors border-b border-gray-50 last:border-0"
              >
                <span className={`text-xs font-bold px-2 py-0.5 rounded-md shrink-0 ${highlight}`}>
                  {airport.code}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-gray-800 truncate">{airport.city}</p>
                  <p className="text-xs text-gray-400 truncate">{airport.name} · {airport.state}</p>
                </div>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}
