import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { siteConfig } from "@/config/site";

// Mock data - will be replaced with database query
const mockProperty = {
  slug: "geecee-emerald-kharghar",
  title: "GeeCee Emerald",
  area: "Kharghar",
  description:
    "Premium residential project in Kharghar with world-class amenities. Modern architecture and spacious layouts perfect for families. Located in a prime area with excellent connectivity to schools, hospitals, and shopping centers.",
  priceMin: 15100000,
  priceMax: 25000000,
  status: "UNDER_CONSTRUCTION" as const,
  possessionYear: 2027,
  mahaReraNumber: "P52100012345",
  configurations: [
    { bhk: "2", size: 850, unit: "sqft" as const, price: 15100000 },
    { bhk: "3", size: 1200, unit: "sqft" as const, price: 19500000 },
    { bhk: "4", size: 1600, unit: "sqft" as const, price: 25000000 },
  ],
  amenities: [
    "Swimming Pool",
    "Gym",
    "Clubhouse",
    "Garden",
    "Children's Play Area",
    "24x7 Security",
    "Parking",
    "Power Backup",
  ],
  images: [
    "/images/placeholder/property-1.jpg",
    "/images/placeholder/property-2.jpg",
    "/images/placeholder/property-3.jpg",
  ],
};

export default function PropertyDetailPage() {
  const formatPrice = (price: number) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(2)} Cr`;
    }
    return `₹${(price / 100000).toFixed(2)} Lakh`;
  };

  return (
    <>
      <Header />
      <main id="main-content" className="min-h-screen bg-neutral-50">
        <div className="container mx-auto px-4 py-8">
          <div className="lg:grid lg:grid-cols-[1fr_320px] lg:gap-8">
            {/* Main Content */}
            <div>
              {/* Image Gallery */}
              <div className="mb-8">
                <div className="relative aspect-[16/9] rounded-lg overflow-hidden bg-neutral-200 mb-4">
                  <Image
                    src={mockProperty.images[0]}
                    alt={mockProperty.title}
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute top-4 left-4">
                    <Badge
                      variant={
                        mockProperty.status === "READY" ? "success" : "warning"
                      }
                    >
                      {mockProperty.status === "READY"
                        ? "Ready to Move"
                        : "Under Construction"}
                    </Badge>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {mockProperty.images.slice(1).map((img, idx) => (
                    <div
                      key={idx}
                      className="relative aspect-[4/3] rounded-lg overflow-hidden bg-neutral-200"
                    >
                      <Image src={img} alt="" fill className="object-cover" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Property Info */}
              <div className="mb-8">
                <h1 className="font-serif text-3xl md:text-4xl font-bold text-neutral-900 mb-2">
                  {mockProperty.title}
                </h1>
                <p className="text-lg text-neutral-600 mb-4">
                  📍 {mockProperty.area}
                </p>

                <div className="flex items-center gap-4 mb-6">
                  <div>
                    <p className="text-3xl font-bold text-primary-700">
                      {formatPrice(mockProperty.priceMin)} -{" "}
                      {formatPrice(mockProperty.priceMax!)}
                    </p>
                    <p className="text-sm text-neutral-600">Starting Price</p>
                  </div>
                </div>

                <p className="text-neutral-700 leading-relaxed mb-6">
                  {mockProperty.description}
                </p>

                {mockProperty.mahaReraNumber && (
                  <p className="text-sm text-neutral-600">
                    <strong>MahaRERA:</strong> {mockProperty.mahaReraNumber}
                  </p>
                )}
              </div>

              {/* Configurations */}
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle>Available Configurations</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockProperty.configurations.map((config) => (
                      <div
                        key={config.bhk}
                        className="flex items-center justify-between p-4 bg-neutral-50 rounded-lg"
                      >
                        <div>
                          <p className="font-semibold">{config.bhk} BHK</p>
                          <p className="text-sm text-neutral-600">
                            {config.size} {config.unit}
                          </p>
                        </div>
                        <p className="font-bold text-primary-700">
                          {formatPrice(config.price)}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Amenities */}
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle>Amenities</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {mockProperty.amenities.map((amenity) => (
                      <div key={amenity} className="flex items-center space-x-2">
                        <span className="text-accent-500">✓</span>
                        <span className="text-sm">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Possession */}
              <Card>
                <CardHeader>
                  <CardTitle>Possession</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg">
                    Expected by: <strong>{mockProperty.possessionYear}</strong>
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Sticky Enquiry Panel (Desktop) */}
            <aside className="hidden lg:block">
              <div className="sticky top-24">
                <Card>
                  <CardHeader>
                    <CardTitle>Interested?</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button className="w-full" variant="accent">
                      Book Site Visit
                    </Button>
                    <a
                      href={siteConfig.social.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button className="w-full" variant="outline">
                        WhatsApp Us
                      </Button>
                    </a>
                    <Button className="w-full" variant="ghost">
                      Ask the Assistant
                    </Button>
                    <div className="pt-4 border-t border-neutral-200">
                      <p className="text-sm text-neutral-600 mb-2">
                        Call us directly
                      </p>
                      <a
                        href={`tel:${siteConfig.phone}`}
                        className="text-primary-700 font-semibold hover:underline"
                      >
                        {siteConfig.phoneDisplay}
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </aside>
          </div>
        </div>

        {/* Sticky Bottom Bar (Mobile) */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200 p-4 shadow-lg z-40">
          <div className="grid grid-cols-3 gap-2">
            <a href={`tel:${siteConfig.phone}`}>
              <Button variant="outline" className="w-full">
                📞 Call
              </Button>
            </a>
            <a
              href={siteConfig.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="accent" className="w-full">
                💬 WhatsApp
              </Button>
            </a>
            <Button variant="default" className="w-full">
              🏠 Visit
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
