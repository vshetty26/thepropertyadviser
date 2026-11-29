import { HeaderLuxury } from "@/components/layout/header-luxury";
import { Footer } from "@/components/layout/footer";
import { HeroLuxury } from "@/components/home/hero-luxury";
import { PropertyCardLuxury } from "@/components/property/property-card-luxury";
import { ChatWidget } from "@/components/chat/chat-widget";
import Link from "next/link";

// Mock data for featured properties
const mockProperties = [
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
    images: [{ url: '/images/placeholder/property-1.jpg', alt: 'GeeCee Emerald' }],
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
    images: [{ url: '/images/placeholder/property-2.jpg', alt: 'Dwarka Rukmini' }],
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
    images: [{ url: '/images/placeholder/property-3.jpg', alt: 'Tirupati Dhara' }],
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
    images: [{ url: '/images/placeholder/property-4.jpg', alt: 'Prem Pride' }],
  },
];

export default function LuxuryHomePage() {
  return (
    <>
      <HeaderLuxury />
      
      <main id="main-content">
        {/* Hero Section */}
        <HeroLuxury />

        {/* Featured Properties Section */}
        <section id="properties" className="section-container">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="font-serif text-5xl md:text-6xl mb-6">Our Properties</h2>
            <p className="text-xl text-neutral-600 leading-relaxed">
              A curated collection of premium residential properties across Navi Mumbai's most sought-after locations.
            </p>
          </div>

          {/* Property Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockProperties.map((property, index) => (
              <PropertyCardLuxury
                key={property.id}
                property={property}
                variant={index === 0 ? 'featured' : 'default'}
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
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="bg-luxury-gradient py-24">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="text-center mb-16">
              <h2 className="font-serif text-5xl md:text-6xl mb-6">Why Choose Us</h2>
              <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
                Experience excellence in real estate with our trusted expertise and personalized service.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="luxury-card p-8 text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl mb-4">Verified Listings</h3>
                <p className="text-neutral-600 leading-relaxed">
                  Every property is RERA certified and personally verified by our expert team.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="luxury-card p-8 text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl mb-4">24x7 AI Assistant</h3>
                <p className="text-neutral-600 leading-relaxed">
                  Get instant answers to your property queries anytime with our intelligent assistant.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="luxury-card p-8 text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl mb-4">Expert Guidance</h3>
                <p className="text-neutral-600 leading-relaxed">
                  Our experienced consultants guide you through every step of your property journey.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-container">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-700 via-primary-600 to-primary-500 p-12 md:p-16 text-center text-white shadow-2xl">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

            <div className="relative z-10">
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6">
                Ready to Find Your Dream Home?
              </h2>
              <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto text-white/90">
                Let our expert team help you discover the perfect property in Navi Mumbai.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/listings"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary-700 font-medium rounded-full hover:bg-neutral-50 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                >
                  Explore Properties
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white text-white font-medium rounded-full hover:bg-white/10 transition-all duration-300"
                >
                  Contact Us
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <ChatWidget />
    </>
  );
}
