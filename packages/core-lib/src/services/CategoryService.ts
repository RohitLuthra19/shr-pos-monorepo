import { prisma } from '../database.js';
import type { CreateCategoryInput, UpdateCategoryInput } from '../schemas.js';

export class CategoryService {
  static async createCategory(data: CreateCategoryInput) {
    return await prisma.category.create({
      data,
    });
  }

  static async getCategoryById(id: string) {
    return await prisma.category.findUnique({
      where: { id },
      include: {
        products: {
          where: { isActive: true },
        },
      },
    });
  }

  static async updateCategory(id: string, data: UpdateCategoryInput) {
    return await prisma.category.update({
      where: { id },
      data,
    });
  }

  static async deleteCategory(id: string) {
    return await prisma.category.update({
      where: { id },
      data: { isActive: false },
    });
  }

  static async getAllCategories() {
    return await prisma.category.findMany({
      where: { isActive: true },
      include: {
        products: {
          where: { isActive: true },
        },
      },
      orderBy: { name: 'asc' },
    });
  }
}
