import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import type { Product, Order } from "core-lib";

// For now, let's use the direct component imports to test
// import { ProductCard, OrderSummary } from "ui-components";

// Temporary inline components until module resolution works
const ProductCard = ({ product, onAddToCart, showAddToCart }: {
  product: Product & { category: { name: string } };
  onAddToCart?: (product: Product & { category: { name: string } }) => void;
  showAddToCart?: boolean;
}) => (
  <div style={{
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "15px",
    backgroundColor: "#fff",
    margin: "10px"
  }}>
    <h3 style={{ margin: "0 0 8px 0" }}>{product.name}</h3>
    <p style={{ margin: "0 0 8px 0", color: "#666" }}>{product.description}</p>
    <p style={{ margin: "0 0 10px 0", fontSize: "18px", fontWeight: "bold" }}>
      ${product.price.toFixed(2)}
    </p>
    <p style={{ margin: "0 0 10px 0", fontSize: "12px", color: "#666" }}>
      Stock: {product.stockQty} | Category: {product.category.name}
    </p>
    {showAddToCart && onAddToCart && (
      <button
        onClick={() => onAddToCart(product)}
        style={{
          backgroundColor: "#2196f3",
          color: "white",
          border: "none",
          padding: "8px 16px",
          borderRadius: "4px",
          cursor: "pointer"
        }}
      >
        Add to Cart
      </button>
    )}
  </div>
);

const OrderSummary = ({ 
  order, 
  isEditable,
  onUpdateQuantity, 
  onRemoveItem 
}: {
  order?: Order & {
    orderItems: Array<{
      id: string;
      quantity: number;
      unitPrice: number;
      total: number;
      product: { name: string; sku: string; };
    }>;
    user: { name: string; };
  };
  isEditable?: boolean;
  onUpdateQuantity?: (itemId: string, newQuantity: number) => void;
  onRemoveItem?: (itemId: string) => void;
}) => {
  if (!order) {
    return (
      <div style={{ padding: "20px", textAlign: "center", color: "#666" }}>
        No order selected
      </div>
    );
  }

  const formatCurrency = (amount: number) => `$${amount.toFixed(2)}`;

  return (
    <div style={{
      border: "1px solid #ddd",
      borderRadius: "8px",
      padding: "20px",
      backgroundColor: "#fff"
    }}>
      <h3>Order #{order.orderNumber || "NEW"}</h3>
      <p>Cashier: {order.user.name}</p>
      
      <div style={{ marginTop: "15px" }}>
        <h4>Items:</h4>
        {order.orderItems.map((item) => (
          <div key={item.id} style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "5px 0",
            borderBottom: "1px solid #eee"
          }}>
            <div>
              <div>{item.product.name}</div>
              <div style={{ fontSize: "12px", color: "#666" }}>
                {formatCurrency(item.unitPrice)} each
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              {isEditable && onUpdateQuantity ? (
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) => onUpdateQuantity(item.id, parseInt(e.target.value) || 1)}
                  style={{ width: "50px", padding: "2px", textAlign: "center" }}
                />
              ) : (
                <span>Qty: {item.quantity}</span>
              )}
              <span style={{ fontWeight: "bold" }}>{formatCurrency(item.total)}</span>
              {isEditable && onRemoveItem && (
                <button
                  onClick={() => onRemoveItem(item.id)}
                  style={{
                    backgroundColor: "#f44336",
                    color: "white",
                    border: "none",
                    padding: "2px 6px",
                    borderRadius: "3px",
                    cursor: "pointer"
                  }}
                >
                  ×
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
      
      <div style={{ marginTop: "15px", paddingTop: "15px", borderTop: "1px solid #eee" }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span>Subtotal:</span>
          <span>{formatCurrency(order.subtotal)}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span>Tax:</span>
          <span>{formatCurrency(order.tax)}</span>
        </div>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          fontWeight: "bold",
          fontSize: "18px",
          marginTop: "5px",
          paddingTop: "5px",
          borderTop: "1px solid #ddd"
        }}>
          <span>Total:</span>
          <span>{formatCurrency(order.total)}</span>
        </div>
      </div>
    </div>
  );
};

// Mock data (in a real app, this would come from the main process via IPC)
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
  user: {
    name: string;
  };
} = {
  id: "order-1",
  orderNumber: "ORD-001",
  userId: "user-1",
  customerId: null,
  status: "PENDING",
  subtotal: 11.00,
  tax: 1.10,
  discount: 0,
  total: 12.10,
  paymentMethod: "CASH",
  notes: "Desktop POS order",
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
    }
  ],
  user: {
    name: "Desktop Cashier"
  }
};

function DesktopPOSApp() {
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
      <h1 style={{ marginBottom: "30px", color: "#333" }}>Desktop POS System</h1>
      
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        {/* Products Section */}
        <div>
          <h2 style={{ marginBottom: "20px", color: "#555" }}>Products</h2>
          <div style={{ maxHeight: "400px", overflowY: "auto" }}>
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
    </div>
  );
}

// Initialize the React app
const root = createRoot(document.getElementById('root')!);
root.render(<DesktopPOSApp />);
