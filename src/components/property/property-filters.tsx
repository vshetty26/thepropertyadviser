"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { AREAS, BHK_OPTIONS, BUDGET_RANGES } from "@/config/constants";

export function PropertyFilters() {
  const [selectedAreas, setSelectedAreas] = useState<string[]>([]);
  const [selectedBhk, setSelectedBhk] = useState<string[]>([]);
  const [propertyType, setPropertyType] = useState<string>("");
  const [status, setStatus] = useState<string>("");

  const toggleArea = (area: string) => {
    setSelectedAreas((prev) =>
      prev.includes(area) ? prev.filter((a) => a !== area) : [...prev, area]
    );
  };

  const toggleBhk = (bhk: string) => {
    setSelectedBhk((prev) =>
      prev.includes(bhk) ? prev.filter((b) => b !== bhk) : [...prev, bhk]
    );
  };

  const handleReset = () => {
    setSelectedAreas([]);
    setSelectedBhk([]);
    setPropertyType("");
    setStatus("");
  };

  return (
    <div className="bg-white rounded-lg border border-neutral-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-semibold text-lg">Filters</h3>
        <Button variant="ghost" size="sm" onClick={handleReset}>
          Reset
        </Button>
      </div>

      {/* Area */}
      <div className="mb-6">
        <Label className="mb-3 block font-semibold">Area</Label>
        <div className="space-y-2">
          {AREAS.map((area) => (
            <label key={area} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedAreas.includes(area)}
                onChange={() => toggleArea(area)}
                className="w-4 h-4 text-primary-700 border-neutral-300 rounded focus:ring-2 focus:ring-accent-500"
              />
              <span className="text-sm">{area}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Property Type */}
      <div className="mb-6">
        <Label className="mb-3 block font-semibold">Property Type</Label>
        <div className="space-y-2">
          {["New Project", "Resale", "Rental", "Commercial"].map((type) => (
            <label key={type} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="propertyType"
                checked={propertyType === type}
                onChange={() => setPropertyType(type)}
                className="w-4 h-4 text-primary-700 border-neutral-300 focus:ring-2 focus:ring-accent-500"
              />
              <span className="text-sm">{type}</span>
            </label>
          ))}
        </div>
      </div>

      {/* BHK */}
      <div className="mb-6">
        <Label className="mb-3 block font-semibold">BHK</Label>
        <div className="flex flex-wrap gap-2">
          {BHK_OPTIONS.map((bhk) => (
            <button
              key={bhk}
              onClick={() => toggleBhk(bhk)}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                selectedBhk.includes(bhk)
                  ? "bg-primary-700 text-white"
                  : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
              }`}
            >
              {bhk}
            </button>
          ))}
        </div>
      </div>

      {/* Budget */}
      <div className="mb-6">
        <Label className="mb-3 block font-semibold">Budget Range</Label>
        <div className="space-y-2">
          {BUDGET_RANGES.slice(0, 4).map((range) => (
            <label key={range.label} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="budget"
                className="w-4 h-4 text-primary-700 border-neutral-300 focus:ring-2 focus:ring-accent-500"
              />
              <span className="text-sm">{range.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Status */}
      <div className="mb-6">
        <Label className="mb-3 block font-semibold">Status</Label>
        <div className="space-y-2">
          {["Ready to Move", "Under Construction"].map((s) => (
            <label key={s} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="status"
                checked={status === s}
                onChange={() => setStatus(s)}
                className="w-4 h-4 text-primary-700 border-neutral-300 focus:ring-2 focus:ring-accent-500"
              />
              <span className="text-sm">{s}</span>
            </label>
          ))}
        </div>
      </div>

      <Button className="w-full">Apply Filters</Button>
    </div>
  );
}
