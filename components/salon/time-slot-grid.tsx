/**
 * Time Slot Grid Component
 * Displays available time slots with conflict handling
 * Performance: Virtualized for large lists if needed
 */

'use client';

import { useTimeSlots } from '@/hooks/use-time-slots';
import { formatDisplayTime } from '@/lib/utils/date';
import type { TimeSlot } from '@/types/booking';

interface TimeSlotGridProps {
  salonId: string;
  serviceId: string | null;
  selectedDate: Date;
  selectedTimeSlotId: string | null;
  onSelectTimeSlot: (timeSlotId: string) => void;
}

export function TimeSlotGrid({
  salonId,
  serviceId,
  selectedDate,
  selectedTimeSlotId,
  onSelectTimeSlot,
}: TimeSlotGridProps) {
  const { timeSlots, availableSlots, isLoading, isError } = useTimeSlots({
    salonId,
    serviceId,
    date: selectedDate,
  });

  if (!serviceId) {
    return (
      <div className="rounded-lg bg-blue-50 p-6 text-center text-blue-700">
        Please select a service to view available time slots
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-lg bg-red-50 p-4 text-center text-red-700" role="alert">
        Failed to load time slots. Please try again.
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="grid grid-cols-3 gap-2 md:grid-cols-4 lg:grid-cols-5" role="status" aria-label="Loading time slots">
        {[...Array(12)].map((_, i) => (
          <TimeSlotSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (timeSlots.length === 0) {
    return (
      <div className="rounded-lg bg-gray-50 p-6 text-center text-gray-600">
        No time slots available for this date. Please select another date.
      </div>
    );
  }

  if (availableSlots.length === 0 && timeSlots.length > 0) {
    return (
      <div className="rounded-lg bg-amber-50 p-6 text-center text-amber-700">
        All time slots are booked for this date. Please select another date.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-3 gap-2 md:grid-cols-4 lg:grid-cols-5">
      {timeSlots.map((slot) => (
        <TimeSlotButton
          key={slot.id}
          slot={slot}
          isSelected={slot.id === selectedTimeSlotId}
          onSelect={onSelectTimeSlot}
        />
      ))}
    </div>
  );
}

/**
 * Individual time slot button - Optimized for performance
 */
function TimeSlotButton({
  slot,
  isSelected,
  onSelect,
}: {
  slot: TimeSlot;
  isSelected: boolean;
  onSelect: (id: string) => void;
}) {
  const isDisabled = !slot.isAvailable;
  const handleClick = () => !isDisabled && onSelect(slot.id);
  
  return (
    <button
      onClick={handleClick}
      disabled={isDisabled}
      className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 ${
        isDisabled
          ? 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200 line-through'
          : isSelected
          ? 'bg-primary-600 text-white'
          : 'bg-white text-gray-700 hover:bg-primary-50 border border-gray-200'
      }`}
      aria-pressed={isSelected}
      aria-disabled={isDisabled}
      aria-label={`${formatDisplayTime(slot.startTime)} time slot${isDisabled ? ' (booked)' : ''}`}
    >
      {formatDisplayTime(slot.startTime)}
      {isDisabled && <span className="sr-only"> (Already booked)</span>}
    </button>
  );
}

/**
 * Skeleton loader for time slots
 */
function TimeSlotSkeleton() {
  return (
    <div className="animate-pulse rounded-lg bg-gray-200 px-3 py-2 h-10" />
  );
}
