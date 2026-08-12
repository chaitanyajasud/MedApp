import React from 'react';
import BillSummary from '../Components/BillSummary';

export default function Billing({
  products,
  cart,
  customerName,
  onCustomerChange,
  onAddToCart,
  onRemoveCartItem,
  onUpdateCartQty,
  onCreateBill,
}) {
  return (
    <>
      <div className="card">
        <h2>Create a new bill</h2>
        <p className="small-text">Select medicines, set quantities, and finalize the sale.</p>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="field">
            <label>Customer name</label>
            <input
              type="text"
              value={customerName}
              onChange={(e) => onCustomerChange(e.target.value)}
              placeholder="Enter customer name"
            />
          </div>

          <h2 style={{ marginTop: '24px' }}>Available medicines</h2>
          <div className="table-wrapper">
            <table className="table billing-table">
              <thead>
                <tr>
                  <th>Medicine</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Qty</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {products.map((item) => (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>₹{item.price}</td>
                    <td>{item.stock}</td>
                    <td>{item.stock > 0 ? 1 : 0}</td>
                    <td>
                      <button
                        type="button"
                        className="button-secondary"
                        disabled={item.stock === 0}
                        onClick={() => onAddToCart(item.id, 1)}
                      >
                        Add
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <h2>Bill cart</h2>
          {cart.length ? (
            <div className="table-wrapper">
              <table className="table billing-table">
                <thead>
                  <tr>
                    <th>Medicine</th>
                    <th>Qty</th>
                    <th>Price</th>
                    <th>Total</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map((item) => (
                    <tr key={item.id}>
                      <td>{item.name}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <button
                            type="button"
                            className="button-secondary"
                            disabled={item.quantity <= 1}
                            onClick={() => onUpdateCartQty(item.id, item.quantity - 1)}
                            style={{ width: '32px', height: '32px', padding: 0 }}
                          >
                            -
                          </button>
                          <input
                            type="number"
                            min="1"
                            max={item.stock}
                            value={item.quantity}
                            onChange={(e) => onUpdateCartQty(item.id, Number(e.target.value))}
                            style={{ width: '64px', padding: '8px', borderRadius: '10px', border: '1px solid var(--border)' }}
                          />
                          <button
                            type="button"
                            className="button-secondary"
                            disabled={item.quantity >= item.stock}
                            onClick={() => onUpdateCartQty(item.id, item.quantity + 1)}
                            style={{ width: '32px', height: '32px', padding: 0 }}
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td>₹{item.price}</td>
                      <td>₹{(item.price * item.quantity).toFixed(2)}</td>
                      <td>
                        <button type="button" className="button-danger" onClick={() => onRemoveCartItem(item.id)}>
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="button-group" style={{ marginTop: '20px' }}>
                <button type="button" className="button" onClick={onCreateBill}>
                  Complete sale
                </button>
              </div>
            </div>
          ) : (
            <p className="small-text">No items in the bill cart yet. Add medicines from the table.</p>
          )}

          <div style={{ marginTop: '24px' }}>
            <BillSummary cart={cart} />
          </div>
        </div>
      </div>
    </>
  );
}
