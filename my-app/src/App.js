import React, { useMemo, useState } from 'react';
import './styles/app.css';
import Layout from './Components/Layout';
import Header from './Components/Header';
import DashBoard from './Pages/DashBoard';
import AddProducts from './Pages/AddProducts';
import Billing from './Pages/Billing';
import Products from './Pages/Products';
import Transaction from './Pages/Transaction';
import { initialProducts } from './Data/products';
import Menu from './Components/Menu';

const navItems = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'products', label: 'Inventory' },
  { id: 'add', label: 'Add Medicine' },
  { id: 'billing', label: 'Create Bill' },
  { id: 'transactions', label: 'Transactions' },
];

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [products, setProducts] = useState(initialProducts);
  const [cart, setCart] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [customerName, setCustomerName] = useState('Walk-in Customer');

  const summary = useMemo(() => {
    const totalRevenue = transactions.reduce((sum, row) => sum + row.totalAmount, 0);
    const totalSales = transactions.length;
    const lowStockItems = products.filter((item) => item.stock <= 10).length;
    return {
      totalProducts: products.length,
      totalRevenue,
      totalSales,
      lowStockItems,
    };
  }, [products, transactions]);

  const addProduct = (product) => {
    const item = {
      id: `MED-${Date.now()}`,
      ...product,
    };
    setProducts((prev) => [item, ...prev]);
    setCurrentPage('products');
  };

  const updateStock = (productId, delta) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, stock: Math.max(item.stock + delta, 0) } : item
      )
    );
  };

  const addToCart = (productId, quantity = 1) => {
    const product = products.find((item) => item.id === productId);
    if (!product || product.stock < quantity) {
      return;
    }

    setCart((prev) => {
      const existing = prev.find((item) => item.id === productId);
      if (existing) {
        return prev.map((item) =>
          item.id === productId
            ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock) }
            : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const updateCartQty = (productId, quantity) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity: Math.min(quantity, products.find((p) => p.id === productId)?.stock ?? quantity) } : item
      )
    );
  };

  const removeCartItem = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const createBill = () => {
    if (!cart.length) {
      return;
    }

    const timestamp = new Date();
    const billTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const newTransaction = {
      id: `TX-${timestamp.getTime()}`,
      customer: customerName || 'Walk-in Customer',
      totalAmount: billTotal,
      createdAt: timestamp.toISOString(),
      items: cart,
    };

    setTransactions((prev) => [newTransaction, ...prev]);
    setCart([]);
    setCustomerName('Walk-in Customer');

    cart.forEach((item) => updateStock(item.id, -item.quantity));
    setCurrentPage('transactions');
  };

  return (
    <div className="csd">
    <Menu></Menu> 
    <Layout
      navItems={navItems}
      activePage={currentPage}
      onSelectPage={setCurrentPage}
    >
      <Header
        title="MedShop Owner Portal"
        subtitle="Add medicines, prepare bills, and review transaction history with dummy data."
      />
      {currentPage === 'dashboard' && (
        <DashBoard summary={summary} transactions={transactions.slice(0, 4)} />
      )}
      {currentPage === 'products' && (
        <Products products={products} cart={cart} onAddToCart={addToCart} />
      )}
      {currentPage === 'add' && (
        <AddProducts products={products} onAddProduct={addProduct} />
      )}
      {currentPage === 'billing' && (
        <Billing
          products={products}
          cart={cart}
          customerName={customerName}
          onCustomerChange={setCustomerName}
          onAddToCart={addToCart}
          onRemoveCartItem={removeCartItem}
          onUpdateCartQty={updateCartQty}
          onCreateBill={createBill}
        />
      )}
      {currentPage === 'transactions' && (
        <Transaction transactions={transactions} />
      )}
    </Layout>
    </div>
  );
}

export default App;
