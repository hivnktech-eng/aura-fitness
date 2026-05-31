import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, CheckCircle2, QrCode, CreditCard, Landmark, Loader2 } from 'lucide-react';

export default function PaymentGateway() {
  const { cart, getCartTotal, createOrder } = useStore();
  const navigate = useNavigate();

  // Redirect if cart is empty and no temporary shipping
  useEffect(() => {
    const tempShipping = localStorage.getItem("aura_temp_shipping");
    if (!tempShipping) {
      navigate('/checkout');
    }
  }, [navigate]);

  // Payment states
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [orderCompleted, setOrderCompleted] = useState(false);
  const [generatedOrderId, setGeneratedOrderId] = useState('');

  // Card input states
  const [cardData, setCardData] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: ''
  });

  const handleCardChange = (e) => {
    let { name, value } = e.target;
    if (name === 'number') {
      // Format card number: xxxx xxxx xxxx xxxx
      value = value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim().substring(0, 19);
    } else if (name === 'expiry') {
      value = value.replace(/\//g, '').replace(/(\d{2})/g, '$1/').trim().substring(0, 5);
      if (value.endsWith('/')) value = value.slice(0, -1);
    } else if (name === 'cvv') {
      value = value.replace(/\D/g, '').substring(0, 3);
    }
    setCardData({ ...cardData, [name]: value });
  };

  const handlePayment = (e) => {
    e.preventDefault();
    setLoading(true);
    setLoadingStep(1);

    // Simulated payment steps
    setTimeout(() => {
      setLoadingStep(2);
      setTimeout(() => {
        setLoadingStep(3);
        setTimeout(() => {
          // Finalize Order
          const tempShipping = JSON.parse(localStorage.getItem("aura_temp_shipping") || "{}");
          const orderId = createOrder(tempShipping, paymentMethod === 'card' ? 'Credit Card' : paymentMethod === 'upi' ? 'UPI' : 'Cash on Delivery');
          
          setGeneratedOrderId(orderId);
          setOrderCompleted(true);
          setLoading(false);
          
          // Clear temp shipping details
          localStorage.removeItem("aura_temp_shipping");
        }, 1500);
      }, 1500);
    }, 1500);
  };

  const subtotal = getCartTotal();
  const gstTax = Math.round(subtotal * 0.18);
  const shippingCost = subtotal > 5000 ? 0 : 150;
  const grandTotal = subtotal + gstTax + shippingCost;

  // Render Loader overlay
  if (loading) {
    return (
      <div style={{
        height: '80vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#000',
        color: '#fff',
        fontFamily: 'var(--font-primary)',
        textAlign: 'center'
      }}>
        <Loader2 size={48} className="spin" style={{ marginBottom: '2rem', animation: 'spin 1.5s linear infinite' }} />
        
        {loadingStep === 1 && (
          <h2 style={{ fontSize: '1.25rem', letterSpacing: '0.15em', fontWeight: 300, animation: 'fadeIn 0.5s ease' }}>
            CONNECTING SECURE BANK SERVER...
          </h2>
        )}
        {loadingStep === 2 && (
          <h2 style={{ fontSize: '1.25rem', letterSpacing: '0.15em', fontWeight: 300, animation: 'fadeIn 0.5s ease' }}>
            AUTHORIZING INR {grandTotal.toLocaleString('en-IN')} TRANSACTION...
          </h2>
        )}
        {loadingStep === 3 && (
          <h2 style={{ fontSize: '1.25rem', letterSpacing: '0.15em', fontWeight: 300, animation: 'fadeIn 0.5s ease' }}>
            SECURING PAYMENT TRANSFERS...
          </h2>
        )}
        <p style={{ color: '#525252', fontSize: '0.8rem', marginTop: '0.5rem' }}>Do not refresh this page or click back button.</p>

        <style>{`
          @keyframes spin {
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  // Render Success screen
  if (orderCompleted) {
    return (
      <div className="luxury-container fade-in" style={{
        padding: '6rem 0',
        fontFamily: 'var(--font-primary)',
        textAlign: 'center',
        maxWidth: '600px'
      }}>
        <CheckCircle2 size={64} style={{ color: '#fff', marginBottom: '2rem' }} />
        <span style={{ fontSize: '0.75rem', letterSpacing: '0.25em', color: '#666', textTransform: 'uppercase' }}>
          TRANSACTION APPROVED
        </span>
        <h1 style={{ fontSize: '2rem', letterSpacing: '0.1em', marginTop: '0.5rem', marginBottom: '1.5rem', fontWeight: 300 }}>
          ORDER CONFIRMED
        </h1>
        
        <div style={{
          backgroundColor: '#050505',
          border: '1px solid #141414',
          padding: '2rem',
          textAlign: 'left',
          marginBottom: '2.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          fontSize: '0.85rem'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: '#666' }}>ORDER REFERENCE</span>
            <span style={{ fontWeight: 500, color: '#fff' }}>{generatedOrderId}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: '#666' }}>AMOUNT PAID</span>
            <span style={{ fontWeight: 500, color: '#fff' }}>₹{grandTotal.toLocaleString('en-IN')}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: '#666' }}>STATUS</span>
            <span style={{ color: '#00ff66', fontWeight: 600 }}>PAID / PROCESSING</span>
          </div>
          <p style={{ fontSize: '0.75rem', color: '#666', borderTop: '1px solid #111', paddingTop: '1rem', margin: 0 }}>
            Your premium gear has entered our high-speed packaging queue. Order receipt and shipping alerts will be delivered via email.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button onClick={() => navigate('/account')} className="btn-primary">
            TRACK ACTIVE ORDER
          </button>
          <button onClick={() => navigate('/catalog')} className="btn-secondary">
            CONTINUE BROWSING
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="luxury-container fade-in" style={{ padding: '4rem 0', fontFamily: 'var(--font-primary)' }}>
      <h1 style={{ fontSize: '1.75rem', letterSpacing: '0.15em', marginBottom: '3rem', fontWeight: 300, textAlign: 'center' }}>
        SELECT PAYMENT METHOD
      </h1>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(12, 1fr)',
        gap: '3rem'
      }} className="payment-layout-grid">
        
        {/* Left Side: Payment Interface */}
        <div style={{ gridColumn: 'span 7' }} className="payment-options-col">
          {/* Tabs */}
          <div style={{ display: 'flex', borderBottom: '1px solid #141414', marginBottom: '2.5rem' }}>
            <button
              onClick={() => setPaymentMethod('card')}
              style={{
                flex: 1,
                padding: '1rem',
                fontSize: '0.8rem',
                letterSpacing: '0.1em',
                color: paymentMethod === 'card' ? '#fff' : '#666',
                borderBottom: paymentMethod === 'card' ? '2px solid #fff' : '2px solid transparent',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
            >
              <CreditCard size={16} /> CREDIT / DEBIT CARD
            </button>
            <button
              onClick={() => setPaymentMethod('upi')}
              style={{
                flex: 1,
                padding: '1rem',
                fontSize: '0.8rem',
                letterSpacing: '0.1em',
                color: paymentMethod === 'upi' ? '#fff' : '#666',
                borderBottom: paymentMethod === 'upi' ? '2px solid #fff' : '2px solid transparent',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
            >
              <QrCode size={16} /> UPI SCAN & PAY
            </button>
            <button
              onClick={() => setPaymentMethod('cod')}
              style={{
                flex: 1,
                padding: '1rem',
                fontSize: '0.8rem',
                letterSpacing: '0.1em',
                color: paymentMethod === 'cod' ? '#fff' : '#666',
                borderBottom: paymentMethod === 'cod' ? '2px solid #fff' : '2px solid transparent',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
            >
              <Landmark size={16} /> CASH ON DELIVERY
            </button>
          </div>

          {/* Form container */}
          <form onSubmit={handlePayment} style={{ minHeight: '320px' }}>
            
            {/* CARD PAYMENT */}
            {paymentMethod === 'card' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {/* Live Card Preview */}
                <div style={{
                  width: '100%',
                  maxWidth: '380px',
                  height: '220px',
                  backgroundColor: '#0d0d0d',
                  border: '1px solid #222',
                  borderRadius: '12px',
                  padding: '2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  margin: '0 auto',
                  boxShadow: 'var(--shadow-md)',
                  position: 'relative'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ color: '#fff', fontSize: '0.7rem', letterSpacing: '0.15em' }}>AURA VIP PLATINUM</div>
                    <ShieldCheck size={20} style={{ color: '#fff' }} />
                  </div>

                  <div style={{
                    fontSize: '1.25rem',
                    letterSpacing: '0.15em',
                    color: '#fff',
                    textAlign: 'center',
                    margin: '1.5rem 0'
                  }}>
                    {cardData.number || '•••• •••• •••• ••••'}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#888' }}>
                    <div>
                      <span style={{ fontSize: '0.55rem', display: 'block', color: '#555' }}>CARD HOLDER</span>
                      <span style={{ color: '#fff', textTransform: 'uppercase' }}>{cardData.name || 'FULL NAME'}</span>
                    </div>
                    <div>
                      <span style={{ fontSize: '0.55rem', display: 'block', color: '#555' }}>EXPIRES</span>
                      <span style={{ color: '#fff' }}>{cardData.expiry || 'MM/YY'}</span>
                    </div>
                  </div>
                </div>

                {/* Form fields */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.7rem', color: '#666', marginBottom: '0.5rem' }}>CARDHOLDER NAME</label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Vikram Malhotra"
                      className="luxury-input"
                      value={cardData.name}
                      onChange={handleCardChange}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.7rem', color: '#666', marginBottom: '0.5rem' }}>CARD NUMBER</label>
                    <input
                      type="text"
                      name="number"
                      required
                      placeholder="4111 2222 3333 4444"
                      className="luxury-input"
                      value={cardData.number}
                      onChange={handleCardChange}
                    />
                  </div>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <div style={{ flex: 1 }}>
                      <label style={{ display: 'block', fontSize: '0.7rem', color: '#666', marginBottom: '0.5rem' }}>EXPIRY DATE</label>
                      <input
                        type="text"
                        name="expiry"
                        required
                        placeholder="MM/YY"
                        className="luxury-input"
                        value={cardData.expiry}
                        onChange={handleCardChange}
                      />
                    </div>
                    <div style={{ flex: 1 }}>
                      <label style={{ display: 'block', fontSize: '0.7rem', color: '#666', marginBottom: '0.5rem' }}>CVV SECURE CODE</label>
                      <input
                        type="password"
                        name="cvv"
                        required
                        placeholder="•••"
                        className="luxury-input"
                        value={cardData.cvv}
                        onChange={handleCardChange}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* UPI QR PAYMENT */}
            {paymentMethod === 'upi' && (
              <div style={{
                textAlign: 'center',
                padding: '2rem',
                border: '1px solid #141414',
                backgroundColor: '#050505',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '1.5rem'
              }}>
                <span style={{ fontSize: '0.75rem', letterSpacing: '0.15em', color: '#888' }}>SCAN QR CODE WITH GPAY, PHONEPE OR PAYTM</span>
                
                {/* Mock QR Box */}
                <div style={{
                  width: '180px',
                  height: '180px',
                  backgroundColor: '#fff',
                  padding: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '4px solid #111'
                }}>
                  {/* Visual Simulation of QR */}
                  <div style={{
                    width: '100%',
                    height: '100%',
                    backgroundImage: 'radial-gradient(#000 30%, transparent 30%), linear-gradient(45deg, transparent 40%, #000 40%, #000 60%, transparent 60%)',
                    backgroundSize: '16px 16px',
                    backgroundColor: '#fff',
                    opacity: 0.8
                  }}></div>
                </div>

                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 500 }}>auraathletics@upi</div>
                  <div style={{ fontSize: '0.7rem', color: '#525252', marginTop: '4px' }}>Transaction ID: UPI-AURA-{Math.floor(Math.random()*1000000)}</div>
                </div>
              </div>
            )}

            {/* CASH ON DELIVERY */}
            {paymentMethod === 'cod' && (
              <div style={{
                padding: '2rem',
                border: '1px solid #141414',
                backgroundColor: '#050505',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem'
              }}>
                <span style={{ fontSize: '0.75rem', letterSpacing: '0.1em', color: '#fff' }}>CASH ON DELIVERY TERMS</span>
                <p style={{ fontSize: '0.8rem', color: '#888', lineHeight: '1.6', margin: 0 }}>
                  A convenience fee of ₹50 may apply. Standard courier confirmation pin will be sent to your registered contact number to authenticate dispatch.
                </p>
                <div style={{
                  padding: '1rem',
                  backgroundColor: '#0a0a0a',
                  border: '1px solid #222',
                  fontSize: '0.75rem',
                  color: '#fff'
                }}>
                  Delivery to: {JSON.parse(localStorage.getItem("aura_temp_shipping") || "{}").address || "N/A"}
                </div>
              </div>
            )}

            {/* Pay Button */}
            <button 
              type="submit" 
              className="btn-primary" 
              style={{ width: '100%', marginTop: '2.5rem' }}
            >
              PAY ₹{grandTotal.toLocaleString('en-IN')} NOW
            </button>
          </form>
        </div>

        {/* Right Side: Price Summary */}
        <div style={{ gridColumn: 'span 5' }} className="payment-summary-col">
          <div style={{
            padding: '2rem',
            backgroundColor: '#050505',
            border: '1px solid #141414'
          }}>
            <h3 style={{ fontSize: '0.9rem', letterSpacing: '0.1em', marginBottom: '1.5rem', fontWeight: 400 }}>
              YOUR BILLING TOTAL
            </h3>
            
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              fontSize: '0.85rem'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#666' }}>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#666' }}>Tax (18% GST)</span>
                <span>₹{gstTax.toLocaleString('en-IN')}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#666' }}>Shipping Charges</span>
                <span>{shippingCost === 0 ? "FREE" : `₹${shippingCost}`}</span>
              </div>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontWeight: 500,
                fontSize: '1rem',
                borderTop: '1px solid #111',
                paddingTop: '1rem',
                marginTop: '0.5rem',
                color: '#fff'
              }}>
                <span style={{ letterSpacing: '0.15em' }}>GRAND TOTAL</span>
                <span>₹{grandTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .payment-layout-grid > div {
            grid-column: span 12 !important;
          }
        }
      `}</style>
    </div>
  );
}
