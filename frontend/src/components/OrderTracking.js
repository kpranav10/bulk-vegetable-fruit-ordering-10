import React, { useState } from 'react';
import './OrderTracking.css';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

function OrderTracking() {
  const [orderId, setOrderId] = useState('');
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setOrder(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/orders/${orderId}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Order not found');
      }

      setOrder(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="order-tracking">
      <h1 className="page-title">Track Your Order</h1>
      <div className="tracking-container">
        <form onSubmit={handleSubmit} className="tracking-form">
          <div className="form-group">
            <label htmlFor="orderId">Order ID</label>
            <input
              type="number"
              id="orderId"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder="Enter your Order ID"
              required
            />
          </div>
          <button type="submit" className="track-btn" disabled={loading}>
            {loading ? 'Tracking...' : 'Track Order'}
          </button>
        </form>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {order && (
          <div className="order-details">
            <h2>Order Details</h2>
            <div className="detail-row">
              <span className="detail-label">Order ID:</span>
              <span className="detail-value">{order.id}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Product:</span>
              <span className="detail-value">{order.product_name}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Quantity:</span>
              <span className="detail-value">{order.quantity}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Buyer Name:</span>
              <span className="detail-value">{order.buyer_name}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Delivery Address:</span>
              <span className="detail-value">{order.delivery_address}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Status:</span>
              <span className={`detail-value status ${order.status.toLowerCase()}`}>
                {order.status}
              </span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Order Date:</span>
              <span className="detail-value">
                {new Date(order.created_at).toLocaleString()}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default OrderTracking;

