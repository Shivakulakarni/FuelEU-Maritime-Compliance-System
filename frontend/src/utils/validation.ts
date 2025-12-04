// Input Validation & Sanitization Utilities

/**
 * Validates ship ID format (alphanumeric, 4-20 characters)
 */
export const validateShipId = (shipId: string): { valid: boolean; error?: string } => {
  if (!shipId || shipId.trim().length === 0) {
    return { valid: false, error: "Ship ID is required" };
  }
  
  const trimmed = shipId.trim();
  
  if (trimmed.length < 4 || trimmed.length > 20) {
    return { valid: false, error: "Ship ID must be between 4 and 20 characters" };
  }
  
  if (!/^[A-Z0-9_-]+$/i.test(trimmed)) {
    return { valid: false, error: "Ship ID can only contain letters, numbers, hyphens, and underscores" };
  }
  
  return { valid: true };
};

/**
 * Validates email format
 */
export const validateEmail = (email: string): { valid: boolean; error?: string } => {
  if (!email || email.trim().length === 0) {
    return { valid: false, error: "Email is required" };
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!emailRegex.test(email)) {
    return { valid: false, error: "Invalid email format" };
  }
  
  return { valid: true };
};

/**
 * Validates year range
 */
export const validateYear = (year: number): { valid: boolean; error?: string } => {
  const currentYear = new Date().getFullYear();
  
  if (year < 2020 || year > currentYear + 5) {
    return { valid: false, error: `Year must be between 2020 and ${currentYear + 5}` };
  }
  
  return { valid: true };
};

/**
 * Validates numeric input
 */
export const validateNumber = (value: string, min?: number, max?: number): { valid: boolean; error?: string } => {
  const num = parseFloat(value);
  
  if (isNaN(num)) {
    return { valid: false, error: "Must be a valid number" };
  }
  
  if (min !== undefined && num < min) {
    return { valid: false, error: `Must be at least ${min}` };
  }
  
  if (max !== undefined && num > max) {
    return { valid: false, error: `Must be at most ${max}` };
  }
  
  return { valid: true };
};

/**
 * Sanitizes HTML to prevent XSS attacks
 */
export const sanitizeHtml = (input: string): string => {
  const map: { [key: string]: string } = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#x27;',
    "/": '&#x2F;',
  };
  
  return input.replace(/[&<>"'/]/g, (char) => map[char]);
};

/**
 * Validates and sanitizes user input
 */
export const sanitizeInput = (input: string): string => {
  return input.trim().replace(/[<>]/g, '');
};
