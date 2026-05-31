import React from 'react';
import { useStore } from '../context/StoreContext';
import { X, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function CartDrawer({ isOpen, onClose }) {
  const { cart, updateCartQuantity, removeFromCart, getCartTotal } = useStore();
  const navigate = useNavigate();

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 2000,
      display: 'flex',
      justifyContent: 'flex-end',
      fontFamily: 'var(--font-primary)'
    }}>
      {/* Backdrop */}
      <div 
        onClick={onClose}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          backdropFilter: 'blur(4px)',
          animation: 'fadeIn 0.3s ease forwards'
        }}
      />

      {/* Drawer Panel */}
      <div style={{
        position: 'relative',
        width: '100%',
        maxWidth: '450px',
        height: '100%',
        backgroundColor: '#050505',
        borderLeft: '1px solid #1a1a1a',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: 'var(--shadow-lg)',
        transform: 'translateX(0)',
        transition: 'transform 0.3s ease-out',
        animation: 'slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards'
      }}>
        {/* Header */}
        <div style={{
          padding: '1.5rem',
          borderBottom: '1px solid #1a1a1a',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h3 style={{ fontSize: '1rem', letterSpacing: '0.15em', fontWeight: 300 }}>YOUR CART ({cart.length})</h3>
          <button onClick={onClose} style={{ color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
            <X size={20} />
          </button>
        </div>

        {/* Cart Items */}
        <div style={{
          flex: 1,
          overflowY: 'auto',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem'
        }}>
          {cart.length === 0 ? (
            <div style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              color: '#666',
              gap: '1rem'
            }}>
              <p style={{ fontSize: '0.9rem', letterSpacing: '0.1em' }}>YOUR CART IS EMPTY</p>
              <button 
                onClick={() => { onClose(); navigate('/catalog'); }}
                className="btn-secondary"
                style={{ fontSize: '0.75rem', padding: '0.5rem 1.5rem' }}
              >
                BROWSE PRODUCTS
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={`${item.id}-${item.size}-${item.color}`} style={{
                display: 'flex',
                gap: '1rem',
                borderBottom: '1px solid #111',
                paddingBottom: '1.5rem'
              }}>
                {/* Product Image */}
                <img 
                  src={item.image} 
                  alt={item.name} 
                  style={{
                    width: '80px',
                    height: '100px',
                    objectFit: 'cover',
                    border: '1px solid #222'
                  }}
                />

                {/* Details */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <h4 style={{ fontSize: '0.8rem', letterSpacing: '0.05em', fontWeight: 400, color: '#fff', marginBottom: '0.25rem' }}>{item.name}</h4>
                    <p style={{ fontSize: '0.7rem', color: '#666', marginBottom: '0.5rem' }}>
                      SIZE: {item.size} {item.color && `| COLOR: ${item.color}`}
                    </p>
                  </div>

                  {/* Quantity Control & Trash */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      border: '1px solid #222',
                      padding: '2px'
                    }}>
                      <button 
                        onClick={() => updateCartQuantity(item.id, item.size, item.color, item.quantity - 1)}
                        style={{ padding: '4px 8px', cursor: 'pointer', color: '#888' }}
                      >
                        <Minus size={12} />
                      </button>
                      <span style={{ padding: '0 8px', fontSize: '0.8rem' }}>{item.quantity}</span>
                      <button 
                        onClick={() => updateCartQuantity(item.id, item.size, item.color, item.quantity + 1)}
                        style={{ padding: '4px 8px', cursor: 'pointer', color: '#888' }}
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    <button 
                      onClick={() => removeFromCart(item.id, item.size, item.color)}
                      style={{ color: '#555', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                      onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
                      onMouseLeave={(e) => e.currentTarget.style.color = '#555'}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                {/* Price */}
                <div style={{ textAlign: 'right', fontSize: '0.85rem', fontWeight: 400 }}>
                  ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Sum */}
        {cart.length > 0 && (
          <div style={{
            padding: '1.5rem',
            borderTop: '1px solid #1a1a1a',
            backgroundColor: '#0a0a0a'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
              <span style={{ fontSize: '0.8rem', letterSpacing: '0.1em', color: '#888' }}>SUBTOTAL</span>
              <span style={{ fontSize: '1rem', fontWeight: 500 }}>₹{getCartTotal().toLocaleString('en-IN')}</span>
            </div>
            
            <button 
              onClick={() => {
                onClose();
                navigate('/checkout');
              }}
              className="btn-primary"
              style={{ width: '100%', display: 'flex', gap: '0.5rem', alignItems: 'center', justifyContent: 'center' }}
            >
              PROCEED TO CHECKOUT <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
