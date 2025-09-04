import { z } from 'zod';

// Define string literal types for enums (since SQLite doesn't support enums)
export const UserRoleEnum = z.enum(['ADMIN', 'MANAGER', 'CASHIER']);
export const OrderStatusEnum = z.enum(['PENDING', 'PROCESSING', 'COMPLETED', 'CANCELLED', 'REFUNDED']);
export const PaymentMethodEnum = z.enum(['CASH', 'CARD', 'DIGITAL_WALLET', 'BANK_TRANSFER']);
export const PaymentStatusEnum = z.enum(['PENDING', 'COMPLETED', 'FAILED', 'REFUNDED']);

// User schemas
export const CreateUserSchema = z.object({
  email: z.string().email(),
  name: z.string().min(1),
  role: UserRoleEnum.default('CASHIER'),
});

export const UpdateUserSchema = CreateUserSchema.partial();

// Product schemas
export const CreateProductSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  price: z.number().positive(),
  sku: z.string().min(1),
  barcode: z.string().optional(),
  stockQty: z.number().int().min(0).default(0),
  minStock: z.number().int().min(0).default(0),
  categoryId: z.string(),
});

export const UpdateProductSchema = CreateProductSchema.partial();

// Category schemas
export const CreateCategorySchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
});

export const UpdateCategorySchema = CreateCategorySchema.partial();

// Customer schemas
export const CreateCustomerSchema = z.object({
  name: z.string().min(1),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  address: z.string().optional(),
});

export const UpdateCustomerSchema = CreateCustomerSchema.partial();

// Order schemas
export const CreateOrderItemSchema = z.object({
  productId: z.string(),
  quantity: z.number().int().positive(),
  unitPrice: z.number().positive(),
});

export const CreateOrderSchema = z.object({
  customerId: z.string().optional(),
  userId: z.string(),
  items: z.array(CreateOrderItemSchema),
  discount: z.number().min(0).default(0),
  paymentMethod: z.string().optional(),
  notes: z.string().optional(),
});

// Payment schemas
export const CreatePaymentSchema = z.object({
  orderId: z.string(),
  amount: z.number().positive(),
  method: PaymentMethodEnum,
  reference: z.string().optional(),
});

// Export types
export type UserRole = z.infer<typeof UserRoleEnum>;
export type OrderStatus = z.infer<typeof OrderStatusEnum>;
export type PaymentMethod = z.infer<typeof PaymentMethodEnum>;
export type PaymentStatus = z.infer<typeof PaymentStatusEnum>;

export type CreateUserInput = z.infer<typeof CreateUserSchema>;
export type UpdateUserInput = z.infer<typeof UpdateUserSchema>;
export type CreateProductInput = z.infer<typeof CreateProductSchema>;
export type UpdateProductInput = z.infer<typeof UpdateProductSchema>;
export type CreateCategoryInput = z.infer<typeof CreateCategorySchema>;
export type UpdateCategoryInput = z.infer<typeof UpdateCategorySchema>;
export type CreateCustomerInput = z.infer<typeof CreateCustomerSchema>;
export type UpdateCustomerInput = z.infer<typeof UpdateCustomerSchema>;
export type CreateOrderInput = z.infer<typeof CreateOrderSchema>;
export type CreateOrderItemInput = z.infer<typeof CreateOrderItemSchema>;
export type CreatePaymentInput = z.infer<typeof CreatePaymentSchema>;
