import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, ArrowRight, ArrowLeft } from 'lucide-react';

export default function Checkout() {
  const { cart, getCartTotal, currentUser } = useStore();
  const navigate = useNavigate();

  // Redirect if cart is empty
  useEffect(() => {
    if (cart.length === 0) {
      navigate('/catalog');
    }
  }, [cart, navigate]);

  // Shipping form fields
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipcode: ''
  });

  // Autofill if user is logged in
  useEffect(() => {
    if (currentUser) {
      setFormData(prev => ({
        ...prev,
        name: currentUser.name || '',
        email: currentUser.email || '',
        phone: currentUser.phone || ''
      }));
    }
  }, [currentUser]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Save shipping info temporarily in session/localStorage so the payment gateway can read it to finalize order
    localStorage.setItem("aura_temp_shipping", JSON.stringify(formData));
    navigate('/payment');
  };

  const subtotal = getCartTotal();
  const gstTax = Math.round(subtotal * 0.18); // 18% GST for sports apparel
  const shippingCost = subtotal > 5000 ? 0 : 150;
  const grandTotal = subtotal + gstTax + shippingCost;

  if (cart.length === 0) return null;

  return (
    <div className="luxury-container fade-in" style={{ padding: '4rem 0', fontFamily: 'var(--font-primary)' }}>
      {/* Page Title */}
      <h1 style={{ fontSize: '1.75rem', letterSpacing: '0.15em', marginBottom: '3rem', fontWeight: 300, textAlign: 'center' }}>
        SECURE CHECKOUT
      </h1>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(12, 1fr)',
        gap: '3rem'
      }} className="checkout-layout-grid">
        
        {/* Left Side: Shipping Info Form */}
        <div style={{ gridColumn: 'span 7' }} className="checkout-form-col">
          <h3 style={{ fontSize: '0.9rem', letterSpacing: '0.1em', marginBottom: '1.5rem', fontWeight: 400 }}>
            SHIPPING INFORMATION
          </h3>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }} className="form-row-2">
              <div style={{ flex: 1, minWidth: '240px' }}>
                <label style={{ display: 'block', fontSize: '0.7rem', color: '#666', marginBottom: '0.5rem', letterSpacing: '0.05em' }}>FULL NAME</label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Vikram Malhotra"
                  className="luxury-input"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
              <div style={{ flex: 1, minWidth: '240px' }}>
                <label style={{ display: 'block', fontSize: '0.7rem', color: '#666', marginBottom: '0.5rem', letterSpacing: '0.05em' }}>PHONE NUMBER</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="+91 98765 43210"
                  className="luxury-input"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.7rem', color: '#666', marginBottom: '0.5rem', letterSpacing: '0.05em' }}>EMAIL ADDRESS</label>
              <input
                type="email"
                name="email"
                required
                placeholder="vikram@corporatelife.com"
                className="luxury-input"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.7rem', color: '#666', marginBottom: '0.5rem', letterSpacing: '0.05em' }}>STREET ADDRESS</label>
              <input
                type="text"
                name="address"
                required
                placeholder="Flat 502, Building A, DLF Phase 3"
                className="luxury-input"
                value={formData.address}
                onChange={handleChange}
              />
            </div>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }} className="form-row-3">
              <div style={{ flex: 1, minWidth: '150px' }}>
                <label style={{ display: 'block', fontSize: '0.7rem', color: '#666', marginBottom: '0.5rem', letterSpacing: '0.05em' }}>CITY</label>
                <input
                  type="text"
                  name="city"
                  required
                  placeholder="Gurugram"
                  className="luxury-input"
                  value={formData.city}
                  onChange={handleChange}
                />
              </div>
              <div style={{ flex: 1, minWidth: '150px' }}>
                <label style={{ display: 'block', fontSize: '0.7rem', color: '#666', marginBottom: '0.5rem', letterSpacing: '0.05em' }}>STATE</label>
                <input
                  type="text"
                  name="state"
                  required
                  placeholder="Haryana"
                  className="luxury-input"
                  value={formData.state}
                  onChange={handleChange}
                />
              </div>
              <div style={{ flex: 1, minWidth: '150px' }}>
                <label style={{ display: 'block', fontSize: '0.7rem', color: '#666', marginBottom: '0.5rem', letterSpacing: '0.05em' }}>ZIP CODE</label>
                <input
                  type="text"
                  name="zipcode"
                  required
                  placeholder="122002"
                  className="luxury-input"
                  value={formData.zipcode}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
              <button 
                type="button" 
                onClick={() => navigate('/catalog')}
                className="btn-secondary"
                style={{ flex: 1, display: 'flex', gap: '0.5rem', alignItems: 'center', justifyContent: 'center' }}
              >
                <ArrowLeft size={16} /> RETURN SHOPPING
              </button>
              
              <button 
                type="submit"
                className="btn-primary"
                style={{ flex: 1, display: 'flex', gap: '0.5rem', alignItems: 'center', justifyContent: 'center' }}
              >
                PROCEED TO PAYMENT <ArrowRight size={16} />
              </button>
            </div>
          </form>
        </div>

        {/* Right Side: Order Summary */}
        <div style={{ gridColumn: 'span 5' }} className="checkout-summary-col">
          <div style={{
            padding: '2rem',
            backgroundColor: '#050505',
            border: '1px solid #141414'
          }}>
            <h3 style={{ fontSize: '0.9rem', letterSpacing: '0.1em', marginBottom: '1.5rem', fontWeight: 400 }}>
              ORDER SUMMARY
            </h3>

            {/* Cart list items */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              maxHeight: '250px',
              overflowY: 'auto',
              marginBottom: '1.5rem',
              borderBottom: '1px solid #141414',
              paddingBottom: '1.5rem'
            }}>
              {cart.map(item => (
                <div key={`${item.id}-${item.size}-${item.color}`} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      style={{ width: '40px', height: '50px', objectFit: 'cover', border: '1px solid #1c1c1c' }}
                    />
                    <div>
                      <h4 style={{ fontSize: '0.75rem', fontWeight: 400, color: '#fff', textTransform: 'none' }}>{item.name}</h4>
                      <span style={{ fontSize: '0.65rem', color: '#666' }}>QTY: {item.quantity} | Size: {item.size}</span>
                    </div>
                  </div>
                  <span style={{ fontSize: '0.8rem', color: '#fff' }}>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                </div>
              ))}
            </div>

            {/* Financial Math */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
              fontSize: '0.8rem',
              borderBottom: '1px solid #141414',
              paddingBottom: '1.5rem',
              marginBottom: '1.5rem'
            }}>
              <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between' }}>
                <span style={{ color: '#666' }}>SUBTOTAL</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between' }}>
                <span style={{ color: '#666' }}>GST (18% ATHLETIC TAX)</span>
                <span>₹{gstTax.toLocaleString('en-IN')}</span>
              </div>
              <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between' }}>
                <span style={{ color: '#666' }}>SHIPPING</span>
                <span>{shippingCost === 0 ? "FREE" : `₹${shippingCost}`}</span>
              </div>
            </div>

            {/* Grand Total */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontWeight: 500,
              fontSize: '0.95rem',
              marginBottom: '2rem'
            }}>
              <span style={{ letterSpacing: '0.1em' }}>GRAND TOTAL</span>
              <span style={{ color: '#fff' }}>₹{grandTotal.toLocaleString('en-IN')}</span>
            </div>

            {/* Trust badge */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.7rem',
              color: '#666',
              justifyContent: 'center',
              borderTop: '1px solid #111',
              paddingTop: '1rem'
            }}>
              <ShieldCheck size={14} /> 256-BIT ENCRYPTED TRANSPORTS SECURED
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .checkout-layout-grid > div {
            grid-column: span 12 !important;
          }
        }
      `}</style>
    </div>
  );
}
