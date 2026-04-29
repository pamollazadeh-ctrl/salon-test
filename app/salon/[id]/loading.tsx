/**
 * Loading State for Salon Detail Page
 * Skeleton UI for optimal perceived performance
 */

export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-50 py-8 animate-fade-in">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Skeleton */}
        <div className="mb-6">
          <div className="mb-4">
            <div className="h-10 w-64 rounded bg-gray-200 animate-pulse" />
            <div className="mt-2 h-6 w-32 rounded bg-gray-100 animate-pulse" />
          </div>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-10 rounded-lg bg-gray-100 animate-pulse" />
            ))}
          </div>
        </div>

        {/* Gallery Skeleton */}
        <div className="mb-6">
          <div className="aspect-video w-full rounded-xl bg-gray-200 animate-pulse mb-3" />
          <div className="grid grid-cols-4 gap-2 md:grid-cols-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="aspect-video rounded-lg bg-gray-100 animate-pulse" />
            ))}
          </div>
        </div>

        {/* Content Grid Skeleton */}
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            {/* Info Skeleton */}
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <div className="h-6 w-32 rounded bg-gray-200 animate-pulse mb-3" />
              <div className="space-y-2">
                <div className="h-4 w-full rounded bg-gray-100 animate-pulse" />
                <div className="h-4 w-full rounded bg-gray-100 animate-pulse" />
                <div className="h-4 w-3/4 rounded bg-gray-100 animate-pulse" />
              </div>
            </div>

            {/* Services Skeleton */}
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <div className="h-8 w-48 rounded bg-gray-200 animate-pulse mb-4" />
              <div className="grid gap-4 md:grid-cols-2">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="h-32 rounded-lg border-2 border-gray-200 bg-white p-4 animate-pulse">
                    <div className="h-6 w-3/4 rounded bg-gray-200 mb-2" />
                    <div className="h-4 w-full rounded bg-gray-100" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Card Skeleton */}
          <div className="lg:col-span-1">
            <div className="rounded-xl bg-white p-6 shadow-lg">
              <div className="h-6 w-40 rounded bg-gray-200 animate-pulse mb-4" />
              <div className="h-48 rounded-lg bg-gray-100 animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
