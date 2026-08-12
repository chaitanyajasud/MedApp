import React, { useState } from 'react';

const categories = ['Pain Relief', 'Cold & Flu', 'Supplements', 'Digestive', 'First Aid'];

export default function ProductForm({ onAddProduct }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [price, setPrice] = useState(0);
  const [stock, setStock] = useState(0);
  const [expiry, setExpiry] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!name.trim() || price <= 0 || stock <= 0) {
      return;
    }

    onAddProduct({ name: name.trim(), category, price: Number(price), stock: Number(stock), expiry });
    setName('');
    setPrice(0);
    setStock(0);
    setExpiry('');
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Add new medicine</h2>
      <div className="form-grid">
        <label className="field">
          <span>Medicine Name</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Paracetamol 500mg"
          />
        </label>

        <label className="field">
          <span>Category</span>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Price (₹)</span>
          <input
            type="number"
            min="0"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </label>

        <label className="field">
          <span>Stock</span>
          <input
            type="number"
            min="0"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
          />
        </label>

        <label className="field">
          <span>Expiry Date</span>
          <input
            type="date"
            value={expiry}
            onChange={(e) => setExpiry(e.target.value)}
          />
        </label>
      </div>

      <div className="button-group" style={{ marginTop: '16px' }}>
        <button type="submit" className="button">
          Save medicine
        </button>
      </div>
    </form>
  );
}
