import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type PropertyConfiguration = {
  bhk: string;
  size: number;
  unit: "sqft" | "sqm";
};

type PropertyStatus = "READY" | "UNDER_CONSTRUCTION";

interface PropertyCardProps {
  property: {
    id: string;
    slug: string;
    title: string;
    area: string;
    priceMin: number;
    priceMax?: number | null;
    configurations: PropertyConfiguration[];
    primaryImage?: string;
    status: PropertyStatus;
    possessionYear?: number;
  };
}

export function PropertyCard({ property }: PropertyCardProps) {
  const formatPrice = (price: number) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(2)} Cr`;
    }
    return `₹${(price / 100000).toFixed(2)} Lakh`;
  };

  const bhkList = property.configurations
    .map((config) => `${config.bhk} BHK`)
    .join(", ");

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg">
      <Link href={`/property/${property.slug}`}>
        <div className="relative aspect-[4/3] overflow-hidden bg-neutral-200">
          <Image
            src={property.primaryImage || "/images/placeholder/property-1.jpg"}
            alt={property.title}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute top-4 left-4">
            <Badge
              variant={property.status === "READY" ? "success" : "warning"}
            >
              {property.status === "READY"
                ? "Ready to Move"
                : "Under Construction"}
            </Badge>
          </div>
        </div>

        <CardContent className="p-6">
          <h3 className="font-serif text-xl font-semibold text-neutral-900 mb-1">
            {property.title}
          </h3>
          <p className="text-sm text-neutral-600 mb-3">📍 {property.area}</p>

          <div className="mb-4">
            <p className="text-2xl font-bold text-primary-700">
              {property.priceMax
                ? `${formatPrice(property.priceMin)} - ${formatPrice(
                    property.priceMax
                  )}`
                : `From ${formatPrice(property.priceMin)}`}
            </p>
            <p className="text-sm text-neutral-600">{bhkList}</p>
          </div>

          {property.possessionYear && (
            <p className="text-sm text-neutral-600 mb-4">
              Possession: {property.possessionYear}
            </p>
          )}

          <Button variant="outline" className="w-full">
            View Details
          </Button>
        </CardContent>
      </Link>
    </Card>
  );
}
