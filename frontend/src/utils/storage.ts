// Local Storage Utilities for Data Persistence

const STORAGE_PREFIX = 'fueleu_';

/**
 * Saves data to localStorage
 */
export const saveToStorage = <T>(key: string, data: T): boolean => {
  try {
    const serialized = JSON.stringify(data);
    localStorage.setItem(`${STORAGE_PREFIX}${key}`, serialized);
    return true;
  } catch (error) {
    console.error('Failed to save to storage:', error);
    return false;
  }
};

/**
 * Loads data from localStorage
 */
export const loadFromStorage = <T>(key: string, defaultValue?: T): T | null => {
  try {
    const item = localStorage.getItem(`${STORAGE_PREFIX}${key}`);
    if (item === null) {
      return defaultValue ?? null;
    }
    return JSON.parse(item) as T;
  } catch (error) {
    console.error('Failed to load from storage:', error);
    return defaultValue ?? null;
  }
};

/**
 * Removes data from localStorage
 */
export const removeFromStorage = (key: string): void => {
  try {
    localStorage.removeItem(`${STORAGE_PREFIX}${key}`);
  } catch (error) {
    console.error('Failed to remove from storage:', error);
  }
};

/**
 * Clears all app data from localStorage
 */
export const clearStorage = (): void => {
  try {
    Object.keys(localStorage)
      .filter(key => key.startsWith(STORAGE_PREFIX))
      .forEach(key => localStorage.removeItem(key));
  } catch (error) {
    console.error('Failed to clear storage:', error);
  }
};

/**
 * Saves user preferences
 */
export const saveUserPreferences = (preferences: {
  theme?: 'light' | 'dark';
  language?: string;
  defaultYear?: number;
}): void => {
  saveToStorage('user_preferences', preferences);
};

/**
 * Loads user preferences
 */
export const loadUserPreferences = () => {
  return loadFromStorage('user_preferences', {
    theme: 'light',
    language: 'en',
    defaultYear: new Date().getFullYear()
  });
};

/**
 * Caches API response with expiry
 */
export const cacheApiResponse = <T>(key: string, data: T, expiryMinutes: number = 30): void => {
  const cacheData = {
    data,
    expiry: Date.now() + expiryMinutes * 60 * 1000
  };
  saveToStorage(`cache_${key}`, cacheData);
};

/**
 * Retrieves cached API response if not expired
 */
export const getCachedApiResponse = <T>(key: string): T | null => {
  const cached = loadFromStorage<{ data: T; expiry: number }>(`cache_${key}`);
  
  if (!cached) {
    return null;
  }
  
  if (Date.now() > cached.expiry) {
    removeFromStorage(`cache_${key}`);
    return null;
  }
  
  return cached.data;
};

/**
 * Saves recent searches
 */
export const saveRecentSearch = (searchTerm: string): void => {
  const recent = loadFromStorage<string[]>('recent_searches', []) || [];
  const updated = [searchTerm, ...recent.filter(s => s !== searchTerm)].slice(0, 10);
  saveToStorage('recent_searches', updated);
};

/**
 * Gets recent searches
 */
export const getRecentSearches = (): string[] => {
  return loadFromStorage<string[]>('recent_searches', []) || [];
};
