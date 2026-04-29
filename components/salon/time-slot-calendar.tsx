/**
 * Time Slot Calendar Component
 * Date selector for booking appointments
 * Accessibility: Keyboard navigation, ARIA attributes
 */

'use client';

import { formatDisplayDate, getUpcomingDates, isSameDayAs } from '@/lib/utils/date';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface TimeSlotCalendarProps {
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
}

export function TimeSlotCalendar({
  selectedDate,
  onDateSelect,
}: TimeSlotCalendarProps) {
  const [offset, setOffset] = useState(0);
  const daysToShow = 7;
  
  // Generate visible dates based on offset
  const visibleDates = getUpcomingDates(daysToShow).map((date) => {
    const newDate = new Date(date);
    newDate.setDate(newDate.getDate() + offset);
    return newDate;
  });

  const canGoPrevious = offset > 0;
  const maxOffset = 30; // Max 30 days in advance
  const canGoNext = offset + daysToShow < maxOffset;

  return (
    <div className="mb-4" role="group" aria-label="Date selection">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold text-gray-900">Select Date</h3>
        
        {/* Navigation Buttons */}
        <div className="flex gap-1">
          <button
            onClick={() => setOffset(Math.max(0, offset - daysToShow))}
            disabled={!canGoPrevious}
            className="rounded-lg p-2 transition-colors hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-primary-500"
            aria-label="Previous week"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          
          <button
            onClick={() => setOffset(offset + daysToShow)}
            disabled={!canGoNext}
            className="rounded-lg p-2 transition-colors hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-primary-500"
            aria-label="Next week"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Date Grid */}
      <div className="grid grid-cols-7 gap-2">
        {visibleDates.map((date) => {
          const isSelected = isSameDayAs(date, selectedDate);
          
          return (
            <button
              key={date.toISOString()}
              onClick={() => onDateSelect(date)}
              className={`rounded-lg p-3 text-center transition-all focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                isSelected
                  ? 'bg-primary-600 text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
              }`}
              aria-pressed={isSelected}
              aria-label={formatDisplayDate(date)}
            >
              <div className="text-xs font-medium opacity-80">
                {date.toLocaleDateString('en-US', { weekday: 'short' })}
              </div>
              <div className="text-lg font-semibold">{date.getDate()}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
