import express, { Request, Response } from "express";
import cors from "cors";
import { 
  UserService, 
  ProductService, 
  CategoryService, 
  CustomerService, 
  OrderService,
  initializeDatabase,
  CreateUserInput,
  CreateProductInput,
  CreateCategoryInput,
  CreateCustomerInput,
  CreateOrderInput
} from "core-lib";

const app = express();
const port = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize database on startup
initializeDatabase().catch(console.error);

// Health check endpoint
app.get("/ping", (_req: Request, res: Response) => {
  res.json({ message: "pong", timestamp: new Date().toISOString() });
});

// User endpoints
app.get("/api/users", async (_req: Request, res: Response) => {
  try {
    const users = await UserService.getAllUsers();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

app.get("/api/users/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: "User ID is required" });
    }
    
    const user = await UserService.getUserById(id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch user" });
  }
});

app.post("/api/users", async (req: Request, res: Response) => {
  try {
    const userData: CreateUserInput = req.body;
    const user = await UserService.createUser(userData);
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ error: "Failed to create user" });
  }
});

app.put("/api/users/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: "User ID is required" });
    }
    
    const user = await UserService.updateUser(id, req.body);
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: "Failed to update user" });
  }
});

app.delete("/api/users/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: "User ID is required" });
    }
    
    await UserService.deleteUser(id);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: "Failed to delete user" });
  }
});

// Product endpoints
app.get("/api/products", async (_req: Request, res: Response) => {
  try {
    const products = await ProductService.getAllProducts();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

app.get("/api/products/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: "Product ID is required" });
    }
    
    const product = await ProductService.getProductById(id);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch product" });
  }
});

app.get("/api/products/barcode/:barcode", async (req: Request, res: Response) => {
  try {
    const { barcode } = req.params;
    if (!barcode) {
      return res.status(400).json({ error: "Barcode is required" });
    }
    
    const product = await ProductService.getProductByBarcode(barcode);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch product" });
  }
});

app.get("/api/products/search/:query", async (req: Request, res: Response) => {
  try {
    const { query } = req.params;
    if (!query) {
      return res.status(400).json({ error: "Search query is required" });
    }
    
    const products = await ProductService.searchProducts(query);
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: "Failed to search products" });
  }
});

app.post("/api/products", async (req: Request, res: Response) => {
  try {
    const productData: CreateProductInput = req.body;
    const product = await ProductService.createProduct(productData);
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ error: "Failed to create product" });
  }
});

app.put("/api/products/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: "Product ID is required" });
    }
    
    const product = await ProductService.updateProduct(id, req.body);
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: "Failed to update product" });
  }
});

app.delete("/api/products/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: "Product ID is required" });
    }
    
    await ProductService.deleteProduct(id);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: "Failed to delete product" });
  }
});

// Category endpoints
app.get("/api/categories", async (_req: Request, res: Response) => {
  try {
    const categories = await CategoryService.getAllCategories();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch categories" });
  }
});

app.post("/api/categories", async (req: Request, res: Response) => {
  try {
    const categoryData: CreateCategoryInput = req.body;
    const category = await CategoryService.createCategory(categoryData);
    res.status(201).json(category);
  } catch (error) {
    res.status(500).json({ error: "Failed to create category" });
  }
});

// Customer endpoints
app.get("/api/customers", async (_req: Request, res: Response) => {
  try {
    const customers = await CustomerService.getAllCustomers();
    res.json(customers);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch customers" });
  }
});

app.get("/api/customers/search/:query", async (req: Request, res: Response) => {
  try {
    const { query } = req.params;
    if (!query) {
      return res.status(400).json({ error: "Search query is required" });
    }
    
    const customers = await CustomerService.searchCustomers(query);
    res.json(customers);
  } catch (error) {
    res.status(500).json({ error: "Failed to search customers" });
  }
});

app.post("/api/customers", async (req: Request, res: Response) => {
  try {
    const customerData: CreateCustomerInput = req.body;
    const customer = await CustomerService.createCustomer(customerData);
    res.status(201).json(customer);
  } catch (error) {
    res.status(500).json({ error: "Failed to create customer" });
  }
});

// Order endpoints
app.get("/api/orders", async (_req: Request, res: Response) => {
  try {
    const orders = await OrderService.getAllOrders();
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});

app.get("/api/orders/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: "Order ID is required" });
    }
    
    const order = await OrderService.getOrderById(id);
    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch order" });
  }
});

app.post("/api/orders", async (req: Request, res: Response) => {
  try {
    const orderData: CreateOrderInput = req.body;
    console.log("🔄 Creating order:", JSON.stringify(orderData, null, 2));
    
    const order = await OrderService.createOrder(orderData);
    console.log("✅ Order created successfully:", order.id);
    
    res.status(201).json(order);
  } catch (error: any) {
    console.error("❌ Order creation failed:", error);
    const errorMessage = error.message || "Failed to create order";
    res.status(500).json({ 
      error: errorMessage,
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined 
    });
  }
});

app.put("/api/orders/:id/status", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    if (!id) {
      return res.status(400).json({ error: "Order ID is required" });
    }
    
    if (!status) {
      return res.status(400).json({ error: "Status is required" });
    }
    
    const order = await OrderService.updateOrderStatus(id, status);
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: "Failed to update order status" });
  }
});

// Sales analytics endpoint
app.get("/api/sales/daily/:date", async (req: Request, res: Response) => {
  try {
    const { date } = req.params;
    if (!date) {
      return res.status(400).json({ error: "Date is required" });
    }
    
    const dateObj = new Date(date);
    if (isNaN(dateObj.getTime())) {
      return res.status(400).json({ error: "Invalid date format" });
    }
    
    const sales = await OrderService.getDailySales(dateObj);
    res.json(sales);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch daily sales" });
  }
});

app.listen(port, () => {
  console.log(`🚀 POS API Server running on http://localhost:${port}`);
  console.log(`📊 Health check: http://localhost:${port}/ping`);
  console.log(`📚 API docs: http://localhost:${port}/api`);
});
