const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Serve all frontend files (adjust the folder path as needed)
app.use(express.static(path.join(__dirname, '..')));

// Simple test API route
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from backend!' });
});

// Signup route
app.post('/api/signup', (req, res) => {
  const { name, email, password } = req.body;
  console.log('Received signup:', { name, email, password });
  res.json({ success: true, message: 'Signup data received' });
});

// Contact form route
app.post('/api/contact', (req, res) => {
  const { name, email, message, submittedAt } = req.body;
  console.log('Contact message received:', { name, email, message, submittedAt });
  res.json({ success: true, message: "Contact message received." });
});

// In-memory cart data (demo only)
let cartData = [
  // Example: { name: "Sample Item", price: "$100.00", images: ["img1.jpg"] }
];

// Get cart items
app.get('/api/cart', (req, res) => {
  res.json(cartData);
});
// Add item to cart
app.post('/api/cart/add', (req, res) => {
    const item = req.body;
  
    if (!item || !item.name) {
      return res.json({ success: false, message: "Invalid product data" });
    }
  
    cartData.push(item); // `cartData` is your in-memory cart array
  
    res.json({ success: true, message: "Item added to cart", cart: cartData });
  });
  
  
// Remove cart item by index
app.post('/api/cart/remove', (req, res) => {
  const { index } = req.body;
  if (typeof index === 'number' && index >= 0 && index < cartData.length) {
    cartData.splice(index, 1);
    res.json({ success: true });
  } else {
    res.json({ success: false, message: "Invalid index" });
  }
});

// Checkout route
const orders = [];

app.post('/api/checkout', (req, res) => {
  const { name, email, phone, address, timestamp } = req.body;
  if (!name || !email || !phone || !address) {
    return res.json({ success: false, message: "All fields are required." });
  }
  orders.push({ name, email, phone, address, timestamp });
  console.log("New Order Received:", orders[orders.length - 1]);
  res.json({ success: true, message: "Order received" });
});

// Start the server only once
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
