import { HeaderRefined } from "@/components/layout/header-refined";
import { FooterRefined } from "@/components/layout/footer-refined";
import { HeroRefined } from "@/components/home/hero-refined";
import { PropertyCardLuxury } from "@/components/property/property-card-luxury";
import { ChatWidget } from "@/components/chat/chat-widget";
import Link from "next/link";
import Image from "next/image";

// Properties with real Unsplash images
const featuredProperties = [
  {
    id: '1',
    slug: 'geecee-emerald-kamothe',
    title: 'GeeCee Emerald',
    area: 'Kamothe',
    priceMin: 5500000,
    priceMax: 7000000,
    configurations: ['1 BHK', '2 BHK'],
    status: 'READY',
    featured: true,
    images: [{ url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop', alt: 'GeeCee Emerald' }],
  },
  {
    id: '2',
    slug: 'dwarka-rukmini-kamothe',
    title: 'Dwarka Rukmini',
    area: 'Kamothe',
    priceMin: 6000000,
    priceMax: 7500000,
    configurations: ['1 BHK', '2 BHK'],
    status: 'READY',
    images: [{ url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop', alt: 'Dwarka Rukmini' }],
  },
  {
    id: '3',
    slug: 'tirupati-dhara-kamothe',
    title: 'Tirupati Dhara',
    area: 'Kamothe',
    priceMin: 5800000,
    priceMax: 7200000,
    configurations: ['1 BHK', '2 BHK'],
    status: 'READY',
    images: [{ url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop', alt: 'Tirupati Dhara' }],
  },
  {
    id: '4',
    slug: 'prem-pride-kharghar',
    title: 'Prem Pride',
    area: 'Kharghar',
    priceMin: 10800000,
    priceMax: 11600000,
    configurations: ['2 BHK'],
    status: 'UNDER_CONSTRUCTION',
    images: [{ url: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop', alt: 'Prem Pride' }],
  },
  {
    id: '5',
    slug: 'tricity-luxuria-panvel',
    title: 'Tricity Luxuria',
    area: 'Panvel',
    priceMin: 6500000,
    priceMax: 8500000,
    configurations: ['1 BHK', '2 BHK', '3 BHK'],
    status: 'UNDER_CONSTRUCTION',
    images: [{ url: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=600&fit=crop', alt: 'Tricity Luxuria' }],
  },
  {
    id: '6',
    slug: 'paradise-residency-ulwe',
    title: 'Paradise Residency',
    area: 'Ulwe',
    priceMin: 4500000,
    priceMax: 6000000,
    configurations: ['1 BHK', '2 BHK'],
    status: 'READY',
    images: [{ url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop', alt: 'Paradise Residency' }],
  },
];

export default function HomePage() {
  return (
    <>
      <HeaderRefined />
      
      <main id="main-content">
        {/* Hero Section */}
        <HeroRefined />

        {/* Featured Properties Section */}
        <section id="properties" className="section-container bg-white">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-neutral-900">
              Featured Properties
            </h2>
            <p className="text-lg text-neutral-700 leading-relaxed font-medium">
              Handpicked premium properties across Navi Mumbai's prime locations. Each property is personally verified and RERA certified.
            </p>
          </div>

          {/* Property Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property) => (
              <PropertyCardLuxury
                key={property.id}
                property={property}
              />
            ))}
          </div>

          {/* View All Link */}
          <div className="text-center mt-16">
            <Link
              href="/listings"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-primary-600 text-primary-700 font-medium rounded-full hover:bg-primary-50 transition-all duration-300"
            >
              View All Properties
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </section>

        {/* Areas Section */}
        <section className="py-20 bg-gradient-to-br from-primary-50 to-accent-50">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-neutral-900">
                Popular Locations
              </h2>
              <p className="text-lg text-neutral-700 max-w-2xl mx-auto font-medium">
                Explore properties in Navi Mumbai's most sought-after neighborhoods
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { name: 'Kamothe', count: '150+', image: 'https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?w=400&h=300&fit=crop' },
                { name: 'Kharghar', count: '120+', image: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=400&h=300&fit=crop' },
                { name: 'Panvel', count: '100+', image: 'https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?w=400&h=300&fit=crop' },
                { name: 'Ulwe', count: '80+', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=300&fit=crop' },
              ].map((location) => (
                <Link
                  key={location.name}
                  href={`/listings?area=${location.name}`}
                  className="group relative overflow-hidden rounded-2xl aspect-[4/3]"
                >
                  <Image
                    src={location.image}
                    alt={location.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-neutral-900/40 to-transparent" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                    <h3 className="font-serif text-2xl md:text-3xl font-bold mb-2">{location.name}</h3>
                    <p className="text-sm text-white/80">{location.count} Properties</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="section-container bg-white">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-neutral-900">
              Why Choose Us
            </h2>
            <p className="text-lg text-neutral-700 max-w-2xl mx-auto font-medium">
              Your trusted partner for premium real estate in Navi Mumbai
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-primary-50 to-transparent hover:shadow-lg transition-shadow duration-300">
              <div className="w-16 h-16 bg-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl md:text-2xl font-semibold mb-4 text-neutral-900">Verified Listings</h3>
              <p className="text-neutral-600 leading-relaxed">
                Every property is RERA certified and personally verified by our expert team for authenticity.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-accent-50 to-transparent hover:shadow-lg transition-shadow duration-300">
              <div className="w-16 h-16 bg-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl md:text-2xl font-semibold mb-4 text-neutral-900">24x7 AI Assistant</h3>
              <p className="text-neutral-600 leading-relaxed">
                Get instant answers to your property queries anytime with our intelligent AI-powered assistant.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-primary-50 to-transparent hover:shadow-lg transition-shadow duration-300">
              <div className="w-16 h-16 bg-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl md:text-2xl font-semibold mb-4 text-neutral-900">Expert Guidance</h3>
              <p className="text-neutral-600 leading-relaxed">
                15+ years of experience guiding clients through every step of their property journey.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-primary-700 to-primary-600">
          <div className="max-w-4xl mx-auto px-6 md:px-12 text-center text-white">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
              Ready to Find Your Dream Home?
            </h2>
            <p className="text-xl mb-10 text-white/90">
              Let our expert team help you discover the perfect property in Navi Mumbai
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/listings"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary-700 font-medium rounded-full hover:bg-neutral-50 transition-all duration-300 shadow-lg"
              >
                Browse Properties
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <a
                href="tel:+919768768795"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white text-white font-medium rounded-full hover:bg-white/10 transition-all duration-300"
              >
                Call Now
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </a>
            </div>
          </div>
        </section>
      </main>

      <FooterRefined />
      <ChatWidget />
    </>
  );
}
