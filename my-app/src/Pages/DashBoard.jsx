import React from 'react';

export default function DashBoard({ summary, transactions }) {
  return (
    <>
      <div className="grid-2">
        <div className="card">
          <h2>Quick overview</h2>
          <div style={{ display: 'grid', gap: '14px' }}>
            <div>
              <strong>{summary.totalProducts}</strong>
              <p className="small-text">Medicines in inventory</p>
            </div>
            <div>
              <strong>₹{summary.totalRevenue.toFixed(2)}</strong>
              <p className="small-text">Total revenue</p>
            </div>
            <div>
              <strong>{summary.totalSales}</strong>
              <p className="small-text">Transactions completed</p>
            </div>
            <div>
              <strong>{summary.lowStockItems}</strong>
              <p className="small-text">Low stock alerts</p>
            </div>
          </div>
        </div>

        <div className="card">
          <h2>Owner notes</h2>
          <p className="small-text">
            Use the inventory page to manage medicine stock, then create bills from the billing page.
            Transactions are stored in the app state and can be viewed from the transaction history.
          </p>
        </div>
      </div>

      <div className="card">
        <h2>Recent transactions</h2>
        {transactions.length ? (
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  <th>Invoice</th>
                  <th>Customer</th>
                  <th>Total</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((tx) => (
                  <tr key={tx.id}>
                    <td>{tx.id}</td>
                    <td>{tx.customer}</td>
                    <td>₹{tx.totalAmount.toFixed(2)}</td>
                    <td>{new Date(tx.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="small-text">No transactions yet. Create a bill from the Create Bill page.</p>
        )}
      </div>
    </>
  );
}
