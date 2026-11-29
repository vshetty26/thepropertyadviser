import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { prisma } from "@/lib/db";
import Link from "next/link";

export default async function AdminPropertiesPage() {
  const properties = await prisma.property.findMany({
    select: {
      id: true,
      slug: true,
      title: true,
      area: true,
      priceMin: true,
      priceMax: true,
      propertyType: true,
      status: true,
      verified: true,
      featured: true,
      createdAt: true,
    },
    orderBy: { createdAt: "desc" },
  });

  const formatPrice = (price: number) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(2)} Cr`;
    }
    return `₹${(price / 100000).toFixed(2)} Lakh`;
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-serif text-3xl font-bold text-neutral-900">
          Properties
        </h1>
        <div className="text-sm text-neutral-600">
          {properties.length} total properties
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Properties</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-neutral-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-700">
                    Title
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-700">
                    Area
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-700">
                    Price
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-700">
                    Type
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-700">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-700">
                    Verified
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-700">
                    Featured
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-700">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {properties.map((property) => (
                  <tr
                    key={property.id}
                    className="border-b border-neutral-100 hover:bg-neutral-50"
                  >
                    <td className="py-3 px-4 text-sm font-medium">
                      {property.title}
                    </td>
                    <td className="py-3 px-4 text-sm">{property.area}</td>
                    <td className="py-3 px-4 text-sm">
                      {formatPrice(property.priceMin)}
                      {property.priceMax && ` - ${formatPrice(property.priceMax)}`}
                    </td>
                    <td className="py-3 px-4 text-sm">
                      {property.propertyType.replace(/_/g, " ")}
                    </td>
                    <td className="py-3 px-4 text-sm">
                      <span
                        className={`inline-block px-2 py-1 rounded text-xs font-semibold ${
                          property.status === "READY"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {property.status === "READY"
                          ? "Ready"
                          : "Under Construction"}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm">
                      {property.verified ? "✓" : "—"}
                    </td>
                    <td className="py-3 px-4 text-sm">
                      {property.featured ? "⭐" : "—"}
                    </td>
                    <td className="py-3 px-4 text-sm">
                      <Link
                        href={`/property/${property.slug}`}
                        className="text-primary-700 hover:underline"
                        target="_blank"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
