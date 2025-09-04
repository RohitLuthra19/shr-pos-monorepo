import { prisma } from './database';

// Export database client
export { prisma } from './database';

// Export all services
export { UserService } from './services/UserService';
export { ProductService } from './services/ProductService';
export { CategoryService } from './services/CategoryService';
export { CustomerService } from './services/CustomerService';
export { OrderService } from './services/OrderService';

// Export types and schemas
export * from './schemas';

// Export Prisma types for external use
export type { 
  User, 
  Product, 
  Category, 
  Customer, 
  Order, 
  OrderItem, 
  Payment
} from '@prisma/client';

// Helper function to initialize database
export function helloCore() {
  console.log("Hello from core-lib POS system!");
}

// Database helper functions
export async function initializeDatabase() {
  try {
    await prisma.$connect();
    console.log('Database connected successfully');
  } catch (error) {
    console.error('Database connection failed:', error);
    throw error;
  }
}

export async function closeDatabase() {
  await prisma.$disconnect();
}
