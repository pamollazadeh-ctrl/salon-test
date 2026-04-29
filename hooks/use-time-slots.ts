/**
 * Time Slots Hook
 * Custom hook for fetching and managing time slot availability
 * Implements short cache times for dynamic data
 */

'use client';

import { useQuery } from '@tanstack/react-query';
import { getAvailableTimeSlots } from '@/lib/api/booking';
import { queryKeys } from '@/lib/query-client';
import type { TimeSlot } from '@/types/booking';
import { getISODateString } from '@/lib/utils/date';

interface UseTimeSlotsOptions {
  salonId: string;
  serviceId: string | null;
  date: Date;
}

interface UseTimeSlotsReturn {
  timeSlots: TimeSlot[];
  availableSlots: TimeSlot[];
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  refetch: () => Promise<unknown>;
}

/**
 * Hook to fetch available time slots for booking
 * Uses short stale time (2 min) as availability changes frequently
 */
export function useTimeSlots({
  salonId,
  serviceId,
  date,
}: UseTimeSlotsOptions): UseTimeSlotsReturn {
  const dateString = getISODateString(date);
  const enabled = Boolean(serviceId);

  const {
    data: timeSlots = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: queryKeys.timeSlots.byDate(salonId, serviceId || '', dateString),
    queryFn: () => getAvailableTimeSlots(salonId, serviceId!, dateString),
    enabled,
    staleTime: 2 * 60 * 1000, // 2 minutes - dynamic data
    gcTime: 5 * 60 * 1000, // 5 minutes cache
    refetchOnWindowFocus: false, // Reduce refetches
    refetchInterval: false, // Disable auto-polling to save resources
  });

  // Filter only available slots
  const availableSlots = timeSlots.filter((slot) => slot.isAvailable);

  return {
    timeSlots,
    availableSlots,
    isLoading,
    isError,
    error: error as Error | null,
    refetch,
  };
}
