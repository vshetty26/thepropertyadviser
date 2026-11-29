import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PropertyCard } from "@/components/property/property-card";
import { PropertyFilters } from "@/components/property/property-filters";

// Mock data - will be replaced with database query
const mockProperties = [
  {
    id: "1",
    slug: "geecee-emerald-kharghar",
    title: "GeeCee Emerald",
    area: "Kharghar",
    priceMin: 15100000,
    priceMax: 25000000,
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

export default function ListingsPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="min-h-screen bg-neutral-50">
        <div className="container mx-auto px-4 py-8">
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-neutral-900 mb-6">
            Properties in Navi Mumbai & Panvel
          </h1>

          <div className="lg:grid lg:grid-cols-[280px_1fr] lg:gap-8">
            {/* Filters Sidebar (Desktop) */}
            <aside className="hidden lg:block">
              <PropertyFilters />
            </aside>

            {/* Property Grid */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <p className="text-neutral-600">
                  {mockProperties.length} properties found
                </p>
                <select className="px-4 py-2 border border-neutral-300 rounded-md text-sm">
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest First</option>
                  <option>Possession Date</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {mockProperties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>

              {/* Pagination placeholder */}
              <div className="mt-8 flex justify-center">
                <p className="text-neutral-600 text-sm">Page 1 of 1</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
