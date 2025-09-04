import { prisma } from '../database';
import type { CreateOrderInput, CreatePaymentInput, OrderStatus } from '../schemas';
import { ProductService } from './ProductService';

interface OrderItemData {
  productId: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export class OrderService {
  static async createOrder(data: CreateOrderInput) {
    // Calculate totals
    let subtotal = 0;
    const orderItems: OrderItemData[] = [];

    // Pre-validate products and calculate totals
    for (const item of data.items) {
      const product = await ProductService.getProductById(item.productId);
      if (!product) {
        throw new Error(`Product with ID ${item.productId} not found`);
      }

      // Check stock availability
      if (product.stockQty < item.quantity) {
        throw new Error(`Insufficient stock for product ${product.name}. Available: ${product.stockQty}, Requested: ${item.quantity}`);
      }

      const total = item.unitPrice * item.quantity;
      subtotal += total;

      orderItems.push({
        productId: item.productId,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        total,
      });
    }

    // Calculate tax (10% for example)
    const tax = subtotal * 0.1;
    const total = subtotal + tax - data.discount;

    // Generate order number
    const orderCount = await prisma.order.count();
    const orderNumber = `ORD-${(orderCount + 1).toString().padStart(6, '0')}`;

    try {
      // Create order first
      const order = await prisma.order.create({
        data: {
          orderNumber,
          subtotal,
          tax,
          discount: data.discount,
          total,
          customerId: data.customerId,
          userId: data.userId,
          paymentMethod: data.paymentMethod,
          notes: data.notes,
          orderItems: {
            create: orderItems,
          },
        },
        include: {
          orderItems: {
            include: {
              product: true,
            },
          },
          customer: true,
          user: true,
        },
      });

      // Update stock quantities after order creation
      for (const item of data.items) {
        await prisma.product.update({
          where: { id: item.productId },
          data: { 
            stockQty: {
              decrement: item.quantity
            }
          },
        });
      }

      return order;
      
    } catch (error) {
      console.error('Order creation failed:', error);
      throw error;
    }
  }

  static async getOrderById(id: string) {
    return await prisma.order.findUnique({
      where: { id },
      include: {
        orderItems: {
          include: {
            product: true,
          },
        },
        customer: true,
        user: true,
        payments: true,
      },
    });
  }

  static async getOrderByNumber(orderNumber: string) {
    return await prisma.order.findUnique({
      where: { orderNumber },
      include: {
        orderItems: {
          include: {
            product: true,
          },
        },
        customer: true,
        user: true,
        payments: true,
      },
    });
  }

  static async getAllOrders() {
    return await prisma.order.findMany({
      include: {
        orderItems: {
          include: {
            product: true,
          },
        },
        customer: true,
        user: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  static async getOrdersByUser(userId: string) {
    return await prisma.order.findMany({
      where: { userId },
      include: {
        orderItems: {
          include: {
            product: true,
          },
        },
        customer: true,
        user: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  static async getOrdersByCustomer(customerId: string) {
    return await prisma.order.findMany({
      where: { customerId },
      include: {
        orderItems: {
          include: {
            product: true,
          },
        },
        customer: true,
        user: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  static async updateOrderStatus(id: string, status: OrderStatus) {
    return await prisma.order.update({
      where: { id },
      data: { status },
      include: {
        orderItems: {
          include: {
            product: true,
          },
        },
        customer: true,
        user: true,
      },
    });
  }

  static async addPayment(data: CreatePaymentInput) {
    return await prisma.payment.create({
      data,
      include: {
        order: true,
      },
    });
  }

  static async getOrdersByDateRange(startDate: Date, endDate: Date) {
    return await prisma.order.findMany({
      where: {
        createdAt: {
          gte: startDate,
          lte: endDate,
        },
      },
      include: {
        orderItems: {
          include: {
            product: true,
          },
        },
        customer: true,
        user: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  static async getDailySales(date: Date) {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const orders = await this.getOrdersByDateRange(startOfDay, endOfDay);
    
    const totalSales = orders.reduce((sum: number, order) => sum + Number(order.total), 0);
    const totalOrders = orders.length;
    
    return {
      date,
      totalSales,
      totalOrders,
      orders,
    };
  }
}
