/**
 * Service Types
 * Defines salon services with pricing and duration
 */

export interface Service {
  id: string;
  name: string;
  description: string;
  duration: number; // Duration in minutes
  price: number;
  currency: string;
  category: ServiceCategory;
  isAvailable: boolean;
  imageUrl?: string;
}

export type ServiceCategory =
  | 'Haircut'
  | 'Coloring'
  | 'Styling'
  | 'Treatment'
  | 'Manicure'
  | 'Pedicure'
  | 'Facial'
  | 'Massage'
  | 'Other';

export interface ServiceListResponse {
  services: Service[];
  totalCount: number;
}
