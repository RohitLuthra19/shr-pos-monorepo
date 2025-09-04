// API configuration and utilities for calling the web-api service
import type { 
  Product, 
  Order, 
  Customer, 
  User,
  CreateProductInput, 
  CreateOrderInput, 
  CreateCustomerInput 
} from "core-lib";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export class APIError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
    this.name = 'APIError';
  }
}

async function apiRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const config: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      throw new APIError(`HTTP ${response.status}: ${response.statusText}`, response.status);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    if (error instanceof APIError) {
      throw error;
    }
    throw new APIError(`Failed to fetch from ${url}: ${error}`);
  }
}

// API service functions that call the web-api endpoints
export const apiService = {
  // User endpoints
  async getUsers() {
    return apiRequest<User[]>('/api/users');
  },

  async getUserById(id: string) {
    return apiRequest<User>(`/api/users/${id}`);
  },

  // Product endpoints
  async getProducts() {
    return apiRequest<Product[]>('/api/products');
  },

  async getProductById(id: string) {
    return apiRequest<Product>(`/api/products/${id}`);
  },

  async searchProducts(query: string) {
    return apiRequest<Product[]>(`/api/products/search/${encodeURIComponent(query)}`);
  },

  async createProduct(productData: CreateProductInput) {
    return apiRequest<Product>('/api/products', {
      method: 'POST',
      body: JSON.stringify(productData),
    });
  },

  async updateProduct(id: string, productData: Partial<CreateProductInput>) {
    return apiRequest<Product>(`/api/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(productData),
    });
  },

  async deleteProduct(id: string) {
    return apiRequest<void>(`/api/products/${id}`, {
      method: 'DELETE',
    });
  },

  // Order endpoints
  async getOrders() {
    return apiRequest<Order[]>('/api/orders');
  },

  async getOrderById(id: string) {
    return apiRequest<Order>(`/api/orders/${id}`);
  },

  async createOrder(orderData: CreateOrderInput) {
    return apiRequest<Order>('/api/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  },

  async updateOrderStatus(id: string, status: string) {
    return apiRequest<Order>(`/api/orders/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  },

  // Customer endpoints
  async getCustomers() {
    return apiRequest<Customer[]>('/api/customers');
  },

  async searchCustomers(query: string) {
    return apiRequest<Customer[]>(`/api/customers/search/${encodeURIComponent(query)}`);
  },

  async createCustomer(customerData: CreateCustomerInput) {
    return apiRequest<Customer>('/api/customers', {
      method: 'POST',
      body: JSON.stringify(customerData),
    });
  },

  // Sales analytics
  async getDailySales(date: string) {
    return apiRequest<{ totalSales: number; orderCount: number; date: string }>(`/api/sales/daily/${date}`);
  },

  // Health check
  async ping() {
    return apiRequest<{ message: string; timestamp: string }>('/ping');
  },
};
