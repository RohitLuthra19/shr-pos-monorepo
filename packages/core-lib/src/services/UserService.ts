import { prisma } from '../database.js';
import type { CreateUserInput, UpdateUserInput, UserRole } from '../schemas.js';

export class UserService {
  static async createUser(data: CreateUserInput) {
    return await prisma.user.create({
      data,
    });
  }

  static async getUserById(id: string) {
    return await prisma.user.findUnique({
      where: { id },
    });
  }

  static async getUserByEmail(email: string) {
    return await prisma.user.findUnique({
      where: { email },
    });
  }

  static async updateUser(id: string, data: UpdateUserInput) {
    return await prisma.user.update({
      where: { id },
      data,
    });
  }

  static async deleteUser(id: string) {
    return await prisma.user.update({
      where: { id },
      data: { isActive: false },
    });
  }

  static async getAllUsers() {
    return await prisma.user.findMany({
      where: { isActive: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  static async getUsersByRole(role: UserRole) {
    return await prisma.user.findMany({
      where: { 
        role,
        isActive: true 
      },
      orderBy: { createdAt: 'desc' },
    });
  }
}
