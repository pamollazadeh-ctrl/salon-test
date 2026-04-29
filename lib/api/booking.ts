/**
 * Booking API Client
 * Handles time slot availability and booking operations
 * Includes conflict simulation for UX demonstration
 */

import type { TimeSlot, BookingRequest, Booking } from '@/types/booking';
import { addMinutes, parseISO, format } from 'date-fns';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002';

/**
 * Fetches all bookings for a specific salon, service, and date
 */
async function getBookingsByDate(
  salonId: string,
  serviceId: string,
  date: string
): Promise<Booking[]> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/bookings?salonId=${salonId}&serviceId=${serviceId}`,
      { cache: 'no-store' }
    );
    
    if (!response.ok) {
      return [];
    }
    
    const allBookings: Booking[] = await response.json();
    
    // Filter bookings for the specific date by checking timeSlotId
    return allBookings.filter((booking) => 
      booking.timeSlotId.includes(date) && 
      booking.status !== 'cancelled'
    );
  } catch (error) {
    console.error('Error fetching bookings:', error);
    return [];
  }
}

/**
 * Fetches available time slots for a specific service and date
 * CSR approach: Dynamic, frequently changing data
 * Checks actual bookings from database to mark slots as unavailable
 */
export async function getAvailableTimeSlots(
  salonId: string,
  serviceId: string,
  date: string // ISO date string
): Promise<TimeSlot[]> {
  try {
    // Fetch existing bookings for this date and service
    const existingBookings = await getBookingsByDate(salonId, serviceId, date);
    const bookedSlotIds = new Set(
      existingBookings.map((booking) => booking.timeSlotId)
    );
    
    const baseDate = parseISO(date);
    
    // Generate time slots from 9 AM to 6 PM
    const timeSlots: TimeSlot[] = [];
    const startHour = 9;
    const endHour = 18;
    const slotDuration = 60; // 60-minute slots
    
    for (let hour = startHour; hour < endHour; hour++) {
      const startTime = new Date(baseDate);
      startTime.setHours(hour, 0, 0, 0);
      
      const endTime = addMinutes(startTime, slotDuration);
      
      const slotId = `slot-${hour}-${date}`;
      
      // Check if this slot is already booked
      const isAvailable = !bookedSlotIds.has(slotId);
      
      timeSlots.push({
        id: slotId,
        startTime,
        endTime,
        isAvailable,
        serviceId,
      });
    }
    
    return timeSlots;
  } catch (error) {
    throw new Error(`Failed to fetch time slots: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

/**
 * Creates a new booking
 * Includes optimistic update support
 */
export async function createBooking(
  request: BookingRequest
): Promise<Booking> {
  try {
    const bookingData = {
      ...request,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    const response = await fetch(`${API_BASE_URL}/bookings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(bookingData),
    });
    
    if (!response.ok) {
      throw new Error('TIME_SLOT_UNAVAILABLE');
    }
    
    const booking: Booking = await response.json();
    
    // Convert date strings back to Date objects
    booking.createdAt = new Date(booking.createdAt);
    booking.updatedAt = new Date(booking.updatedAt);
    
    return booking;
  } catch (error) {
    if (error instanceof Error && error.message === 'TIME_SLOT_UNAVAILABLE') {
      throw new Error('This time slot is no longer available. Please select another time.');
    }
    throw new Error(`Failed to create booking: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

/**
 * Simulates a time slot becoming unavailable
 * Used to demonstrate conflict handling UX
 */
export async function simulateTimeSlotConflict(
  timeSlotId: string
): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 100));
  // In real app, this would be handled by websockets or polling
  console.log(`Simulated conflict for slot: ${timeSlotId}`);
}
