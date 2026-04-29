/**
 * Booking and Time Slot Types
 * Handles appointment scheduling with strict type safety
 */

export interface TimeSlot {
  id: string;
  startTime: Date;
  endTime: Date;
  isAvailable: boolean;
  serviceId: string;
  staffMemberId?: string;
}

export interface AvailableTimeSlotsResponse {
  date: string; // ISO date string
  slots: TimeSlot[];
}

export interface BookingSelection {
  serviceId: string;
  timeSlotId: string;
  date: Date;
}

export interface BookingRequest {
  salonId: string;
  serviceId: string;
  timeSlotId: string;
  customerInfo: CustomerInfo;
  notes?: string;
}

export interface CustomerInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

export interface Booking {
  id: string;
  salonId: string;
  serviceId: string;
  timeSlotId: string;
  customerInfo: CustomerInfo;
  status: BookingStatus;
  createdAt: Date;
  updatedAt: Date;
  notes?: string;
}

export type BookingStatus =
  | 'pending'
  | 'confirmed'
  | 'cancelled'
  | 'completed'
  | 'no-show';

/**
 * Client-side state for booking flow
 */
export interface BookingState {
  selectedService: string | null;
  selectedDate: Date;
  selectedTimeSlot: string | null;
  isProcessing: boolean;
}
