import React, { useState, useEffect } from 'react';
import './PlaceOrder.css';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

function PlaceOrder() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    product_name: '',
    quantity: '',
    buyer_name: '',
    delivery_address: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/products`);
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      const data = await response.json();
      setProducts(data);
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to load products' });
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const response = await fetch(`${API_BASE_URL}/api/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          product_name: formData.product_name,
          quantity: parseInt(formData.quantity),
          buyer_name: formData.buyer_name,
          delivery_address: formData.delivery_address
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to place order');
      }

      setMessage({
        type: 'success',
        text: `Order placed successfully! Your Order ID is: ${data.orderId}`
      });

      // Reset form
      setFormData({
        product_name: '',
        quantity: '',
        buyer_name: '',
        delivery_address: ''
      });
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="place-order">
      <h1 className="page-title">Place an Order</h1>
      <div className="order-form-container">
        <form onSubmit={handleSubmit} className="order-form">
          <div className="form-group">
            <label htmlFor="product_name">Product Name</label>
            <select
              id="product_name"
              name="product_name"
              value={formData.product_name}
              onChange={handleChange}
              required
            >
              <option value="">Select a product</option>
              {products.map((product) => (
                <option key={product.id} value={product.name}>
                  {product.name} - ₹{product.price}/unit
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="quantity">Quantity</label>
            <input
              type="number"
              id="quantity"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              min="1"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="buyer_name">Buyer Name</label>
            <input
              type="text"
              id="buyer_name"
              name="buyer_name"
              value={formData.buyer_name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="delivery_address">Delivery Address</label>
            <textarea
              id="delivery_address"
              name="delivery_address"
              value={formData.delivery_address}
              onChange={handleChange}
              rows="4"
              required
            />
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? 'Placing Order...' : 'Place Order'}
          </button>

          {message.text && (
            <div className={`message ${message.type}`}>
              {message.text}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default PlaceOrder;

