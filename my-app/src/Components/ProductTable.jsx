import React, { useState } from 'react';

export default function ProductTable({
  products,
  cartItems = [],
  onAddToCart,
  actionLabel = 'Add',
  showActions = false,
  hideStock = false,
}) {
  const [quantities, setQuantities] = useState({});

  const handleQtyChange = (id, value) => {
    setQuantities((prev) => ({ ...prev, [id]: Number(value) }));
  };

  const getCartQuantity = (id) => {
    const cartItem = cartItems.find((item) => item.id === id);
    return cartItem ? cartItem.quantity : 0;
  };

  return (
    <div className="table-wrapper">
      <table className="table">
        <thead>
          <tr>
            <th>Medicine</th>
            <th>Category</th>
            <th>Price</th>
            {!hideStock && <th>Stock</th>}
            {showActions && <th>Action</th>}
          </tr>
        </thead>
        <tbody>
          {products.map((item) => {
            const cartQuantity = getCartQuantity(item.id);
            return (
              <tr key={item.id}>
                <td>
                  <strong>{item.name}</strong>
                  <div className="small-text">ID {item.id}</div>
                </td>
                <td>{item.category}</td>
                <td>₹{item.price}</td>
                {!hideStock && <td>{item.stock}</td>}
                {showActions && (
                  <td>
                    {cartQuantity > 0 ? (
                      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        <span className="badge success">Added {cartQuantity}</span>
                        <button
                          type="button"
                          className="button-secondary"
                          onClick={() => onAddToCart(item.id, 1)}
                          disabled={item.stock <= cartQuantity}
                        >
                          +
                        </button>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        <input
                          type="number"
                          min="1"
                          max={item.stock}
                          value={quantities[item.id] || 1}
                          onChange={(e) => handleQtyChange(item.id, e.target.value)}
                          style={{ width: '72px', padding: '10px', borderRadius: '12px', border: '1px solid rgba(38,50,56,0.12)' }}
                        />
                        <button
                          type="button"
                          className="button-secondary"
                          onClick={() => onAddToCart(item.id, quantities[item.id] || 1)}
                          disabled={item.stock === 0}
                        >
                          {actionLabel}
                        </button>
                      </div>
                    )}
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
