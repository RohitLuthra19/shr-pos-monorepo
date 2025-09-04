import { prisma } from '../database.js';
import type { CreateProductInput, UpdateProductInput } from '../schemas.js';

export class ProductService {
  static async createProduct(data: CreateProductInput) {
    return await prisma.product.create({
      data: {
        ...data,
        price: data.price,
      },
      include: {
        category: true,
      },
    });
  }

  static async getProductById(id: string) {
    return await prisma.product.findUnique({
      where: { id },
      include: {
        category: true,
      },
    });
  }

  static async getProductBySku(sku: string) {
    return await prisma.product.findUnique({
      where: { sku },
      include: {
        category: true,
      },
    });
  }

  static async getProductByBarcode(barcode: string) {
    return await prisma.product.findFirst({
      where: { 
        barcode,
        isActive: true 
      },
      include: {
        category: true,
      },
    });
  }

  static async updateProduct(id: string, data: UpdateProductInput) {
    return await prisma.product.update({
      where: { id },
      data: data.price ? { ...data, price: data.price } : data,
      include: {
        category: true,
      },
    });
  }

  static async deleteProduct(id: string) {
    return await prisma.product.update({
      where: { id },
      data: { isActive: false },
    });
  }

  static async getAllProducts() {
    return await prisma.product.findMany({
      where: { isActive: true },
      include: {
        category: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  static async getProductsByCategory(categoryId: string) {
    return await prisma.product.findMany({
      where: { 
        categoryId,
        isActive: true 
      },
      include: {
        category: true,
      },
      orderBy: { name: 'asc' },
    });
  }

  static async getLowStockProducts() {
    return await prisma.product.findMany({
      where: {
        isActive: true,
        stockQty: {
          lte: prisma.product.fields.minStock,
        },
      },
      include: {
        category: true,
      },
      orderBy: { stockQty: 'asc' },
    });
  }

  static async updateStock(id: string, quantity: number, operation: 'add' | 'subtract') {
    const product = await prisma.product.findUnique({
      where: { id },
    });

    if (!product) {
      throw new Error('Product not found');
    }

    const newStock = operation === 'add' 
      ? product.stockQty + quantity 
      : product.stockQty - quantity;

    if (newStock < 0) {
      throw new Error('Insufficient stock');
    }

    return await prisma.product.update({
      where: { id },
      data: { stockQty: newStock },
      include: {
        category: true,
      },
    });
  }

  static async searchProducts(query: string) {
    return await prisma.product.findMany({
      where: {
        isActive: true,
        OR: [
          { name: { contains: query } },
          { description: { contains: query } },
          { sku: { contains: query } },
          { barcode: { contains: query } },
        ],
      },
      include: {
        category: true,
      },
      orderBy: { name: 'asc' },
    });
  }
}
