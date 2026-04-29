/**
 * Query Client Configuration
 * TanStack Query setup with optimized defaults for performance
 * 
 * Strategy:
 * - Aggressive caching for static data (salon info, services)
 * - Short cache times for dynamic data (time slots)
 * - Retry logic for resilience
 * - Stale-while-revalidate pattern
 */

import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Default: 5 minutes stale time for most queries
      staleTime: 5 * 60 * 1000,
      // Cache for 10 minutes
      gcTime: 10 * 60 * 1000,
      // Retry failed requests 1 time to reduce load
      retry: 1,
      // Retry with exponential backoff
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
      // Disable refetch on window focus to reduce requests
      refetchOnWindowFocus: false,
      // Don't refetch on mount if data is fresh
      refetchOnMount: false,
      // Disable refetch on reconnect
      refetchOnReconnect: false,
    },
    mutations: {
      // Retry mutations once
      retry: 1,
      // 5 second timeout for mutations
      gcTime: 5000,
    },
  },
});

/**
 * Query Keys Factory
 * Centralized query key management following best practices
 */
export const queryKeys = {
  salon: {
    all: ['salon'] as const,
    detail: (id: string) => [...queryKeys.salon.all, 'detail', id] as const,
  },
  services: {
    all: ['services'] as const,
    list: (salonId: string) => [...queryKeys.services.all, 'list', salonId] as const,
    detail: (id: string) => [...queryKeys.services.all, 'detail', id] as const,
  },
  timeSlots: {
    all: ['timeSlots'] as const,
    byDate: (salonId: string, serviceId: string, date: string) =>
      [...queryKeys.timeSlots.all, salonId, serviceId, date] as const,
  },
  bookings: {
    all: ['bookings'] as const,
    detail: (id: string) => [...queryKeys.bookings.all, 'detail', id] as const,
  },
} as const;
