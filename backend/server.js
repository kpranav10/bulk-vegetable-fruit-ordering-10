const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Database setup
const dbPath = path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

// Initialize database
db.serialize(() => {
  // Create Products table
  db.run(`CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price REAL NOT NULL
  )`);

  // Create Orders table
  db.run(`CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_name TEXT NOT NULL,
    quantity INTEGER NOT NULL,
    buyer_name TEXT NOT NULL,
    delivery_address TEXT NOT NULL,
    status TEXT DEFAULT 'Pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Insert sample products if table is empty
  db.get('SELECT COUNT(*) as count FROM products', (err, row) => {
    if (row.count === 0) {
      const products = [
        { name: 'Tomato', price: 40 },
        { name: 'Potato', price: 30 },
        { name: 'Onion', price: 35 },
        { name: 'Carrot', price: 50 },
        { name: 'Cabbage', price: 25 },
        { name: 'Cauliflower', price: 45 },
        { name: 'Apple', price: 80 },
        { name: 'Banana', price: 60 },
        { name: 'Orange', price: 70 },
        { name: 'Mango', price: 100 }
      ];

      const stmt = db.prepare('INSERT INTO products (name, price) VALUES (?, ?)');
      products.forEach(product => {
        stmt.run(product.name, product.price);
      });
      stmt.finalize();
    }
  });
});

// API Routes

// Get all products
app.get('/api/products', (req, res) => {
  db.all('SELECT * FROM products ORDER BY name', (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// Place an order
app.post('/api/orders', (req, res) => {
  const { product_name, quantity, buyer_name, delivery_address } = req.body;

  if (!product_name || !quantity || !buyer_name || !delivery_address) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  db.run(
    'INSERT INTO orders (product_name, quantity, buyer_name, delivery_address, status) VALUES (?, ?, ?, ?, ?)',
    [product_name, quantity, buyer_name, delivery_address, 'Pending'],
    function(err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({
        orderId: this.lastID,
        message: 'Order placed successfully'
      });
    }
  );
});

// Get order status by Order ID
app.get('/api/orders/:orderId', (req, res) => {
  const orderId = req.params.orderId;

  db.get('SELECT * FROM orders WHERE id = ?', [orderId], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(row);
  });
});

// Get all orders (Admin)
app.get('/api/admin/orders', (req, res) => {
  db.all('SELECT * FROM orders ORDER BY created_at DESC', (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// Update order status (Admin)
app.put('/api/admin/orders/:orderId', (req, res) => {
  const orderId = req.params.orderId;
  const { status } = req.body;

  if (!status || (status !== 'Pending' && status !== 'Delivered')) {
    return res.status(400).json({ error: 'Status must be either Pending or Delivered' });
  }

  db.run(
    'UPDATE orders SET status = ? WHERE id = ?',
    [status, orderId],
    function(err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Order not found' });
      }
      res.json({ message: 'Order status updated successfully' });
    }
  );
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  db.close((err) => {
    if (err) {
      console.error(err.message);
    }
    console.log('Database connection closed.');
    process.exit(0);
  });
});

