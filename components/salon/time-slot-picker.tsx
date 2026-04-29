/**
 * Time Slot Picker Component
 * Main component combining calendar and time slot grid
 * Manages the complete time selection flow
 */

'use client';

import { TimeSlotCalendar } from './time-slot-calendar';
import { TimeSlotGrid } from './time-slot-grid';
import { formatDisplayDate } from '@/lib/utils/date';

interface TimeSlotPickerProps {
  salonId: string;
  selectedServiceId: string | null;
  selectedDate: Date;
  selectedTimeSlotId: string | null;
  onDateSelect: (date: Date) => void;
  onTimeSlotSelect: (timeSlotId: string) => void;
}

export function TimeSlotPicker({
  salonId,
  selectedServiceId,
  selectedDate,
  selectedTimeSlotId,
  onDateSelect,
  onTimeSlotSelect,
}: TimeSlotPickerProps) {
  return (
    <section
      className="rounded-xl bg-white p-6 shadow-sm"
      aria-labelledby="timeslot-heading"
    >
      <h2 id="timeslot-heading" className="mb-4 text-2xl font-bold text-gray-900">
        Choose Date & Time
      </h2>

      {/* Calendar */}
      <TimeSlotCalendar
        selectedDate={selectedDate}
        onDateSelect={onDateSelect}
      />

      {/* Selected Date Display */}
      <div className="mb-4 text-center">
        <p className="text-sm text-gray-600">
          Available times for{' '}
          <span className="font-semibold text-gray-900">
            {formatDisplayDate(selectedDate)}
          </span>
        </p>
      </div>

      {/* Time Slot Grid */}
      <div>
        <h3 className="mb-3 text-lg font-semibold text-gray-900">
          Select Time
        </h3>
        <p className="mb-3 text-sm text-gray-500">
          <span className="inline-block w-3 h-3 bg-gray-100 border border-gray-200 rounded mr-1"></span>
          Crossed out times are already booked
        </p>
        <TimeSlotGrid
          salonId={salonId}
          serviceId={selectedServiceId}
          selectedDate={selectedDate}
          selectedTimeSlotId={selectedTimeSlotId}
          onSelectTimeSlot={onTimeSlotSelect}
        />
      </div>
    </section>
  );
}
