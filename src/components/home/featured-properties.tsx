import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PropertyCard } from "@/components/property/property-card";

// Temporary mock data - will be replaced with database queries
const mockProperties = [
  {
    id: "1",
    slug: "geecee-emerald-kharghar",
    title: "GeeCee Emerald",
    area: "Kharghar",
    priceMin: 15100000,
    priceMax: null,
    configurations: [
      { bhk: "2", size: 850, unit: "sqft" as const },
      { bhk: "3", size: 1200, unit: "sqft" as const },
      { bhk: "4", size: 1600, unit: "sqft" as const },
    ],
    primaryImage: "/images/placeholder/property-1.jpg",
    status: "UNDER_CONSTRUCTION" as const,
    possessionYear: 2027,
  },
  {
    id: "2",
    slug: "dwarka-rukmini-kamothe",
    title: "Dwarka Rukmini",
    area: "Kamothe",
    priceMin: 9900000,
    priceMax: null,
    configurations: [{ bhk: "2", size: 850, unit: "sqft" as const }],
    primaryImage: "/images/placeholder/property-2.jpg",
    status: "READY" as const,
    possessionYear: 2024,
  },
  {
    id: "3",
    slug: "tirupati-dhara-kamothe",
    title: "Tirupati Dhara",
    area: "Kamothe",
    priceMin: 11000000,
    priceMax: null,
    configurations: [{ bhk: "2", size: 900, unit: "sqft" as const }],
    primaryImage: "/images/placeholder/property-3.jpg",
    status: "READY" as const,
    possessionYear: 2024,
  },
];

export function FeaturedProperties() {
  return (
    <section className="py-16 md:py-24 bg-neutral-50">
      <div className="container mx-auto px-4">
        {/* New Projects */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-neutral-900 mb-2">
                Featured New Projects
              </h2>
              <p className="text-neutral-600">
                Discover upcoming residential projects in Navi Mumbai
              </p>
            </div>
            <Link href="/listings?type=new">
              <Button variant="outline">View All</Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>

        {/* Resale Properties */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-neutral-900 mb-2">
                Resale Properties
              </h2>
              <p className="text-neutral-600">
                Ready-to-move-in homes at great prices
              </p>
            </div>
            <Link href="/listings?type=resale">
              <Button variant="outline">View All</Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockProperties.slice(1).map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
