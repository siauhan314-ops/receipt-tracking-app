// App Constants
export const APP_CONSTANTS = {
  NAME: 'Receipt Tracking App',
  VERSION: '1.0.0',
} as const;

// API Constants
export const API_CONSTANTS = {
  BASE_URL: 'https://api.example.com',
  TIMEOUT: 10000,
} as const;

// UI Constants
export const UI_CONSTANTS = {
  COLORS: {
    PRIMARY: '#4A90E2',
    SECONDARY: '#50C878',
    DANGER: '#F44336',
    WARNING: '#FF9800',
    SUCCESS: '#4CAF50',
    WHITE: '#FFFFFF',
    BLACK: '#000000',
    GRAY_LIGHT: '#F5F5F5',
    GRAY_MEDIUM: '#9E9E9E',
    GRAY_DARK: '#616161',
  },
  FONT_SIZES: {
    SMALL: 12,
    MEDIUM: 16,
    LARGE: 20,
    XLARGE: 24,
    XXLARGE: 32,
  },
  SPACING: {
    XS: 4,
    SM: 8,
    MD: 16,
    LG: 24,
    XL: 32,
    XXL: 48,
  },
  BORDER_RADIUS: {
    SM: 4,
    MD: 8,
    LG: 12,
    XL: 16,
  },
} as const;

// Storage Keys
export const STORAGE_KEYS = {
  USER_PREFERENCES: '@user_preferences',
  RECEIPTS: '@receipts',
  SETTINGS: '@settings',
} as const;

// Validation Constants
export const VALIDATION = {
  RECEIPT: {
    MAX_AMOUNT: 999999.99,
    MIN_AMOUNT: 0.01,
    MAX_DESCRIPTION_LENGTH: 500,
  },
} as const;