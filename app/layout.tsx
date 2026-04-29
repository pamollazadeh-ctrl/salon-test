/**
 * Root Layout
 * App Router root layout with React Query provider
 * Includes toast notifications for UX feedback
 */

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import { lazy, Suspense } from 'react';

const Toaster = lazy(() => import('sonner').then(mod => ({ default: mod.Toaster })));
const WebVitals = lazy(() => import('./web-vitals').then(mod => ({ default: mod.WebVitals })));

const inter = Inter({ 
  subsets: ['latin'], 
  display: 'swap',
  preload: true,
});

export const metadata: Metadata = {
  title: 'Salon Booking | Book Your Beauty Appointment',
  description: 'Book appointments at top-rated salons. Easy online booking with real-time availability.',
  keywords: ['salon', 'booking', 'beauty', 'appointment', 'haircut', 'manicure'],
  themeColor: '#a855f7',
  manifest: '/manifest.json',
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.className}>
      <head>
        {/* Performance: Preconnect to external domains */}
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
      </head>
      <body className="bg-gray-50 antialiased">
        <Suspense fallback={null}>
          <WebVitals />
        </Suspense>
        <Providers>
          {/* Main Content */}
          <main>{children}</main>
          
          {/* Toast Notifications - Lazy loaded */}
          <Suspense fallback={null}>
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: '#fff',
                  color: '#333',
                  border: '1px solid #e5e7eb',
                },
              }}
            />
          </Suspense>
        </Providers>
      </body>
    </html>
  );
}
