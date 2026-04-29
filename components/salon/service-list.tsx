/**
 * Service List Component
 * Grid of selectable services with loading states
 * Performance: Skeleton UI for perceived performance
 */

'use client';

import { useServices } from '@/hooks/use-services';
import { ServiceCard } from './service-card';

interface ServiceListProps {
  salonId: string;
  selectedServiceId: string | null;
  onSelectService: (serviceId: string) => void;
}

export function ServiceList({
  salonId,
  selectedServiceId,
  onSelectService,
}: ServiceListProps) {
  const { services, isLoading, isError } = useServices({ salonId });

  if (isError) {
    return (
      <div
        className="rounded-lg bg-red-50 p-4 text-center text-red-700"
        role="alert"
      >
        Failed to load services. Please try again later.
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="grid gap-4 md:grid-cols-2" role="status" aria-label="Loading services">
        {[...Array(6)].map((_, i) => (
          <ServiceCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <section aria-labelledby="services-heading">
      <h2 id="services-heading" className="mb-4 text-2xl font-bold text-gray-900">
        Available Services
      </h2>
      
      <div className="grid gap-4 md:grid-cols-2">
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            isSelected={service.id === selectedServiceId}
            onSelect={onSelectService}
          />
        ))}
      </div>

      {services.length === 0 && (
        <p className="text-center text-gray-500">No services available at this time.</p>
      )}
    </section>
  );
}

/**
 * Skeleton loader for service cards
 */
function ServiceCardSkeleton() {
  return (
    <div className="animate-pulse rounded-lg border-2 border-gray-200 bg-white p-4">
      <div className="mb-2 h-6 w-3/4 rounded bg-gray-200" />
      <div className="h-4 w-full rounded bg-gray-100" />
      <div className="mt-3 flex gap-4">
        <div className="h-4 w-20 rounded bg-gray-100" />
        <div className="h-4 w-16 rounded bg-gray-100" />
      </div>
    </div>
  );
}
