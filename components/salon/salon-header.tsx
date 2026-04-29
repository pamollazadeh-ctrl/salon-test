/**
 * Salon Header Component
 * Displays salon name, rating, and contact information
 * Accessibility: Semantic HTML, ARIA labels, keyboard navigation
 */

import type { Salon } from '@/types/salon';
import { MapPin, Phone, Mail, Globe, Star } from 'lucide-react';

interface SalonHeaderProps {
  salon: Salon;
}

export function SalonHeader({ salon }: SalonHeaderProps) {
  return (
    <div className="flex flex-wrap items-center gap-4">
      {/* Rating */}
      <div
        className="flex items-center gap-1.5"
        role="img"
        aria-label={`Rating: ${salon.rating.average} out of 5 stars`}
      >
        <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" aria-hidden="true" />
        <span className="font-semibold text-gray-900">
          {salon.rating.average.toFixed(1)}
        </span>
        <span className="text-sm text-gray-600">
          ({salon.rating.totalReviews} reviews)
        </span>
      </div>

      {/* Divider */}
      <span className="text-gray-300">•</span>

      {/* Phone */}
      <a
        href={`tel:${salon.phoneNumber}`}
        className="flex items-center gap-1.5 text-sm text-gray-700 hover:text-primary-600 transition-colors"
        aria-label={`Call ${salon.name}`}
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
        <span>{salon.phoneNumber}</span>
      </a>

      {/* Divider */}
      <span className="text-gray-300">•</span>

      {/* Location */}
      <a
        href={`https://maps.google.com/?q=${salon.location.address}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1.5 text-sm text-gray-700 hover:text-primary-600 transition-colors"
        aria-label={`View ${salon.name} location on Google Maps`}
      >
        <MapPin className="h-4 w-4" aria-hidden="true" />
        <span>{salon.location.address}, {salon.location.city}</span>
      </a>

      {/* Email - Hidden on small screens */}
      <span className="text-gray-300 hidden md:inline">•</span>
      <a
        href={`mailto:${salon.email}`}
        className="hidden md:flex items-center gap-1.5 text-sm text-gray-700 hover:text-primary-600 transition-colors"
        aria-label={`Email ${salon.name}`}
      >
        <Mail className="h-4 w-4" aria-hidden="true" />
        <span>{salon.email}</span>
      </a>

      {/* Website */}
      {salon.website && (
        <>
          <span className="text-gray-300 hidden lg:inline">•</span>
          <a
            href={salon.website}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:flex items-center gap-1.5 text-sm text-gray-700 hover:text-primary-600 transition-colors"
            aria-label={`Visit ${salon.name} website`}
          >
            <Globe className="h-4 w-4" aria-hidden="true" />
            <span>Website</span>
          </a>
        </>
      )}
    </div>
  );
}
