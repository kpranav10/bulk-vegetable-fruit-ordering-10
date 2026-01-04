import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import ProductCatalogue from './components/ProductCatalogue';
import PlaceOrder from './components/PlaceOrder';
import OrderTracking from './components/OrderTracking';
import AdminOrders from './components/AdminOrders';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <div className="nav-container">
            <Link to="/" className="nav-logo">
              🥬 Bulk Ordering
            </Link>
            <div className="nav-links">
              <Link to="/" className="nav-link">Products</Link>
              <Link to="/place-order" className="nav-link">Place Order</Link>
              <Link to="/track-order" className="nav-link">Track Order</Link>
              <Link to="/admin" className="nav-link admin-link">Admin</Link>
            </div>
          </div>
        </nav>
        <main className="main-content">
          <Routes>
            <Route path="/" element={<ProductCatalogue />} />
            <Route path="/place-order" element={<PlaceOrder />} />
            <Route path="/track-order" element={<OrderTracking />} />
            <Route path="/admin" element={<AdminOrders />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

