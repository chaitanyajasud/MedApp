import React from 'react';

export default function BillSummary({ cart }) {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const vat = subtotal * 0.12;
  const total = subtotal + vat;

  return (
    <div className="card">
      <h2>Bill summary</h2>
      <div className="table-wrapper">
        <table className="table">
          <tbody>
            <tr>
              <td>Items</td>
              <td>{cart.length}</td>
            </tr>
            <tr>
              <td>Subtotal</td>
              <td>₹{subtotal.toFixed(2)}</td>
            </tr>
            <tr>
              <td>Tax (12%)</td>
              <td>₹{vat.toFixed(2)}</td>
            </tr>
            <tr>
              <td>
                <strong>Total</strong>
              </td>
              <td>
                <strong>₹{total.toFixed(2)}</strong>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
