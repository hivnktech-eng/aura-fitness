import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';

// Pages
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ProductDetails from './pages/ProductDetails';
import Wishlist from './pages/Wishlist';
import Checkout from './pages/Checkout';
import PaymentGateway from './pages/PaymentGateway';
import Account from './pages/Account';
import LoginRegister from './pages/LoginRegister';
import Contact from './pages/Contact';
import Policies from './pages/Policies';
import AdminPanel from './pages/AdminPanel';

// Scroll to top helper
function ScrollToTop() {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#000000',
        color: '#ffffff'
      }}>
        {/* Global Navigation Header */}
        <Navbar />

        {/* Dynamic Page Views */}
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/payment" element={<PaymentGateway />} />
            <Route path="/account" element={<Account />} />
            <Route path="/login" element={<LoginRegister />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/policies/:type" element={<Policies />} />
            <Route path="/policies" element={<Policies />} />
            <Route path="/admin" element={<AdminPanel />} />
            {/* Fallback to home */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        {/* Floating Support Widget */}
        <WhatsAppFloat />

        {/* Global Footer */}
        <Footer />
      </div>
    </Router>
  );
}
