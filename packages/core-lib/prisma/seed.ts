/// <reference types="node" />
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create users
  const admin = await prisma.user.create({
    data: {
      email: 'admin@pos.com',
      name: 'Admin User',
      role: 'ADMIN',
    },
  });

  const cashier = await prisma.user.create({
    data: {
      email: 'cashier@pos.com',
      name: 'John Cashier',
      role: 'CASHIER',
    },
  });

  // Create categories
  const foodCategory = await prisma.category.create({
    data: {
      name: 'Food & Beverages',
      description: 'Food items and drinks',
    },
  });

  const electronicsCategory = await prisma.category.create({
    data: {
      name: 'Electronics',
      description: 'Electronic devices and accessories',
    },
  });

  // Create products
  const products = await Promise.all([
    prisma.product.create({
      data: {
        name: 'Coffee',
        description: 'Fresh brewed coffee',
        price: 2.50,
        sku: 'COFFEE-001',
        barcode: '1234567890001',
        stockQty: 100,
        minStock: 10,
        categoryId: foodCategory.id,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Sandwich',
        description: 'Turkey and cheese sandwich',
        price: 5.99,
        sku: 'SAND-001',
        barcode: '1234567890002',
        stockQty: 50,
        minStock: 5,
        categoryId: foodCategory.id,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Wireless Mouse',
        description: 'Bluetooth wireless mouse',
        price: 29.99,
        sku: 'MOUSE-001',
        barcode: '1234567890003',
        stockQty: 25,
        minStock: 3,
        categoryId: electronicsCategory.id,
      },
    }),
    prisma.product.create({
      data: {
        name: 'USB Cable',
        description: 'USB-C to USB-A cable',
        price: 9.99,
        sku: 'CABLE-001',
        barcode: '1234567890004',
        stockQty: 75,
        minStock: 10,
        categoryId: electronicsCategory.id,
      },
    }),
  ]);

  // Create a customer
  const customer = await prisma.customer.create({
    data: {
      name: 'Jane Doe',
      email: 'jane.doe@email.com',
      phone: '+1234567890',
      address: '123 Main St, City, State 12345',
    },
  });

  console.log('✅ Database seeded successfully!');
  console.log(`Created:
  - ${2} users (admin, cashier)
  - ${2} categories
  - ${products.length} products
  - ${1} customer`);
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
