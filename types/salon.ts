/**
 * Core Salon Types
 * Defines the structure for salon data with strict typing
 */

export interface SalonLocation {
  latitude: number;
  longitude: number;
  address: string;
  city: string;
  state: string;
  zipCode: string;
}

export interface SalonRating {
  average: number;
  totalReviews: number;
}

export interface SalonImage {
  id: string;
  url: string;
  alt: string;
  width: number;
  height: number;
  isPrimary: boolean;
}

export interface Salon {
  id: string;
  name: string;
  description: string;
  location: SalonLocation;
  rating: SalonRating;
  images: SalonImage[];
  phoneNumber: string;
  email: string;
  website?: string;
  openingHours: OpeningHours[];
}

export interface OpeningHours {
  dayOfWeek: DayOfWeek;
  openTime: string; // Format: "HH:mm"
  closeTime: string; // Format: "HH:mm"
  isClosed: boolean;
}

export type DayOfWeek = 
  | 'Monday' 
  | 'Tuesday' 
  | 'Wednesday' 
  | 'Thursday' 
  | 'Friday' 
  | 'Saturday' 
  | 'Sunday';
