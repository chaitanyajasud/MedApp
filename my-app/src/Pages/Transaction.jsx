import React from 'react';

export default function Transaction({ transactions }) {
  return (
    <>
      <div className="card">
        <h2>Transaction history</h2>
        <p className="small-text">Review bills created with the medical shop billing flow.</p>
      </div>
      <div className="card">
        {transactions.length ? (
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  <th>Invoice</th>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((tx) => (
                  <tr key={tx.id}>
                    <td>{tx.id}</td>
                    <td>{tx.customer}</td>
                    <td>{tx.items.length}</td>
                    <td>₹{tx.totalAmount.toFixed(2)}</td>
                    <td>{new Date(tx.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="small-text">No transaction records yet. Generate a bill to create a transaction.</p>
        )}
      </div>
    </>
  );
}
