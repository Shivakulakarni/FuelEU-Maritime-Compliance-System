// API Utilities with Retry Logic and Error Handling

import axios, { AxiosError, AxiosRequestConfig } from 'axios';

interface RetryConfig {
  maxRetries?: number;
  retryDelay?: number;
  retryableErrors?: number[];
}

/**
 * Makes an API request with automatic retry on failure
 */
export const apiWithRetry = async <T>(
  request: () => Promise<T>,
  config: RetryConfig = {}
): Promise<T> => {
  const {
    maxRetries = 3,
    retryDelay = 1000,
    retryableErrors = [408, 429, 500, 502, 503, 504]
  } = config;

  let lastError: Error | null = null;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await request();
    } catch (error) {
      lastError = error as Error;

      // Check if error is retryable
      if (axios.isAxiosError(error)) {
        const status = error.response?.status;
        const isRetryable = status && retryableErrors.includes(status);

        if (!isRetryable || attempt === maxRetries) {
          throw error;
        }

        // Wait before retrying (exponential backoff)
        const delay = retryDelay * Math.pow(2, attempt);
        await new Promise(resolve => setTimeout(resolve, delay));
      } else {
        throw error;
      }
    }
  }

  throw lastError;
};

/**
 * Makes an API request with timeout
 */
export const apiWithTimeout = async <T>(
  request: () => Promise<T>,
  timeoutMs: number = 30000
): Promise<T> => {
  return Promise.race([
    request(),
    new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('Request timeout')), timeoutMs)
    )
  ]);
};

/**
 * Formats error messages for display
 */
export const formatApiError = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<{ error?: string; message?: string }>;
    
    if (axiosError.response?.data?.error) {
      return axiosError.response.data.error;
    }
    
    if (axiosError.response?.data?.message) {
      return axiosError.response.data.message;
    }
    
    if (axiosError.response?.status === 404) {
      return 'Resource not found';
    }
    
    if (axiosError.response?.status === 401) {
      return 'Unauthorized access';
    }
    
    if (axiosError.response?.status === 403) {
      return 'Access forbidden';
    }
    
    if (axiosError.response?.status === 500) {
      return 'Server error. Please try again later';
    }
    
    if (axiosError.message) {
      return axiosError.message;
    }
  }
  
  if (error instanceof Error) {
    return error.message;
  }
  
  return 'An unexpected error occurred';
};

/**
 * Checks if user is online
 */
export const isOnline = (): boolean => {
  return navigator.onLine;
};

/**
 * Handles offline scenarios
 */
export const handleOffline = (fallbackData?: any): any => {
  console.warn('Application is offline. Using cached data if available.');
  return fallbackData || null;
};
