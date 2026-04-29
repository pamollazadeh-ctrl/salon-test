/**
 * Salon Detail Client Component
 * Client-side interactive component for booking flow
 * Manages state and user interactions
 */

'use client';

import type { Salon } from '@/types/salon';
import { SalonHeader } from '@/components/salon/salon-header';
import { SalonGallery } from '@/components/salon/salon-gallery';
import { SalonInfo } from '@/components/salon/salon-info';
import { useBooking } from '@/hooks/use-booking';
import { memo, lazy, Suspense } from 'react';

// Lazy load heavy components for better initial load
const ServiceList = lazy(() => import('@/components/salon/service-list').then(mod => ({ default: mod.ServiceList })));
const TimeSlotPicker = lazy(() => import('@/components/salon/time-slot-picker').then(mod => ({ default: mod.TimeSlotPicker })));
const BookingCard = lazy(() => import('@/components/salon/booking-card').then(mod => ({ default: mod.BookingCard })));

interface SalonDetailClientProps {
  salon: Salon;
}

/**
 * Client component handling all interactive booking features
 * Receives initial salon data from server component
 */
const SalonDetailClient = memo(function SalonDetailClient({ salon }: SalonDetailClientProps) {
  const {
    bookingState,
    selectService,
    selectDate,
    selectTimeSlot,
    submitBooking,
    simulateConflict,
    isSubmitting,
  } = useBooking(salon.id);

  return (
    <div className="min-h-screen bg-gray-50 py-6">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Compact Header Section */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {salon.name}
          </h1>
          <SalonHeader salon={salon} />
        </div>

        {/* Two Column Layout: Gallery + Info Side by Side */}
        <div className="grid gap-6 lg:grid-cols-2 mb-6">
          {/* Left: Compact Gallery */}
          <SalonGallery images={salon.images} salonName={salon.name} />
          
          {/* Right: Salon Details */}
          <SalonInfo salon={salon} />
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left Column: Services & Time Slots */}
          <div className="space-y-6 lg:col-span-2">
            {/* Services List */}
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <Suspense fallback={<ServiceListSkeleton />}>
                <ServiceList
                  salonId={salon.id}
                  selectedServiceId={bookingState.selectedService}
                  onSelectService={selectService}
                />
              </Suspense>
            </div>

            {/* Time Slot Picker */}
            {bookingState.selectedService && (
              <div className="animate-slide-up">
                <Suspense fallback={<TimeSlotSkeleton />}>
                  <TimeSlotPicker
                    salonId={salon.id}
                    selectedServiceId={bookingState.selectedService}
                    selectedDate={bookingState.selectedDate}
                    selectedTimeSlotId={bookingState.selectedTimeSlot}
                    onDateSelect={selectDate}
                    onTimeSlotSelect={selectTimeSlot}
                  />
                </Suspense>
              </div>
            )}
          </div>

          {/* Right Column: Booking Summary Sticky */}
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-6">
              <Suspense fallback={<BookingCardSkeleton />}>
                <BookingCard
                  salonId={salon.id}
                  selectedServiceId={bookingState.selectedService}
                  selectedDate={bookingState.selectedDate}
                  selectedTimeSlotId={bookingState.selectedTimeSlot}
                  onSubmitBooking={submitBooking}
                  onSimulateConflict={simulateConflict}
                  isSubmitting={isSubmitting}
                />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

// Skeleton loaders for lazy components
function ServiceListSkeleton() {
  return (
    <div className="space-y-4">
      <div className="h-6 w-48 bg-gray-200 rounded animate-pulse" />
      <div className="grid gap-4 md:grid-cols-2">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-32 bg-gray-100 rounded-lg animate-pulse" />
        ))}
      </div>
    </div>
  );
}

function TimeSlotSkeleton() {
  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <div className="h-6 w-40 bg-gray-200 rounded mb-4 animate-pulse" />
      <div className="h-64 bg-gray-100 rounded animate-pulse" />
    </div>
  );
}

function BookingCardSkeleton() {
  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <div className="h-6 w-32 bg-gray-200 rounded mb-4 animate-pulse" />
      <div className="space-y-3">
        <div className="h-4 bg-gray-100 rounded animate-pulse" />
        <div className="h-4 bg-gray-100 rounded animate-pulse" />
      </div>
    </div>
  );
}

export { SalonDetailClient };
