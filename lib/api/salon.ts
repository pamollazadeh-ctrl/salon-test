/**
 * Salon API Client
 * Handles all salon-related API calls with proper error handling
 * 
 * In production, replace mock data with actual API endpoints
 */

import type { Salon } from '@/types/salon';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002';

/**
 * Fetches salon details by ID
 * Used with SSG/ISR for optimal performance
 */
export async function getSalonById(salonId: string): Promise<Salon> {
  try {
    const response = await fetch(`${API_BASE_URL}/salons/${salonId}`, {
      cache: 'no-store',
    });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch salon: ${response.statusText}`);
    }
    
    const salon: Salon = await response.json();
    return salon;
  } catch (error) {
    throw new Error(`Failed to fetch salon: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

/**
 * Validates if a salon exists
 * Used for error handling and 404 pages
 */
export async function validateSalonExists(salonId: string): Promise<boolean> {
  try {
    await getSalonById(salonId);
    return true;
  } catch {
    return false;
  }
}
