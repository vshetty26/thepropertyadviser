'use client';

/**
 * Luxury Property Card
 * 
 * Premium card design with organic shapes and elegant hover effects
 */

import Link from 'next/link';
import Image from 'next/image';

interface PropertyCardLuxuryProps {
  property: {
    id: string;
    slug: string;
    title: string;
    area: string;
    priceMin: number;
    priceMax?: number;
    configurations: any;
    status: string;
    featured?: boolean;
    images?: Array<{ url: string; alt?: string }>;
  };
  variant?: 'default' | 'featured';
}

export function PropertyCardLuxury({ property, variant = 'default' }: PropertyCardLuxuryProps) {
  const minPrice = (property.priceMin / 100000).toFixed(0);
  const maxPrice = property.priceMax ? (property.priceMax / 100000).toFixed(0) : null;
  const priceRange = maxPrice ? `₹${minPrice}L - ₹${maxPrice}L` : `₹${minPrice}L onwards`;

  const configs = Array.isArray(property.configurations)
    ? property.configurations
    : Object.keys(property.configurations || {});

  const isFeatured = variant === 'featured' || property.featured;

  return (
    <Link href={`/property/${property.slug}`}>
      <article
        className={`group luxury-card ${
          isFeatured ? 'lg:col-span-2 lg:row-span-2' : ''
        }`}
      >
        {/* Image container with organic shape on hover */}
        <div className="relative overflow-hidden aspect-[4/3]">
          <Image
            src={property.images?.[0]?.url || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop'}
            alt={property.images?.[0]?.alt || property.title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-700"
            unoptimized
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/60 via-neutral-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Status badge */}
          <div className="absolute top-4 right-4">
            <span
              className={`px-4 py-2 rounded-full text-xs font-medium uppercase tracking-wide ${
                property.status === 'READY'
                  ? 'bg-primary-600 text-white'
                  : 'bg-accent-200 text-neutral-800'
              }`}
            >
              {property.status === 'READY' ? 'Ready to Move' : 'Under Construction'}
            </span>
          </div>

          {/* Featured badge */}
          {isFeatured && (
            <div className="absolute top-4 left-4">
              <div className="glass px-4 py-2 rounded-full">
                <span className="text-xs font-medium text-neutral-800 uppercase tracking-wide">Featured</span>
              </div>
            </div>
          )}

          {/* Hover overlay */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
            <div className="text-white text-center">
              <div className="mb-4">
                <svg className="w-12 h-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <span className="text-sm font-medium">View Details</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className={`p-6 ${isFeatured ? 'lg:p-8' : ''}`}>
          {/* Location */}
          <div className="flex items-center gap-2 text-sm text-neutral-500 mb-3">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="uppercase tracking-wide">{property.area}</span>
          </div>

          {/* Title */}
          <h3
            className={`font-serif font-semibold text-neutral-900 mb-3 group-hover:text-primary-700 transition-colors duration-300 ${
              isFeatured ? 'text-3xl' : 'text-xl'
            }`}
          >
            {property.title}
          </h3>

          {/* Configurations */}
          <div className="flex flex-wrap gap-2 mb-4">
            {configs.slice(0, 3).map((config: any) => (
              <span
                key={typeof config === 'string' ? config : config.bhk}
                className="px-3 py-1 bg-neutral-100 text-neutral-700 rounded-full text-xs font-medium"
              >
                {typeof config === 'string' ? config : config.bhk}
              </span>
            ))}
            {configs.length > 3 && (
              <span className="px-3 py-1 bg-neutral-100 text-neutral-700 rounded-full text-xs font-medium">
                +{configs.length - 3} more
              </span>
            )}
          </div>

          {/* Price */}
          <div className="flex items-baseline justify-between pt-4 border-t border-neutral-100">
            <div>
              <div className="text-sm text-neutral-500 mb-1">Starting from</div>
              <div className={`font-serif font-bold text-primary-700 ${isFeatured ? 'text-3xl' : 'text-2xl'}`}>
                {priceRange}
              </div>
            </div>

            {/* Arrow icon */}
            <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center group-hover:bg-primary-600 transition-colors duration-300">
              <svg
                className="w-5 h-5 text-primary-700 group-hover:text-white group-hover:translate-x-1 transition-all duration-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
