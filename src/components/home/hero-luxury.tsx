'use client';

/**
 * Luxury Hero Section
 * 
 * Premium design with organic shapes, elegant typography,
 * and sophisticated imagery inspired by high-end real estate showcases.
 */

import Link from 'next/link';
import Image from 'next/image';

export function HeroLuxury() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-luxury-gradient">
      {/* Organic background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-96 h-96 bg-primary-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-accent-200/30 rounded-full blur-3xl" />
      </div>

      <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Hero Content */}
          <div className="animate-fade-in-up">
            <div className="mb-8">
              <span className="inline-block px-6 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium tracking-wide uppercase">
                Your Trusted Property Partner
              </span>
            </div>

            <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl leading-tight mb-8 text-balance">
              Discover Your
              <br />
              <span className="text-gradient">Dream Home</span>
              <br />
              in Navi Mumbai
            </h1>

            <p className="text-xl md:text-2xl text-neutral-600 leading-relaxed mb-12 max-w-2xl">
              Experience premium real estate with our curated collection of new projects and resale properties across Kharghar, Kamothe, and Panvel.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/listings"
                className="btn-primary inline-flex items-center justify-center gap-2"
              >
                Explore Properties
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>

              <Link
                href="#properties"
                className="btn-outline inline-flex items-center justify-center gap-2"
              >
                View Collection
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-16 pt-16 border-t border-neutral-200">
              <div>
                <div className="text-4xl font-serif font-bold text-primary-700 mb-2">500+</div>
                <div className="text-sm text-neutral-600 uppercase tracking-wide">Properties Listed</div>
              </div>
              <div>
                <div className="text-4xl font-serif font-bold text-primary-700 mb-2">98%</div>
                <div className="text-sm text-neutral-600 uppercase tracking-wide">Client Satisfaction</div>
              </div>
              <div>
                <div className="text-4xl font-serif font-bold text-primary-700 mb-2">24x7</div>
                <div className="text-sm text-neutral-600 uppercase tracking-wide">AI Assistance</div>
              </div>
            </div>
          </div>

          {/* Right: Hero Image with Organic Shape */}
          <div className="relative lg:translate-y-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            {/* Main property showcase */}
            <div className="relative">
              {/* Organic shape container */}
              <div className="relative overflow-hidden organic-shape shadow-2xl">
                <Image
                  src="/images/placeholder/property-hero.jpg"
                  alt="Luxury property in Navi Mumbai"
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/40 via-transparent to-transparent" />
                
                {/* Featured badge */}
                <div className="absolute top-8 right-8 glass px-6 py-3 rounded-full">
                  <span className="text-sm font-medium text-neutral-800">Featured Property</span>
                </div>

                {/* Request brochure button */}
                <div className="absolute bottom-8 left-8 right-8">
                  <button className="w-full px-8 py-4 bg-primary-600 text-white font-medium rounded-full hover:bg-primary-700 transition-all duration-300 shadow-lg backdrop-blur-sm">
                    Request Brochure
                  </button>
                </div>
              </div>

              {/* Floating info cards */}
              <div className="absolute -bottom-6 -left-6 glass px-6 py-4 rounded-2xl shadow-lg animate-float">
                <div className="text-sm text-neutral-600 mb-1">Starting from</div>
                <div className="text-2xl font-serif font-bold text-primary-700">₹55 Lakhs</div>
              </div>

              <div className="absolute -top-6 -right-6 glass px-6 py-4 rounded-2xl shadow-lg animate-float" style={{ animationDelay: '1s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm text-neutral-600">RERA</div>
                    <div className="font-semibold text-neutral-800">Certified</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative dot pattern */}
            <div className="absolute -z-10 -right-20 top-1/2 -translate-y-1/2 w-64 h-64 opacity-20">
              <svg viewBox="0 0 100 100" className="w-full h-full text-primary-300">
                <pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                  <circle cx="10" cy="10" r="2" fill="currentColor" />
                </pattern>
                <rect width="100" height="100" fill="url(#dots)" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center gap-2">
          <span className="text-sm text-neutral-500 uppercase tracking-widest">Scroll</span>
          <svg className="w-6 h-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}
