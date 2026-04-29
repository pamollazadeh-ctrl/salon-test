/**
 * Booking Hook
 * Custom hook for managing booking state and mutations
 * Implements optimistic updates and conflict handling
 */

'use client';

import { useState, useCallback } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createBooking, simulateTimeSlotConflict } from '@/lib/api/booking';
import { queryKeys } from '@/lib/query-client';
import type { BookingRequest, BookingState } from '@/types/booking';
import { toast } from 'sonner';

interface UseBookingReturn {
  bookingState: BookingState;
  selectService: (serviceId: string) => void;
  selectDate: (date: Date) => void;
  selectTimeSlot: (timeSlotId: string) => void;
  clearSelection: () => void;
  submitBooking: (request: BookingRequest) => Promise<void>;
  simulateConflict: () => Promise<void>;
  isSubmitting: boolean;
}

/**
 * Hook to manage booking flow and state
 * Handles service/time selection and booking submission
 */
export function useBooking(salonId: string): UseBookingReturn {
  const queryClient = useQueryClient();
  
  // Local booking state
  const [bookingState, setBookingState] = useState<BookingState>({
    selectedService: null,
    selectedDate: new Date(),
    selectedTimeSlot: null,
    isProcessing: false,
  });

  /**
   * Updates selected service
   */
  const selectService = useCallback((serviceId: string): void => {
    setBookingState((prev) => ({
      ...prev,
      selectedService: serviceId,
      selectedTimeSlot: null, // Reset time slot when service changes
    }));
  }, []);

  /**
   * Updates selected date
   */
  const selectDate = useCallback((date: Date): void => {
    setBookingState((prev) => ({
      ...prev,
      selectedDate: date,
      selectedTimeSlot: null, // Reset time slot when date changes
    }));
  }, []);

  /**
   * Updates selected time slot
   */
  const selectTimeSlot = useCallback((timeSlotId: string): void => {
    setBookingState((prev) => ({
      ...prev,
      selectedTimeSlot: timeSlotId,
    }));
  }, []);

  /**
   * Clears all selections
   */
  const clearSelection = useCallback((): void => {
    setBookingState({
      selectedService: null,
      selectedDate: new Date(),
      selectedTimeSlot: null,
      isProcessing: false,
    });
  }, []);

  /**
   * Booking mutation with optimistic updates
   */
  const mutation = useMutation({
    mutationFn: createBooking,
    onMutate: async () => {
      setBookingState((prev) => ({ ...prev, isProcessing: true }));
    },
    onSuccess: () => {
      toast.success('Booking confirmed!', {
        description: 'Your appointment has been successfully scheduled.',
      });
      
      // Invalidate time slots to refresh availability
      void queryClient.invalidateQueries({
        queryKey: queryKeys.timeSlots.all,
      });
      
      clearSelection();
    },
    onError: (error: Error) => {
      toast.error('Booking failed', {
        description: error.message,
      });
    },
    onSettled: () => {
      setBookingState((prev) => ({ ...prev, isProcessing: false }));
    },
  });

  /**
   * Submits booking request
   */
  const submitBooking = useCallback(
    async (request: BookingRequest): Promise<void> => {
      await mutation.mutateAsync(request);
    },
    [mutation]
  );

  /**
   * Simulates a time slot conflict for UX demonstration
   */
  const simulateConflict = useCallback(async (): Promise<void> => {
    if (!bookingState.selectedTimeSlot) return;
    
    await simulateTimeSlotConflict(bookingState.selectedTimeSlot);
    
    // Invalidate and refetch time slots
    await queryClient.invalidateQueries({
      queryKey: queryKeys.timeSlots.all,
    });
    
    toast.warning('Time slot unavailable', {
      description: 'This time slot was just booked. Please select another time.',
    });
    
    // Clear the selected slot
    setBookingState((prev) => ({
      ...prev,
      selectedTimeSlot: null,
    }));
  }, [bookingState.selectedTimeSlot, queryClient]);

  return {
    bookingState,
    selectService,
    selectDate,
    selectTimeSlot,
    clearSelection,
    submitBooking,
    simulateConflict,
    isSubmitting: mutation.isPending,
  };
}
