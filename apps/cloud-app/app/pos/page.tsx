"use client";

import { useState } from "react";
import { ProductCard, OrderSummary } from "ui-components";
import type { Product, Order } from "core-lib";

// Mock data - in a real app, this would come from your API
const mockProducts: Array<Product & { category: { name: string } }> = [
  {
    id: "1",
    name: "Coffee",
    description: "Fresh brewed coffee",
    price: 2.50,
    sku: "COFFEE-001",
    barcode: "1234567890001",
    stockQty: 100,
    minStock: 10,
    categoryId: "1",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
    category: { name: "Beverages" }
  },
  {
    id: "2",
    name: "Sandwich",
    description: "Ham and cheese sandwich",
    price: 8.50,
    sku: "SAND-001",
    barcode: "1234567890002",
    stockQty: 50,
    minStock: 5,
    categoryId: "1",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
    category: { name: "Food" }
  },
  {
    id: "3",
    name: "Laptop",
    description: "Gaming laptop",
    price: 999.99,
    sku: "LAPTOP-001",
    barcode: "1234567890003",
    stockQty: 2,
    minStock: 1,
    categoryId: "2",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
    category: { name: "Electronics" }
  }
];

const mockOrder: Order & {
  orderItems: Array<{
    id: string;
    quantity: number;
    unitPrice: number;
    total: number;
    product: {
      name: string;
      sku: string;
    };
  }>;
  customer: {
    name: string;
    email?: string | null;
  } | null;
  user: {
    name: string;
  };
} = {
  id: "order-1",
  orderNumber: "ORD-001",
  userId: "user-1",
  customerId: "customer-1",
  status: "PENDING",
  subtotal: 11.00,
  tax: 1.10,
  discount: 0,
  total: 12.10,
  paymentMethod: "CASH",
  notes: "Customer requested extra hot coffee",
  createdAt: new Date(),
  updatedAt: new Date(),
  orderItems: [
    {
      id: "item-1",
      quantity: 2,
      unitPrice: 2.50,
      total: 5.00,
      product: {
        name: "Coffee",
        sku: "COFFEE-001"
      }
    },
    {
      id: "item-2",
      quantity: 1,
      unitPrice: 8.50,
      total: 8.50,
      product: {
        name: "Sandwich",
        sku: "SAND-001"
      }
    }
  ],
  customer: {
    name: "John Doe",
    email: "john@example.com"
  },
  user: {
    name: "Jane Cashier"
  }
};

export default function POSPage() {
  const [cart, setCart] = useState<typeof mockOrder.orderItems>([]);

  const handleAddToCart = (product: typeof mockProducts[0]) => {
    const existingItem = cart.find(item => item.product.sku === product.sku);
    
    if (existingItem) {
      setCart(cart.map(item => 
        item.product.sku === product.sku 
          ? { ...item, quantity: item.quantity + 1, total: (item.quantity + 1) * item.unitPrice }
          : item
      ));
    } else {
      const newItem = {
        id: `item-${Date.now()}`,
        quantity: 1,
        unitPrice: product.price,
        total: product.price,
        product: {
          name: product.name,
          sku: product.sku
        }
      };
      setCart([...cart, newItem]);
    }
  };

  const handleUpdateQuantity = (itemId: string, newQuantity: number) => {
    setCart(cart.map(item => 
      item.id === itemId 
        ? { ...item, quantity: newQuantity, total: newQuantity * item.unitPrice }
        : item
    ));
  };

  const handleRemoveItem = (itemId: string) => {
    setCart(cart.filter(item => item.id !== itemId));
  };

  // Create current order from cart
  const currentOrder = {
    ...mockOrder,
    orderItems: cart,
    subtotal: cart.reduce((sum, item) => sum + item.total, 0),
    tax: cart.reduce((sum, item) => sum + item.total, 0) * 0.1,
    total: cart.reduce((sum, item) => sum + item.total, 0) * 1.1
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ marginBottom: "30px", color: "#333" }}>POS System Dashboard</h1>
      
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "30px" }}>
        {/* Products Section */}
        <div>
          <h2 style={{ marginBottom: "20px", color: "#555" }}>Products</h2>
          <div style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", 
            gap: "20px" 
          }}>
            {mockProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
                showAddToCart={true}
              />
            ))}
          </div>
        </div>

        {/* Order Summary Section */}
        <div>
          <h2 style={{ marginBottom: "20px", color: "#555" }}>Current Order</h2>
          <OrderSummary
            order={cart.length > 0 ? currentOrder : undefined}
            isEditable={true}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
          />
          
          {cart.length > 0 && (
            <div style={{ marginTop: "20px" }}>
              <button 
                style={{
                  width: "100%",
                  padding: "12px",
                  backgroundColor: "#4caf50",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  fontSize: "16px",
                  fontWeight: "bold",
                  cursor: "pointer"
                }}
                onClick={() => {
                  alert("Order placed successfully!");
                  setCart([]);
                }}
              >
                Complete Order
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Previous Orders Section */}
      <div style={{ marginTop: "40px" }}>
        <h2 style={{ marginBottom: "20px", color: "#555" }}>Recent Order</h2>
        <OrderSummary order={mockOrder} isEditable={false} />
      </div>
    </div>
  );
}
