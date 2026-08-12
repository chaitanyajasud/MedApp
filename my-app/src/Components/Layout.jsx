import React from 'react';

export default function Layout({ navItems, activePage, onSelectPage, children }) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <h2>MedShop</h2>
          <p className="small-text">Pharmacy owner dashboard</p>
        </div>

        <ul className="nav-list">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className={`nav-item ${item.id === activePage ? 'active' : ''}`}
                onClick={() => onSelectPage(item.id)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      <main className="main-panel">{children}</main>
    </div>
  );
}
