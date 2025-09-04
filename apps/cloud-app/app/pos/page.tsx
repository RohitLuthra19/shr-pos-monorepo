"use client";

import { useState, useEffect } from "react";
import { ProductCard, OrderSummary } from "ui-components";
import type { Product, Order, User } from "core-lib";
import { apiService, APIError } from "../../lib/api";

export default function POSPage() {
  // State for data from API
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cart, setCart] = useState<Array<{
    id: string;
    quantity: number;
    unitPrice: number;
    total: number;
    product: {
      name: string;
      sku: string;
    };
  }>>([]);

  // Fetch data from API on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Test API connection first
        await apiService.ping();
        console.log("✅ API connection successful");

        // Fetch products, orders, and users in parallel
        const [productsData, ordersData, usersData] = await Promise.all([
          apiService.getProducts(),
          apiService.getOrders(),
          apiService.getUsers()
        ]);

        setProducts(productsData);
        setOrders(ordersData);
        setUsers(usersData);
        console.log(`📦 Loaded ${productsData.length} products, ${ordersData.length} orders, and ${usersData.length} users from API`);
        
      } catch (err) {
        console.error("❌ API Error:", err);
        if (err instanceof APIError) {
          setError(`API Error (${err.status}): ${err.message}`);
        } else {
          setError("Failed to connect to API. Make sure the web-api server is running on http://localhost:3001");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleAddToCart = (product: Product) => {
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

  const handleCompleteOrder = async () => {
    if (cart.length === 0) return;
    if (users.length === 0) {
      alert("No users available. Cannot create order.");
      return;
    }

    try {
      // Use the first available user (in a real app, this would come from auth)
      const currentUser = users.find(u => u.role === 'CASHIER') || users[0];
      
      if (!currentUser) {
        alert("No valid user found. Cannot create order.");
        return;
      }
      
      // Create order through API
      const orderData = {
        userId: currentUser.id,
        customerId: undefined, // Optional customer
        items: cart.map(item => ({
          productId: products.find(p => p.sku === item.product.sku)?.id || "",
          quantity: item.quantity,
          unitPrice: item.unitPrice
        })),
        discount: 0,
        paymentMethod: "CASH",
        notes: `Order placed via POS interface by ${currentUser.name}`
      };

      console.log("📝 Creating order:", orderData);
      const newOrder = await apiService.createOrder(orderData);
      console.log("✅ Order created:", newOrder);
      
      alert(`Order ${newOrder.orderNumber || newOrder.id} placed successfully!`);
      setCart([]); // Clear cart
      
      // Refresh orders list
      const updatedOrders = await apiService.getOrders();
      setOrders(updatedOrders);
      
    } catch (err) {
      console.error("❌ Order creation failed:", err);
      if (err instanceof APIError) {
        alert(`Order failed: ${err.message}`);
      } else {
        alert("Failed to place order. Please try again.");
      }
    }
  };

  // Create current order from cart for display
  const currentOrder = cart.length > 0 ? {
    id: "current",
    orderNumber: "NEW",
    userId: "demo-user",
    customerId: null,
    status: "DRAFT" as const,
    subtotal: cart.reduce((sum, item) => sum + item.total, 0),
    tax: cart.reduce((sum, item) => sum + item.total, 0) * 0.1,
    discount: 0,
    total: cart.reduce((sum, item) => sum + item.total, 0) * 1.1,
    paymentMethod: "CASH" as const,
    notes: null,
    createdAt: new Date(),
    updatedAt: new Date(),
    orderItems: cart,
    customer: null,
    user: { name: "Demo User" }
  } : undefined;

  if (loading) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h1>POS System Dashboard</h1>
        <p>Loading data from API...</p>
        <div style={{ margin: "20px 0" }}>🔄 Connecting to http://localhost:3001</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h1>POS System Dashboard</h1>
        <div style={{ 
          padding: "20px", 
          backgroundColor: "#fee", 
          border: "1px solid #fcc", 
          borderRadius: "8px",
          margin: "20px 0"
        }}>
          <h3>❌ Connection Error</h3>
          <p>{error}</p>
          <p><strong>To fix this:</strong></p>
          <ol style={{ textAlign: "left", display: "inline-block" }}>
            <li>Make sure you&apos;ve run <code>pnpm run start:web-full</code></li>
            <li>Or start the API manually: <code>cd apps/web-api && pnpm dev</code></li>
            <li>Check that the API is running on http://localhost:3001/ping</li>
          </ol>
          <button 
            onClick={() => window.location.reload()} 
            style={{
              padding: "10px 20px",
              backgroundColor: "#007cba",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              marginTop: "10px"
            }}
          >
            🔄 Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ marginBottom: "30px", color: "#333" }}>POS System Dashboard</h1>
      
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "30px" }}>
        {/* Products Section */}
        <div>
          <h2 style={{ marginBottom: "20px", color: "#555" }}>
            Products ({products.length} loaded from API)
          </h2>
          <div style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", 
            gap: "20px" 
          }}>
            {products.map((product: Product) => (
              <ProductCard
                key={product.id}
                product={{ ...product, category: { name: "General" } }}
                onAddToCart={handleAddToCart}
                showAddToCart={true}
              />
            ))}
          </div>
          {products.length === 0 && (
            <p style={{ textAlign: "center", color: "#666", fontStyle: "italic" }}>
              No products available. Add some products through the API or check the database.
            </p>
          )}
        </div>

        {/* Order Summary Section */}
        <div>
          <h2 style={{ marginBottom: "20px", color: "#555" }}>Current Order</h2>
          <OrderSummary
            order={currentOrder}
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
                onClick={handleCompleteOrder}
              >
                Complete Order (API)
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Recent Orders Section */}
      <div style={{ marginTop: "40px" }}>
        <h2 style={{ marginBottom: "20px", color: "#555" }}>
          Recent Orders ({orders.length} from API)
        </h2>
        {orders.length > 0 ? (
          <div style={{ display: "grid", gap: "20px" }}>
            {orders.slice(0, 3).map(order => (
              <div key={order.id} style={{ 
                border: "1px solid #ddd", 
                borderRadius: "8px", 
                padding: "15px",
                backgroundColor: "#f9f9f9"
              }}>
                <h3>Order {order.orderNumber || order.id}</h3>
                <p>Status: <strong>{order.status}</strong></p>
                <p>Total: <strong>${order.total.toFixed(2)}</strong></p>
                <p>Created: {new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ textAlign: "center", color: "#666", fontStyle: "italic" }}>
            No orders found. Place an order to see it here.
          </p>
        )}
      </div>
      
      {/* API Status */}
      <div style={{ marginTop: "40px", padding: "15px", backgroundColor: "#e8f5e8", borderRadius: "8px" }}>
        <h3 style={{ color: "#2e7d32", margin: "0 0 10px 0" }}>✅ API Integration Active</h3>
        <p style={{ margin: 0, fontSize: "14px", color: "#1b5e20" }}>
          This page is now calling your REST API at <code>http://localhost:3001/api/*</code>
          <br />
          Data is loaded from the database via the web-api service.
        </p>
      </div>
    </div>
  );
}
