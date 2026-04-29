/**
 * Salon Detail Page
 * Main page component using Next.js 15 App Router
 * 
 * Rendering Strategy:
 * - Salon data: SSG with ISR (revalidate: 3600s) - Static with periodic updates
 * - Services: CSR via React Query - Dynamic loading with caching
 * - Time slots: CSR via React Query - Real-time data with short cache
 * 
 * Architecture:
 * - Server Components for static content (layout, structure)
 * - Client Components for interactive features (booking flow)
 * - Proper separation of concerns with custom hooks
 * - Clean component composition following SOLID principles
 */

import { getSalonById } from '@/lib/api/salon';
import { SalonDetailClient } from './salon-detail-client';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

/**
 * Generate metadata for SEO optimization
 * Runs at build time for SSG pages
 */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  
  try {
    const salon = await getSalonById(id);
    
    return {
      title: `${salon.name} | Book Your Appointment`,
      description: salon.description,
      openGraph: {
        title: salon.name,
        description: salon.description,
        images: salon.images
          .filter((img) => img.isPrimary)
          .map((img) => ({
            url: img.url,
            width: img.width,
            height: img.height,
            alt: img.alt,
          })),
      },
    };
  } catch {
    return {
      title: 'Salon Not Found',
    };
  }
}

/**
 * Main page component (Server Component)
 * 
 * ISR Strategy: Generate at build time, revalidate every hour
 * This provides optimal performance while keeping data relatively fresh
 */
export default async function SalonDetailPage({ params }: PageProps) {
  const { id } = await params;
  
  // Fetch salon data at build time (SSG) or on-demand (ISR)
  let salon;
  try {
    salon = await getSalonById(id);
  } catch {
    notFound();
  }

  // Pass initial data to client component
  // Client component handles interactive features
  return <SalonDetailClient salon={salon} />;
}

/**
 * Configure ISR revalidation
 * Page will be regenerated every 3600 seconds (1 hour)
 */
export const revalidate = 3600;
