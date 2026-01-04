import React, { useState, useEffect } from 'react';
import './ProductCatalogue.css';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

function ProductCatalogue() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading products...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  return (
    <div className="product-catalogue">
      <h1 className="page-title">Product Catalogue</h1>
      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-name">{product.name}</div>
            <div className="product-price">₹{product.price} per unit</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductCatalogue;

