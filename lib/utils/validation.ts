/**
 * Validation Utilities
 * Form and data validation functions
 */

/**
 * Validates email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validates phone number (Iranian format)
 * Accepts: +98 9xx xxx xxxx, 09xx xxx xxxx, 9xxxxxxxxx
 */
export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^(\+98|0)?9[0-9]{9}$|^(\+98|0)?9[0-9]{2}[\s-]?[0-9]{3}[\s-]?[0-9]{4}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
}

/**
 * Validates name (at least 2 characters, letters only)
 */
export function isValidName(name: string): boolean {
  return name.trim().length >= 2 && /^[a-zA-Z\s'-]+$/.test(name);
}

/**
 * Sanitizes user input to prevent XSS
 */
export function sanitizeInput(input: string): string {
  return input
    .trim()
    .replace(/[<>]/g, '')
    .slice(0, 500); // Max length
}

/**
 * Validates booking data before submission
 */
export interface BookingValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

export function validateBookingData(data: {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}): BookingValidationResult {
  const errors: Record<string, string> = {};
  
  if (!isValidName(data.firstName)) {
    errors.firstName = 'Please enter a valid first name (at least 2 letters)';
  }
  
  if (!isValidName(data.lastName)) {
    errors.lastName = 'Please enter a valid last name (at least 2 letters)';
  }
  
  if (!isValidEmail(data.email)) {
    errors.email = 'Please enter a valid email address';
  }
  
  if (!isValidPhone(data.phone)) {
    errors.phone = 'Please enter a valid Iranian phone number (e.g., 0912 345 6789 or +98 912 345 6789)';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
