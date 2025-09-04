import { prisma } from '../database.js';
import type { CreateCustomerInput, UpdateCustomerInput } from '../schemas.js';

export class CustomerService {
  static async createCustomer(data: CreateCustomerInput) {
    return await prisma.customer.create({
      data,
    });
  }

  static async getCustomerById(id: string) {
    return await prisma.customer.findUnique({
      where: { id },
      include: {
        orders: {
          orderBy: { createdAt: 'desc' },
          take: 10, // Last 10 orders
        },
      },
    });
  }

  static async getCustomerByEmail(email: string) {
    return await prisma.customer.findFirst({
      where: { 
        email,
        isActive: true 
      },
      include: {
        orders: {
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
      },
    });
  }

  static async getCustomerByPhone(phone: string) {
    return await prisma.customer.findFirst({
      where: { 
        phone,
        isActive: true 
      },
      include: {
        orders: {
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
      },
    });
  }

  static async updateCustomer(id: string, data: UpdateCustomerInput) {
    return await prisma.customer.update({
      where: { id },
      data,
    });
  }

  static async deleteCustomer(id: string) {
    return await prisma.customer.update({
      where: { id },
      data: { isActive: false },
    });
  }

  static async getAllCustomers() {
    return await prisma.customer.findMany({
      where: { isActive: true },
      include: {
        orders: {
          orderBy: { createdAt: 'desc' },
          take: 5,
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  static async searchCustomers(query: string) {
    return await prisma.customer.findMany({
      where: {
        isActive: true,
        OR: [
          { name: { contains: query } },
          { email: { contains: query } },
          { phone: { contains: query } },
        ],
      },
      include: {
        orders: {
          orderBy: { createdAt: 'desc' },
          take: 5,
        },
      },
      orderBy: { name: 'asc' },
    });
  }
}
