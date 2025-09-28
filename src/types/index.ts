// Navigation Types
export type RootStackParamList = {
  Home: undefined;
  InnerPage: {
    title: string;
  };
};

// Receipt Types
export interface Receipt {
  id: string;
  amount: number;
  description: string;
  category: string;
  date: string;
  imageUri?: string;
  location?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ReceiptCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
}

// API Types
export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export interface ApiError {
  message: string;
  code: string;
  status: number;
}

// Component Props Types
export interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  style?: any;
  textStyle?: any;
}

export interface LoadingProps {
  size?: 'small' | 'large';
  color?: string;
}

export interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

// Form Types
export interface ReceiptFormData {
  amount: string;
  description: string;
  category: string;
  date: string;
  imageUri?: string;
  location?: string;
}

export interface ValidationErrors {
  [key: string]: string;
}

// Storage Types
export interface UserPreferences {
  theme: 'light' | 'dark';
  currency: string;
  dateFormat: string;
  notifications: boolean;
}

export interface AppSettings {
  autoBackup: boolean;
  backupFrequency: 'daily' | 'weekly' | 'monthly';
  exportFormat: 'pdf' | 'csv' | 'json';
}

// Utility Types
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

export type RequireAtLeastOne<T> = {
  [K in keyof T]-?: Required<Pick<T, K>> & Partial<Pick<T, Exclude<keyof T, K>>>;
}[keyof T];