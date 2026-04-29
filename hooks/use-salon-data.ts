/**
 * Salon Data Hook
 * Custom hook for fetching salon information
 * Uses React Query for caching and state management
 */

'use client';

import { useQuery } from '@tanstack/react-query';
import { getSalonById } from '@/lib/api/salon';
import { queryKeys } from '@/lib/query-client';
import type { Salon } from '@/types/salon';

interface UseSalonDataOptions {
  salonId: string;
  enabled?: boolean;
}

interface UseSalonDataReturn {
  salon: Salon | undefined;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
}

/**
 * Hook to fetch and cache salon data
 * Data is considered fresh for 30 minutes (long stale time for static data)
 */
export function useSalonData({
  salonId,
  enabled = true,
}: UseSalonDataOptions): UseSalonDataReturn {
  const {
    data: salon,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: queryKeys.salon.detail(salonId),
    queryFn: () => getSalonById(salonId),
    enabled,
    staleTime: 30 * 60 * 1000, // 30 minutes
    gcTime: 60 * 60 * 1000, // 1 hour cache
    retry: 2,
  });

  return {
    salon,
    isLoading,
    isError,
    error: error as Error | null,
  };
}
