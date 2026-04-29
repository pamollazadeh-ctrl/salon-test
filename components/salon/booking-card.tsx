/**
 * Booking Card Component
 * Summary and confirmation panel for booking
 * Includes form for customer information
 */

'use client';

import { useState } from 'react';
import { useServices } from '@/hooks/use-services';
import { useTimeSlots } from '@/hooks/use-time-slots';
import { formatCurrency, formatDuration } from '@/lib/utils/format';
import { formatDisplayDate, formatDisplayTime } from '@/lib/utils/date';
import { validateBookingData } from '@/lib/utils/validation';
import type { BookingRequest } from '@/types/booking';

interface BookingCardProps {
  salonId: string;
  selectedServiceId: string | null;
  selectedDate: Date;
  selectedTimeSlotId: string | null;
  onSubmitBooking: (request: BookingRequest) => Promise<void>;
  onSimulateConflict: () => Promise<void>;
  isSubmitting: boolean;
}

export function BookingCard({
  salonId,
  selectedServiceId,
  selectedDate,
  selectedTimeSlotId,
  onSubmitBooking,
  onSimulateConflict,
  isSubmitting,
}: BookingCardProps) {
  const { getServiceById } = useServices({ salonId });
  const { timeSlots } = useTimeSlots({
    salonId,
    serviceId: selectedServiceId,
    date: selectedDate,
  });

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    notes: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const selectedService = selectedServiceId ? getServiceById(selectedServiceId) : null;
  const selectedTimeSlot = timeSlots.find((slot) => slot.id === selectedTimeSlotId);

  const canSubmit =
    selectedService && selectedTimeSlot && !isSubmitting;

  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();

    const validation = validateBookingData(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    if (!canSubmit || !selectedService || !selectedTimeSlot) return;

    const request: BookingRequest = {
      salonId,
      serviceId: selectedService.id,
      timeSlotId: selectedTimeSlot.id,
      customerInfo: {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
      },
      notes: formData.notes || undefined,
    };

    await onSubmitBooking(request);
    
    // Reset form on success
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      notes: '',
    });
    setErrors({});
  };

  return (
    <aside
      className="rounded-xl bg-white p-6 shadow-lg lg:sticky lg:top-6"
      aria-labelledby="booking-summary-heading"
    >
      <h2 id="booking-summary-heading" className="mb-4 text-xl font-bold text-gray-900">
        Booking Summary
      </h2>

      {/* Selection Summary */}
      {selectedService && selectedTimeSlot ? (
        <div className="mb-6 space-y-3 rounded-lg bg-gray-50 p-4">
          <div>
            <p className="text-sm text-gray-600">Service</p>
            <p className="font-semibold text-gray-900">{selectedService.name}</p>
            <p className="text-sm text-gray-600">
              {formatDuration(selectedService.duration)} •{' '}
              {formatCurrency(selectedService.price, selectedService.currency)}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-600">Date & Time</p>
            <p className="font-semibold text-gray-900">
              {formatDisplayDate(selectedDate)}
            </p>
            <p className="text-sm text-gray-600">
              {formatDisplayTime(selectedTimeSlot.startTime)}
            </p>
          </div>

          {/* Conflict Simulation Button (Demo) */}
          <button
            onClick={onSimulateConflict}
            className="w-full rounded-lg bg-yellow-100 px-3 py-2 text-xs font-medium text-yellow-800 hover:bg-yellow-200"
          >
            🧪 Simulate Time Conflict (Demo)
          </button>
        </div>
      ) : (
        <p className="mb-6 text-sm text-gray-600">
          Select a service and time slot to continue
        </p>
      )}

      {/* Booking Form */}
      {selectedService && selectedTimeSlot && (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* First Name */}
          <div>
            <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
              First Name *
            </label>
            <input
              id="firstName"
              type="text"
              required
              value={formData.firstName}
              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
              aria-invalid={!!errors.firstName}
              aria-describedby={errors.firstName ? 'firstName-error' : undefined}
            />
            {errors.firstName && (
              <p id="firstName-error" className="mt-1 text-xs text-red-600">{errors.firstName}</p>
            )}
          </div>

          {/* Last Name */}
          <div>
            <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
              Last Name *
            </label>
            <input
              id="lastName"
              type="text"
              required
              value={formData.lastName}
              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
              aria-invalid={!!errors.lastName}
              aria-describedby={errors.lastName ? 'lastName-error' : undefined}
            />
            {errors.lastName && (
              <p id="lastName-error" className="mt-1 text-xs text-red-600">{errors.lastName}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email *
            </label>
            <input
              id="email"
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
            {errors.email && (
              <p id="email-error" className="mt-1 text-xs text-red-600">{errors.email}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
              Phone *
            </label>
            <input
              id="phone"
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? 'phone-error' : undefined}
            />
            {errors.phone && (
              <p id="phone-error" className="mt-1 text-xs text-red-600">{errors.phone}</p>
            )}
          </div>

          {/* Notes */}
          <div>
            <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
              Notes (Optional)
            </label>
            <textarea
              id="notes"
              rows={3}
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="Any special requests or notes..."
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!canSubmit}
            className="w-full rounded-lg bg-primary-600 px-4 py-3 font-semibold text-white transition-colors hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
          >
            {isSubmitting ? 'Booking...' : 'Confirm Booking'}
          </button>
        </form>
      )}
    </aside>
  );
}
