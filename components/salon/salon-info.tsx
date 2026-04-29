/**
 * Salon Info Component
 * Displays salon description and opening hours
 * Accessibility: Semantic HTML, proper table structure
 */

import type { Salon } from '@/types/salon';
import { Clock } from 'lucide-react';

interface SalonInfoProps {
  salon: Salon;
}

export function SalonInfo({ salon }: SalonInfoProps) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-sm h-fit" aria-labelledby="about-heading">
      {/* Description */}
      <div className="mb-6">
        <h2 id="about-heading" className="mb-2 text-lg font-semibold text-gray-900">
          About
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed">{salon.description}</p>
      </div>

      {/* Two Column Layout: Opening Hours + Location */}
      <div className="grid gap-6 sm:grid-cols-2">
        {/* Opening Hours */}
        <div>
          <h3 className="mb-2 flex items-center gap-2 text-base font-semibold text-gray-900">
            <Clock className="h-4 w-4 text-gray-600" aria-hidden="true" />
            Opening Hours
          </h3>
          
          <div className="text-xs space-y-1">
            {salon.openingHours.map((hours) => (
              <div
                key={hours.dayOfWeek}
                className="flex justify-between py-1 border-b border-gray-100 last:border-0"
              >
                <span className="font-medium text-gray-700">
                  {hours.dayOfWeek}
                </span>
                <span className="text-gray-600">
                  {hours.isClosed ? (
                    <span className="text-red-600">Closed</span>
                  ) : (
                    `${hours.openTime} - ${hours.closeTime}`
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Location */}
        <div>
          <h3 className="mb-2 text-base font-semibold text-gray-900">Location</h3>
          <div className="aspect-square w-full overflow-hidden rounded-lg bg-gray-100">
            {/* In production: Integrate Google Maps or similar */}
            <div className="flex h-full items-center justify-center text-gray-500">
              <div className="text-center px-4">
                <MapPin className="mx-auto mb-2 h-6 w-6" aria-hidden="true" />
                <p className="text-xs font-medium">Map placeholder</p>
                <p className="mt-1 text-xs leading-tight">
                  {salon.location.address}, {salon.location.city}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MapPin({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
