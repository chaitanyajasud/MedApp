import React, { useMemo, useState } from 'react';
import ProductTable from '../Components/ProductTable';

export default function Products({ products, cart, onAddToCart }) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return products;
    return products.filter((product) =>
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.id.toLowerCase().includes(query)
    );
  }, [products, searchQuery]);

  return (
    <>
      <div className="card">
        <h2>Inventory</h2>
        <p className="small-text">Browse available medicines and quickly add them to a bill.</p>
      </div>
      <div className="card">
        <div className="field" style={{ marginBottom: '18px' }}>
          <label>Search medicine</label>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, category, or ID"
            className="search-input"
          />
        </div>
        <ProductTable products={filteredProducts} cartItems={cart} onAddToCart={onAddToCart} showActions actionLabel="Add" />
        {!filteredProducts.length && (
          <p className="small-text" style={{ marginTop: '16px' }}>
            No medicines matched your search. Try another name, category, or ID.
          </p>
        )}
      </div>
    </>
  );
}
