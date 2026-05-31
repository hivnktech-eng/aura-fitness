import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { ShoppingBag, Heart, User, Menu, X, ShieldAlert } from 'lucide-react';
import CartDrawer from './CartDrawer';

export default function Navbar() {
  const { cart, wishlist, currentUser } = useStore();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const totalCartItems = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <>
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid #141414',
        fontFamily: 'var(--font-secondary)'
      }}>
        <div className="luxury-container" style={{
          height: '80px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          {/* Mobile Menu Icon */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{ display: 'none', color: '#fff', cursor: 'pointer' }}
            className="mobile-menu-btn"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Brand Logo */}
          <Link to="/" style={{
            fontSize: '1.25rem',
            fontWeight: 300,
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            AURA <span style={{ fontWeight: 200, color: '#666', fontSize: '0.9rem' }}>ATHLETICS</span>
          </Link>

          {/* Desktop Nav Items */}
          <nav className="desktop-nav" style={{
            display: 'flex',
            gap: '2.5rem'
          }}>
            <Link to="/" className="hover-underline" style={{ fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 300 }}>Home</Link>
            <Link to="/catalog" className="hover-underline" style={{ fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 300 }}>Catalog</Link>
            <Link to="/contact" className="hover-underline" style={{ fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 300 }}>Concierge</Link>
            <Link to="/admin" className="hover-underline" style={{
              fontSize: '0.8rem', 
              letterSpacing: '0.15em', 
              textTransform: 'uppercase', 
              fontWeight: 400,
              color: '#d4af37', // soft premium gold for admin
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}>
              <ShieldAlert size={14} /> Admin Panel
            </Link>
          </nav>

          {/* Action Icons */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.5rem'
          }}>
            {/* User Account / Profile */}
            <Link to={currentUser ? "/account" : "/login"} style={{
              color: currentUser?.isAdmin ? '#d4af37' : '#fff',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}>
              <User size={18} />
              {currentUser && (
                <span className="nav-user-name" style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em', maxWidth: '80px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {currentUser.name.split(' ')[0]}
                </span>
              )}
            </Link>

            {/* Wishlist Link */}
            <Link to="/wishlist" style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <Heart size={18} />
              {wishlist.length > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-8px',
                  right: '-8px',
                  backgroundColor: '#fff',
                  color: '#000',
                  fontSize: '0.6rem',
                  fontWeight: 600,
                  width: '14px',
                  height: '14px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Bag Icon */}
            <button 
              onClick={() => setIsCartOpen(true)}
              style={{ position: 'relative', display: 'flex', alignItems: 'center', cursor: 'pointer' }}
            >
              <ShoppingBag size={18} />
              {totalCartItems > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-8px',
                  right: '-8px',
                  backgroundColor: '#fff',
                  color: '#000',
                  fontSize: '0.6rem',
                  fontWeight: 600,
                  width: '14px',
                  height: '14px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {totalCartItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="mobile-dropdown" style={{
            position: 'absolute',
            top: '80px',
            left: 0,
            width: '100%',
            backgroundColor: '#050505',
            borderBottom: '1px solid #1a1a1a',
            padding: '2rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
            boxShadow: 'var(--shadow-lg)',
            animation: 'fadeIn 0.2s ease-out forwards'
          }}>
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} style={{ fontSize: '0.9rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Home</Link>
            <Link to="/catalog" onClick={() => setIsMobileMenuOpen(false)} style={{ fontSize: '0.9rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Catalog</Link>
            <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} style={{ fontSize: '0.9rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Concierge</Link>
            <Link to="/admin" onClick={() => setIsMobileMenuOpen(false)} style={{ fontSize: '0.9rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#d4af37', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ShieldAlert size={16} /> Admin Panel
            </Link>
            <Link to={currentUser ? "/account" : "/login"} onClick={() => setIsMobileMenuOpen(false)} style={{ fontSize: '0.9rem', letterSpacing: '0.15em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <User size={16} /> {currentUser ? `Account (${currentUser.name})` : "Login / Register"}
            </Link>
          </div>
        )}
      </header>

      {/* Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {/* Inline styles for simple responsiveness without complex Tailwind */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-menu-btn {
            display: flex !important;
          }
          .nav-user-name {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}
