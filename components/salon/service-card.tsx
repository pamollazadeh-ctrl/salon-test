/**
 * Service Card Component
 * Individual service display with selection capability
 * Accessibility: Keyboard navigation, ARIA states, focus management
 */

import type { Service } from '@/types/service';
import { formatCurrency, formatDuration } from '@/lib/utils/format';
import { Clock, DollarSign } from 'lucide-react';

interface ServiceCardProps {
  service: Service;
  isSelected: boolean;
  onSelect: (serviceId: string) => void;
}

export function ServiceCard({
  service,
  isSelected,
  onSelect,
}: ServiceCardProps) {
  return (
    <button
      onClick={() => onSelect(service.id)}
      disabled={!service.isAvailable}
      className={`w-full rounded-lg border-2 p-4 text-left transition-all focus:outline-none focus:ring-2 focus:ring-primary-500 ${isSelected
          ? 'border-primary-600 bg-primary-50'
          : service.isAvailable
            ? 'border-gray-200 bg-white hover:border-primary-300'
            : 'cursor-not-allowed border-gray-200 bg-gray-50 opacity-60'
      }`}
      aria-pressed={isSelected}
      aria-disabled={!service.isAvailable}
    >
      {/* Service Header */}
      <div className="mb-2">
        <h3 className="text-lg font-semibold text-gray-900">{service.name}</h3>
        <p className="mt-1 text-sm text-gray-600">{service.description}</p>
      </div>

      {/* Service Details */}
      <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
        {/* Duration */}
        <div className="flex items-center gap-1.5 text-gray-700">
          <Clock className="h-4 w-4 text-gray-500" aria-hidden="true" />
          <span>{formatDuration(service.duration)}</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-1.5 font-semibold text-gray-900">
          <DollarSign className="h-4 w-4 text-gray-500" aria-hidden="true" />
          <span>{formatCurrency(service.price, service.currency)}</span>
        </div>

        {/* Category Badge */}
        <span className="ml-auto rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
          {service.category}
        </span>
      </div>

      {/* Unavailable Notice */}
      {!service.isAvailable && (
        <div className="mt-2 text-xs text-red-600">
          Currently unavailable
        </div>
      )}

      {/* Selected Indicator */}
      {isSelected && (
        <div className="mt-2 text-sm font-medium text-primary-700">
          ✓ Selected
        </div>
      )}
    </button>
  );
}
