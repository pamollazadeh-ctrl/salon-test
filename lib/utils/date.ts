/**
 * Date Utilities
 * Helper functions for date formatting and manipulation
 * Using date-fns for reliable date operations
 */

import {
  format,
  parseISO,
  isToday,
  isTomorrow,
  addDays,
  startOfDay,
  isSameDay,
} from 'date-fns';

/**
 * Formats a date for display in the UI
 */
export function formatDisplayDate(date: Date | string): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  
  if (isToday(dateObj)) return 'Today';
  if (isTomorrow(dateObj)) return 'Tomorrow';
  
  return format(dateObj, 'EEEE, MMM d');
}

/**
 * Formats time for display (e.g., "2:00 PM")
 */
export function formatDisplayTime(date: Date | string): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, 'h:mm a');
}

/**
 * Formats time range (e.g., "2:00 PM - 3:00 PM")
 */
export function formatTimeRange(startDate: Date, endDate: Date): string {
  return `${formatDisplayTime(startDate)} - ${formatDisplayTime(endDate)}`;
}

/**
 * Gets ISO date string for API calls
 */
export function getISODateString(date: Date): string {
  return format(date, 'yyyy-MM-dd');
}

/**
 * Generates array of upcoming dates for calendar
 */
export function getUpcomingDates(count: number): Date[] {
  const dates: Date[] = [];
  const today = new Date();
  
  for (let i = 0; i < count; i++) {
    dates.push(addDays(today, i));
  }
  
  return dates;
}

/**
 * Checks if a date is in the past
 */
export function isPastDate(date: Date): boolean {
  return date < startOfDay(new Date());
}

/**
 * Checks if two dates are the same day
 */
export function isSameDayAs(date1: Date, date2: Date): boolean {
  return isSameDay(date1, date2);
}
