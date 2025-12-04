// External API Configuration
// Configure your external data source here

export const EXTERNAL_API_CONFIG = {
  // Varuna Marine API (when available)
  baseURL: process.env.VITE_EXTERNAL_API_URL || 'https://api.varunamarine.eu',
  apiKey: process.env.VITE_EXTERNAL_API_KEY || '',
  
  endpoints: {
    projects: '/api/projects',
    services: '/api/services',
    innovations: '/api/innovations',
    testimonials: '/api/testimonials',
    contact: '/api/contact',
  },
  
  // Enable/disable external API
  enabled: false, // Set to true when API is available
};

// Helper function to check if external API is configured
export const isExternalAPIConfigured = (): boolean => {
  return EXTERNAL_API_CONFIG.enabled && EXTERNAL_API_CONFIG.apiKey !== '';
};
