import React from 'react';
import ProductForm from '../Components/ProductForm';

export default function AddProducts({ onAddProduct }) {
  return (
    <>
      <div className="card">
        <h2>Add medicine to inventory</h2>
        <p className="small-text">Enter medicine details, stock, and expiry information.</p>
      </div>
      <ProductForm onAddProduct={onAddProduct} />
    </>
  );
}
