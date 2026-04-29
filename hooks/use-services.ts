/**
 * Services Hook
 * Custom hook for fetching salon services
 * Implements caching strategy for semi-static data
 */

'use client';

import { useQuery } from '@tanstack/react-query';
import { getServicesBySalonId } from '@/lib/api/services';
import { queryKeys } from '@/lib/query-client';
import type { Service } from '@/types/service';

interface UseServicesOptions {
  salonId: string;
  enabled?: boolean;
}

interface UseServicesReturn {
  services: Service[];
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  getServiceById: (serviceId: string) => Service | undefined;
}

/**
 * Hook to fetch and cache salon services
 * Services are cached for 15 minutes as they change infrequently
 */
export function useServices({
  salonId,
  enabled = true,
}: UseServicesOptions): UseServicesReturn {
  const {
    data: services = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: queryKeys.services.list(salonId),
    queryFn: () => getServicesBySalonId(salonId),
    enabled,
    staleTime: 15 * 60 * 1000, // 15 minutes
    gcTime: 30 * 60 * 1000, // 30 minutes cache
  });

  /**
   * Helper function to find service by ID
   */
  const getServiceById = (serviceId: string): Service | undefined => {
    return services.find((service) => service.id === serviceId);
  };

  return {
    services,
    isLoading,
    isError,
    error: error as Error | null,
    getServiceById,
  };
}
