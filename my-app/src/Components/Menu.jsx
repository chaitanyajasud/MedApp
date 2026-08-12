import React from 'react';

export default function Menu() {
  return (
    <nav className="top-menu">
      <div className="menu-brand">
        <span className="menu-title">Menu</span>
      </div>

      <ul className="menu-list">
        <li className="menu-item">
          <button type="button">Home</button>
        </li>
        <li className="menu-item">
          <button type="button">User Manager</button>
        </li>
        <li className="menu-item">
          <button type="button">Reports</button>
        </li>
      </ul>

      <div className="menu-actions">
        <button type="button" className="icon-button" aria-label="Settings">
          <span className="icon">⚙️</span>
        </button>
      </div>
    </nav>
  );
}
