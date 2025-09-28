import { Receipt, ApiResponse, ApiError } from '../types';

class ApiService {
  private baseURL: string;
  private timeout: number;

  constructor() {
    this.baseURL = 'https://api.example.com';
    this.timeout = 10000;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseURL}${endpoint}`;

    const config: RequestInit = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    };

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), this.timeout);

      const response = await fetch(url, {
        ...config,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`API request failed: ${error.message}`);
      }
      throw new Error('Unknown error occurred');
    }
  }

  // Receipt API methods
  async getReceipts(): Promise<Receipt[]> {
    try {
      const response = await this.request<Receipt[]>('/receipts');
      return response.data;
    } catch (error) {
      console.error('Failed to fetch receipts:', error);
      throw error;
    }
  }

  async getReceipt(id: string): Promise<Receipt> {
    try {
      const response = await this.request<Receipt>(`/receipts/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Failed to fetch receipt ${id}:`, error);
      throw error;
    }
  }

  async createReceipt(receipt: Omit<Receipt, 'id' | 'createdAt' | 'updatedAt'>): Promise<Receipt> {
    try {
      const response = await this.request<Receipt>('/receipts', {
        method: 'POST',
        body: JSON.stringify(receipt),
      });
      return response.data;
    } catch (error) {
      console.error('Failed to create receipt:', error);
      throw error;
    }
  }

  async updateReceipt(id: string, receipt: Partial<Receipt>): Promise<Receipt> {
    try {
      const response = await this.request<Receipt>(`/receipts/${id}`, {
        method: 'PUT',
        body: JSON.stringify(receipt),
      });
      return response.data;
    } catch (error) {
      console.error(`Failed to update receipt ${id}:`, error);
      throw error;
    }
  }

  async deleteReceipt(id: string): Promise<void> {
    try {
      await this.request(`/receipts/${id}`, {
        method: 'DELETE',
      });
    } catch (error) {
      console.error(`Failed to delete receipt ${id}:`, error);
      throw error;
    }
  }

  // Category API methods
  async getCategories(): Promise<{ id: string; name: string; icon: string; color: string }[]> {
    try {
      const response = await this.request<{ id: string; name: string; icon: string; color: string }[]>('/categories');
      return response.data;
    } catch (error) {
      console.error('Failed to fetch categories:', error);
      throw error;
    }
  }
}

// Export singleton instance
export const apiService = new ApiService();
export default apiService;