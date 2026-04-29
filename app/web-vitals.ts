/**
 * Web Vitals Tracking
 * Monitors Core Web Vitals for performance optimization
 */

'use client';

import { useReportWebVitals } from 'next/web-vitals';

export function WebVitals() {
  useReportWebVitals((metric) => {
    // Only log in development to avoid unnecessary work
    if (process.env.NODE_ENV === 'development') {
      // Log key metrics only
      if (['FCP', 'LCP', 'CLS', 'TTFB'].includes(metric.name)) {
        console.log(metric);
      }
    }

    // Send to analytics in production (implement your analytics here)
    // if (process.env.NODE_ENV === 'production') {
    //   // analytics.track(metric);
    // }
  });

  return null;
}
