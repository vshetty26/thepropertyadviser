"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { AREAS, BHK_OPTIONS, BUDGET_RANGES } from "@/config/constants";

export function Hero() {
  const router = useRouter();
  const [area, setArea] = useState("");
  const [propertyType, setPropertyType] = useState("new");
  const [bhk, setBhk] = useState<string[]>([]);
  const [budgetRange, setBudgetRange] = useState("");

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (area) params.set("area", area);
    if (propertyType) params.set("type", propertyType);
    if (bhk.length > 0) params.set("bhk", bhk.join(","));
    if (budgetRange) {
      const range = BUDGET_RANGES.find((r) => r.label === budgetRange);
      if (range) {
        params.set("budgetMin", range.min.toString());
        if (range.max) params.set("budgetMax", range.max.toString());
      }
    }
    router.push(`/listings?${params.toString()}`);
  };

  const toggleBhk = (value: string) => {
    setBhk((prev) =>
      prev.includes(value) ? prev.filter((b) => b !== value) : [...prev, value]
    );
  };

  return (
    <section className="relative bg-gradient-to-br from-primary-700 to-primary-900 text-white">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center mb-8">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-balance">
            Find Your Dream Home in Navi Mumbai
          </h1>
          <p className="text-lg md:text-xl text-primary-100 mb-8">
            New projects, resale properties, and rentals with expert guidance. Available 24x7 to assist you.
          </p>
        </div>

        {/* Search Form */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-xl p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {/* Location */}
            <div>
              <label
                htmlFor="location"
                className="block text-sm font-medium text-neutral-700 mb-2"
              >
                Location
              </label>
              <Select
                id="location"
                value={area}
                onChange={(e) => setArea(e.target.value)}
              >
                <option value="">All Areas</option>
                {AREAS.map((area) => (
                  <option key={area} value={area.toLowerCase()}>
                    {area}
                  </option>
                ))}
              </Select>
            </div>

            {/* Property Type */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">
                Property Type
              </label>
              <div className="flex gap-2">
                {["new", "resale", "rental"].map((type) => (
                  <button
                    key={type}
                    onClick={() => setPropertyType(type)}
                    className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      propertyType === type
                        ? "bg-primary-700 text-white"
                        : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                    }`}
                  >
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* BHK */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">
                BHK
              </label>
              <div className="flex flex-wrap gap-2">
                {BHK_OPTIONS.map((option) => (
                  <button
                    key={option}
                    onClick={() => toggleBhk(option)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      bhk.includes(option)
                        ? "bg-primary-700 text-white"
                        : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                    }`}
                  >
                    {option} BHK
                  </button>
                ))}
              </div>
            </div>

            {/* Budget */}
            <div>
              <label
                htmlFor="budget"
                className="block text-sm font-medium text-neutral-700 mb-2"
              >
                Budget
              </label>
              <Select
                id="budget"
                value={budgetRange}
                onChange={(e) => setBudgetRange(e.target.value)}
              >
                <option value="">Any Budget</option>
                {BUDGET_RANGES.map((range) => (
                  <option key={range.label} value={range.label}>
                    {range.label}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <Button
            onClick={handleSearch}
            variant="accent"
            size="lg"
            className="w-full md:w-auto md:px-12"
          >
            Search Properties
          </Button>
        </div>
      </div>
    </section>
  );
}
