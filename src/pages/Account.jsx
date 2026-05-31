import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { useNavigate } from 'react-router-dom';
import { User, LogOut, Package, Compass, Lock, MapPin, CheckCircle, Truck, ShoppingCart } from 'lucide-react';

export default function Account() {
  const { currentUser, logoutUser, orders, demoLogin } = useStore();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('tracking');

  if (!currentUser) {
    return (
      <div className="luxury-container fade-in" style={{
        padding: '6rem 0',
        fontFamily: 'var(--font-primary)',
        textAlign: 'center',
        maxWidth: '500px'
      }}>
        <Lock size={48} style={{ color: '#666', marginBottom: '2rem' }} />
        <h1 style={{ fontSize: '1.5rem', letterSpacing: '0.15em', marginBottom: '1rem', fontWeight: 300 }}>
          CLIENT PROFILE ACCESS
        </h1>
        <p style={{ fontSize: '0.85rem', color: '#666', marginBottom: '2.5rem', lineHeight: '1.6' }}>
          Please sign in to your AURA client account to inspect active purchase tracking, review past invoices, and manage size profiles.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <button onClick={() => navigate('/login')} className="btn-primary">
            SIGN IN TO ACCOUNT
          </button>
          
          <div style={{ position: 'relative', margin: '1rem 0' }}>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center' }}><div style={{ width: '100%', borderTop: '1px solid #111' }}></div></div>
            <span style={{ position: 'relative', backgroundColor: '#000', padding: '0 10px', fontSize: '0.7rem', color: '#444', letterSpacing: '0.1em' }}>OR TEST THE DEMO</span>
          </div>

          <button 
            onClick={() => {
              demoLogin(false); // logs in as Vikram
            }}
            className="btn-secondary"
            style={{ fontSize: '0.8rem' }}
          >
            DEMO SIGN IN (VIKRAM MALHOTRA)
          </button>
        </div>
      </div>
    );
  }

  // Filter orders for the current user
  const userOrders = orders.filter(
    (ord) => ord.customerEmail.toLowerCase() === currentUser.email.toLowerCase()
  );

  // Latest active order
  const latestOrder = userOrders[0];

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  // Helper to determine status progress step
  const getStatusStep = (status) => {
    const s = status.toLowerCase();
    if (s === 'delivered') return 4;
    if (s === 'out for delivery') return 3;
    if (s === 'shipped') return 2;
    return 1; // Processing
  };

  const currentStep = latestOrder ? getStatusStep(latestOrder.status) : 0;

  return (
    <div className="luxury-container fade-in" style={{ padding: '4rem 0', fontFamily: 'var(--font-primary)' }}>
      {/* Profile Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        borderBottom: '1px solid #141414',
        paddingBottom: '2.5rem',
        marginBottom: '3rem',
        flexWrap: 'wrap',
        gap: '1.5rem'
      }}>
        <div>
          <span style={{ fontSize: '0.7rem', color: '#666', letterSpacing: '0.25em', textTransform: 'uppercase' }}>
            WELCOME BACK
          </span>
          <h1 style={{ fontSize: '1.75rem', letterSpacing: '0.05em', marginTop: '0.5rem', fontWeight: 300 }}>
            {currentUser.name}
          </h1>
          <span style={{ fontSize: '0.75rem', color: '#888' }}>{currentUser.email} {currentUser.isAdmin && <strong style={{ color: '#d4af37' }}>(ADMIN)</strong>}</span>
        </div>

        <div style={{ display: 'flex', gap: '1rem' }}>
          {currentUser.isAdmin && (
            <button onClick={() => navigate('/admin')} className="btn-secondary" style={{ borderColor: '#d4af37', color: '#d4af37', fontSize: '0.8rem' }}>
              ADMIN DASHBOARD
            </button>
          )}
          <button 
            onClick={handleLogout}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.75rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: '#888',
              cursor: 'pointer',
              border: '1px solid #222',
              padding: '0.5rem 1rem'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
            onMouseLeave={(e) => e.currentTarget.style.color = '#888'}
          >
            <LogOut size={13} /> LOG OUT
          </button>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '250px 1fr',
        gap: '3.5rem'
      }} className="account-layout">
        
        {/* Navigation Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }} className="account-sidebar">
          <button
            onClick={() => setActiveTab('tracking')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '0.75rem 1rem',
              fontSize: '0.8rem',
              letterSpacing: '0.1em',
              color: activeTab === 'tracking' ? '#fff' : '#666',
              backgroundColor: activeTab === 'tracking' ? '#0a0a0a' : 'transparent',
              border: '1px solid',
              borderColor: activeTab === 'tracking' ? '#222' : 'transparent',
              textAlign: 'left',
              cursor: 'pointer'
            }}
          >
            <Compass size={16} /> ORDER TRACKING
          </button>
          
          <button
            onClick={() => setActiveTab('history')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '0.75rem 1rem',
              fontSize: '0.8rem',
              letterSpacing: '0.1em',
              color: activeTab === 'history' ? '#fff' : '#666',
              backgroundColor: activeTab === 'history' ? '#0a0a0a' : 'transparent',
              border: '1px solid',
              borderColor: activeTab === 'history' ? '#222' : 'transparent',
              textAlign: 'left',
              cursor: 'pointer'
            }}
          >
            <Package size={16} /> ORDER HISTORY
          </button>

          <button
            onClick={() => setActiveTab('details')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '0.75rem 1rem',
              fontSize: '0.8rem',
              letterSpacing: '0.1em',
              color: activeTab === 'details' ? '#fff' : '#666',
              backgroundColor: activeTab === 'details' ? '#0a0a0a' : 'transparent',
              border: '1px solid',
              borderColor: activeTab === 'details' ? '#222' : 'transparent',
              textAlign: 'left',
              cursor: 'pointer'
            }}
          >
            <MapPin size={16} /> SHIELD & SHIPPINGS
          </button>
        </div>

        {/* Tab Contents */}
        <div style={{ minHeight: '300px' }} className="account-content">
          
          {/* ORDER TRACKING */}
          {activeTab === 'tracking' && (
            <div>
              <h3 style={{ fontSize: '1rem', letterSpacing: '0.1em', marginBottom: '2rem', fontWeight: 300 }}>
                ACTIVE SHIPMENT ROUTE
              </h3>

              {!latestOrder ? (
                <div style={{ padding: '3rem', border: '1px dashed #222', textAlign: 'center', color: '#666' }}>
                  <ShoppingCart size={32} style={{ margin: '0 auto 1rem auto' }} />
                  <p style={{ fontSize: '0.85rem' }}>No active shipments detected. Visit the catalog to order.</p>
                </div>
              ) : (
                <div style={{
                  border: '1px solid #141414',
                  backgroundColor: '#050505',
                  padding: '2.5rem'
                }}>
                  {/* Status header */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                    <div>
                      <span style={{ fontSize: '0.65rem', color: '#666' }}>ORDER REFERENCE</span>
                      <h4 style={{ fontSize: '1rem', color: '#fff', margin: '2px 0 0 0' }}>{latestOrder.id}</h4>
                    </div>
                    <div>
                      <span style={{ fontSize: '0.65rem', color: '#666' }}>ESTIMATED COURIER</span>
                      <h4 style={{ fontSize: '1rem', color: '#fff', margin: '2px 0 0 0' }}>{latestOrder.trackingNo}</h4>
                    </div>
                    <div>
                      <span style={{ fontSize: '0.65rem', color: '#666' }}>ROUTE STATUS</span>
                      <h4 style={{ fontSize: '1rem', color: '#fff', margin: '2px 0 0 0', textTransform: 'uppercase' }}>
                        {latestOrder.status}
                      </h4>
                    </div>
                  </div>

                  {/* Progress Line */}
                  <div style={{ position: 'relative', margin: '3rem 0 1rem 0' }}>
                    {/* Background Bar */}
                    <div style={{
                      position: 'absolute',
                      top: '50%',
                      left: 0,
                      right: 0,
                      height: '2px',
                      backgroundColor: '#1c1c1c',
                      transform: 'translateY(-50%)',
                      zIndex: 1
                    }}></div>
                    
                    {/* Active progress color */}
                    <div style={{
                      position: 'absolute',
                      top: '50%',
                      left: 0,
                      width: `${((currentStep - 1) / 3) * 100}%`,
                      height: '2px',
                      backgroundColor: '#fff',
                      transform: 'translateY(-50%)',
                      zIndex: 1,
                      transition: 'width 0.5s ease'
                    }}></div>

                    {/* Checkpoints */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', zIndex: 2 }}>
                      {/* Step 1: Processing */}
                      <div style={{ textAlign: 'center' }}>
                        <div style={{
                          width: '24px',
                          height: '24px',
                          borderRadius: '50%',
                          backgroundColor: currentStep >= 1 ? '#fff' : '#000',
                          border: '2px solid',
                          borderColor: currentStep >= 1 ? '#fff' : '#222',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          margin: '0 auto 0.5rem auto',
                          color: currentStep >= 1 ? '#000' : '#888',
                          fontSize: '0.65rem',
                          fontWeight: 600
                        }}>
                          1
                        </div>
                        <span style={{ fontSize: '0.7rem', color: currentStep >= 1 ? '#fff' : '#555', letterSpacing: '0.05em' }}>PROCESSING</span>
                      </div>

                      {/* Step 2: Shipped */}
                      <div style={{ textAlign: 'center' }}>
                        <div style={{
                          width: '24px',
                          height: '24px',
                          borderRadius: '50%',
                          backgroundColor: currentStep >= 2 ? '#fff' : '#000',
                          border: '2px solid',
                          borderColor: currentStep >= 2 ? '#fff' : '#222',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          margin: '0 auto 0.5rem auto',
                          color: currentStep >= 2 ? '#000' : '#888',
                          fontSize: '0.65rem',
                          fontWeight: 600
                        }}>
                          2
                        </div>
                        <span style={{ fontSize: '0.7rem', color: currentStep >= 2 ? '#fff' : '#555', letterSpacing: '0.05em' }}>SHIPPED</span>
                      </div>

                      {/* Step 3: Out for Delivery */}
                      <div style={{ textAlign: 'center' }}>
                        <div style={{
                          width: '24px',
                          height: '24px',
                          borderRadius: '50%',
                          backgroundColor: currentStep >= 3 ? '#fff' : '#000',
                          border: '2px solid',
                          borderColor: currentStep >= 3 ? '#fff' : '#222',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          margin: '0 auto 0.5rem auto',
                          color: currentStep >= 3 ? '#000' : '#888',
                          fontSize: '0.65rem',
                          fontWeight: 600
                        }}>
                          3
                        </div>
                        <span style={{ fontSize: '0.7rem', color: currentStep >= 3 ? '#fff' : '#555', letterSpacing: '0.05em' }}>IN TRANSIT</span>
                      </div>

                      {/* Step 4: Delivered */}
                      <div style={{ textAlign: 'center' }}>
                        <div style={{
                          width: '24px',
                          height: '24px',
                          borderRadius: '50%',
                          backgroundColor: currentStep >= 4 ? '#fff' : '#000',
                          border: '2px solid',
                          borderColor: currentStep >= 4 ? '#fff' : '#222',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          margin: '0 auto 0.5rem auto',
                          color: currentStep >= 4 ? '#000' : '#888',
                          fontSize: '0.65rem',
                          fontWeight: 600
                        }}>
                          4
                        </div>
                        <span style={{ fontSize: '0.7rem', color: currentStep >= 4 ? '#fff' : '#555', letterSpacing: '0.05em' }}>DELIVERED</span>
                      </div>
                    </div>
                  </div>

                  <div style={{ marginTop: '2.5rem', borderTop: '1px solid #111', paddingTop: '1.5rem' }}>
                    <h5 style={{ fontSize: '0.75rem', color: '#fff', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>DELIVERY ITEMS</h5>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {latestOrder.items.map((item, idx) => (
                        <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#a0a0a0' }}>
                          <span>{item.name} ({item.size}) x {item.quantity}</span>
                          <span>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ORDER HISTORY */}
          {activeTab === 'history' && (
            <div>
              <h3 style={{ fontSize: '1rem', letterSpacing: '0.1em', marginBottom: '2rem', fontWeight: 300 }}>
                YOUR PAST ORDERS
              </h3>

              {userOrders.length === 0 ? (
                <div style={{ padding: '3rem', border: '1px dashed #222', textAlign: 'center', color: '#666' }}>
                  <Package size={32} style={{ margin: '0 auto 1rem auto' }} />
                  <p style={{ fontSize: '0.85rem' }}>You have not completed any orders yet.</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {userOrders.map((ord) => (
                    <div key={ord.id} style={{
                      border: '1px solid #141414',
                      padding: '1.5rem',
                      backgroundColor: '#050505'
                    }}>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        borderBottom: '1px solid #111',
                        paddingBottom: '0.75rem',
                        marginBottom: '1rem',
                        flexWrap: 'wrap',
                        gap: '0.5rem'
                      }}>
                        <div>
                          <span style={{ fontSize: '0.75rem', color: '#fff', fontWeight: 500 }}>{ord.id}</span>
                          <span style={{ fontSize: '0.7rem', color: '#525252', marginLeft: '10px' }}>Date: {ord.date}</span>
                        </div>
                        <span className="luxury-badge" style={{
                          color: ord.status.toLowerCase() === 'delivered' ? '#00ff66' : '#fff',
                          borderColor: ord.status.toLowerCase() === 'delivered' ? '#00ff66' : '#222'
                        }}>
                          {ord.status}
                        </span>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
                        {ord.items.map((item, idx) => (
                          <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#a0a0a0' }}>
                            <span>{item.name} ({item.size}) x {item.quantity}</span>
                          </div>
                        ))}
                      </div>

                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        borderTop: '1px solid #111',
                        paddingTop: '0.75rem',
                        fontSize: '0.8rem'
                      }}>
                        <span style={{ color: '#525252' }}>Payment: {ord.paymentMethod}</span>
                        <span style={{ color: '#fff', fontWeight: 500 }}>Total: ₹{ord.total.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* DETAILS & PROFILE */}
          {activeTab === 'details' && (
            <div>
              <h3 style={{ fontSize: '1rem', letterSpacing: '0.1em', marginBottom: '2rem', fontWeight: 300 }}>
                CLIENT ACCOUNT SHIELDS
              </h3>

              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '2rem',
                backgroundColor: '#050505',
                border: '1px solid #141414',
                padding: '2rem'
              }} className="account-details-grid">
                <div>
                  <h4 style={{ fontSize: '0.8rem', color: '#fff', letterSpacing: '0.05em', marginBottom: '1rem' }}>CONTACT SHIELD</h4>
                  <p style={{ fontSize: '0.8rem', color: '#888', margin: '0.25rem 0' }}>Name: {currentUser.name}</p>
                  <p style={{ fontSize: '0.8rem', color: '#888', margin: '0.25rem 0' }}>Email: {currentUser.email}</p>
                  <p style={{ fontSize: '0.8rem', color: '#888', margin: '0.25rem 0' }}>Phone: {currentUser.phone || "N/A"}</p>
                </div>
                
                <div>
                  <h4 style={{ fontSize: '0.8rem', color: '#fff', letterSpacing: '0.05em', marginBottom: '1rem' }}>PRESET SHIPPING TERMINAL</h4>
                  <p style={{ fontSize: '0.85rem', color: '#666', lineHeight: '1.6' }}>
                    {latestOrder ? latestOrder.shippingAddress : "No default address set. Address is compiled at checkout securely."}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .account-layout {
            grid-template-columns: 1fr !important;
          }
          .account-sidebar {
            flex-direction: row !important;
            overflow-x: auto;
            border-bottom: 1px solid #141414;
            padding-bottom: 1rem;
          }
          .account-sidebar button {
            white-space: nowrap;
          }
          .account-details-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
