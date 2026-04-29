/**
 * Services API Client
 * Handles service-related API operations
 */

import type { Service } from '@/types/service';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002';

/**
 * Fetches all services for a salon
 * Used with SSG/ISR for performance
 */
export async function getServicesBySalonId(salonId: string): Promise<Service[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/services?salonId=${salonId}`, {
      cache: 'no-store',
    });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch services: ${response.statusText}`);
    }
    
    const services: Service[] = await response.json();
    return services;
  } catch (error) {
    throw new Error(`Failed to fetch services: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

/**
 * Fetches a single service by ID
 */
export async function getServiceById(serviceId: string): Promise<Service | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/services/${serviceId}`, {
      cache: 'no-store',
    });
    
    if (!response.ok) {
      return null;
    }
    
    const service: Service = await response.json();
    return service;
  } catch (error) {
    throw new Error(`Failed to fetch service: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}
