import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { useNavigate } from 'react-router-dom';
import { 
  ShieldAlert, LayoutDashboard, Plus, Edit2, Trash2, PackageCheck, 
  Users, CheckCircle, Clock, ShoppingCart, RefreshCw, X, Eye 
} from 'lucide-react';

export default function AdminPanel() {
  const { 
    currentUser, demoLogin, products, orders, customers,
    adminAddProduct, adminEditProduct, adminDeleteProduct, adminUpdateOrderStatus 
  } = useStore();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('dashboard');
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // Form states for Product CRUD
  const [productForm, setProductForm] = useState({
    name: '',
    price: '',
    category: 'apparel',
    gender: 'unisex',
    image: '',
    description: '',
    sizes: 'S, M, L, XL',
    colors: 'Carbon Black:#000000, Chalk White:#F5F5F5'
  });

  // Access Control: if not logged in as Admin, block page
  if (!currentUser?.isAdmin) {
    return (
      <div className="luxury-container fade-in" style={{
        padding: '6rem 0',
        fontFamily: 'var(--font-primary)',
        textAlign: 'center',
        maxWidth: '500px'
      }}>
        <ShieldAlert size={48} style={{ color: '#d4af37', marginBottom: '2rem' }} />
        <h1 style={{ fontSize: '1.5rem', letterSpacing: '0.15em', marginBottom: '1rem', fontWeight: 300, color: '#d4af37' }}>
          ADMINISTRATIVE SHIELD ACTIVE
        </h1>
        <p style={{ fontSize: '0.85rem', color: '#666', marginBottom: '2.5rem', lineHeight: '1.6' }}>
          This terminal is restricted to AURA staff members. Please log in with administrative clearances to inspect inventory controls, dispatch queues, and customer directories.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <button 
            onClick={() => demoLogin(true)} // logs in as admin
            className="btn-primary"
            style={{ backgroundColor: '#d4af37', borderColor: '#d4af37', color: '#000' }}
          >
            ENTER AS DEMO ADMINISTRATOR
          </button>
          <button onClick={() => navigate('/')} className="btn-secondary">
            RETURN CLIENT WEB
          </button>
        </div>
      </div>
    );
  }

  // --- HANDLERS ---
  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setProductForm({
      name: '',
      price: '',
      category: 'apparel',
      gender: 'unisex',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800',
      description: '',
      sizes: 'S, M, L, XL',
      colors: 'Carbon Black:#000000, Chalk White:#F5F5F5'
    });
    setIsProductModalOpen(true);
  };

  const handleOpenEditModal = (product) => {
    setEditingProduct(product);
    // Convert array properties back to comma separated strings for editing
    const sizesStr = product.sizes.join(', ');
    const colorsStr = product.colors.map(c => `${c.name}:${c.value}`).join(', ');
    
    setProductForm({
      name: product.name,
      price: product.price,
      category: product.category,
      gender: product.gender,
      image: product.image,
      description: product.description,
      sizes: sizesStr,
      colors: colorsStr
    });
    setIsProductModalOpen(true);
  };

  const handleProductSubmit = (e) => {
    e.preventDefault();
    
    // Parse sizes and colors
    const parsedSizes = productForm.sizes.split(',').map(s => s.trim()).filter(Boolean);
    const parsedColors = productForm.colors.split(',').map(c => {
      const parts = c.split(':');
      if (parts.length >= 2) {
        return { name: parts[0].trim(), value: parts[1].trim() };
      }
      return null;
    }).filter(Boolean);

    const payload = {
      name: productForm.name,
      price: Number(productForm.price),
      category: productForm.category,
      gender: productForm.gender,
      image: productForm.image,
      description: productForm.description,
      sizes: parsedSizes,
      colors: parsedColors
    };

    if (editingProduct) {
      adminEditProduct({ id: editingProduct.id, ...payload });
    } else {
      adminAddProduct(payload);
    }

    setIsProductModalOpen(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this premium listing?")) {
      adminDeleteProduct(id);
    }
  };

  const handleStatusChange = (orderId, newStatus) => {
    adminUpdateOrderStatus(orderId, newStatus);
  };

  // --- STATS CALCULATIONS ---
  const totalRevenue = orders.reduce((sum, ord) => ord.status !== 'Cancelled' ? sum + ord.total : sum, 0);
  const activeOrdersCount = orders.filter(ord => ord.status !== 'Delivered' && ord.status !== 'Cancelled').length;

  return (
    <div className="luxury-container fade-in" style={{ padding: '4rem 0', fontFamily: 'var(--font-primary)' }}>
      {/* Admin Title Banner */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid #141414',
        paddingBottom: '2rem',
        marginBottom: '3rem',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div>
          <span style={{ fontSize: '0.7rem', color: '#d4af37', letterSpacing: '0.25em' }}>
            AURA ADMIN CONSOLE
          </span>
          <h1 style={{ fontSize: '1.75rem', letterSpacing: '0.05em', marginTop: '0.5rem', fontWeight: 300 }}>
            MANAGEMENT WORKSTATION
          </h1>
        </div>
        <button onClick={() => navigate('/account')} className="btn-secondary" style={{ fontSize: '0.75rem' }}>
          EXIT TO STAFF PROFILE
        </button>
      </div>

      {/* Tabs list */}
      <div style={{
        display: 'flex',
        gap: '1.5rem',
        borderBottom: '1px solid #141414',
        marginBottom: '2.5rem',
        flexWrap: 'wrap'
      }} className="admin-tabs">
        <button
          onClick={() => setActiveTab('dashboard')}
          style={{
            padding: '1rem 0.5rem',
            fontSize: '0.8rem',
            letterSpacing: '0.1em',
            color: activeTab === 'dashboard' ? '#fff' : '#666',
            borderBottom: activeTab === 'dashboard' ? '2px solid #fff' : '2px solid transparent',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <LayoutDashboard size={14} /> DASHBOARD
        </button>
        <button
          onClick={() => setActiveTab('products')}
          style={{
            padding: '1rem 0.5rem',
            fontSize: '0.8rem',
            letterSpacing: '0.1em',
            color: activeTab === 'products' ? '#fff' : '#666',
            borderBottom: activeTab === 'products' ? '2px solid #fff' : '2px solid transparent',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <ShoppingCart size={14} /> INVENTORY MANAGER
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          style={{
            padding: '1rem 0.5rem',
            fontSize: '0.8rem',
            letterSpacing: '0.1em',
            color: activeTab === 'orders' ? '#fff' : '#666',
            borderBottom: activeTab === 'orders' ? '2px solid #fff' : '2px solid transparent',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <PackageCheck size={14} /> DISPATCH & ORDERS
        </button>
        <button
          onClick={() => setActiveTab('customers')}
          style={{
            padding: '1rem 0.5rem',
            fontSize: '0.8rem',
            letterSpacing: '0.1em',
            color: activeTab === 'customers' ? '#fff' : '#666',
            borderBottom: activeTab === 'customers' ? '2px solid #fff' : '2px solid transparent',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <Users size={14} /> CLIENT DIRECTORY
        </button>
      </div>

      {/* Main tab context */}
      <div style={{ minHeight: '400px' }} className="admin-content-box">
        
        {/* VIEW 1: DASHBOARD ANALYTICS */}
        {activeTab === 'dashboard' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            {/* Cards Grid */}
            <div className="luxury-grid-4">
              <div style={{ padding: '2rem', backgroundColor: '#050505', border: '1px solid #141414' }}>
                <span style={{ fontSize: '0.65rem', color: '#666', letterSpacing: '0.1em' }}>TOTAL REVENUE</span>
                <h2 style={{ fontSize: '1.5rem', color: '#fff', marginTop: '0.5rem', fontWeight: 400 }}>
                  ₹{totalRevenue.toLocaleString('en-IN')}
                </h2>
              </div>
              <div style={{ padding: '2rem', backgroundColor: '#050505', border: '1px solid #141414' }}>
                <span style={{ fontSize: '0.65rem', color: '#666', letterSpacing: '0.1em' }}>ACTIVE SHIPPINGS</span>
                <h2 style={{ fontSize: '1.5rem', color: '#fff', marginTop: '0.5rem', fontWeight: 400 }}>
                  {activeOrdersCount}
                </h2>
              </div>
              <div style={{ padding: '2rem', backgroundColor: '#050505', border: '1px solid #141414' }}>
                <span style={{ fontSize: '0.65rem', color: '#666', letterSpacing: '0.1em' }}>CLIENT REGISTERED</span>
                <h2 style={{ fontSize: '1.5rem', color: '#fff', marginTop: '0.5rem', fontWeight: 400 }}>
                  {customers.length}
                </h2>
              </div>
              <div style={{ padding: '2rem', backgroundColor: '#050505', border: '1px solid #141414' }}>
                <span style={{ fontSize: '0.65rem', color: '#666', letterSpacing: '0.1em' }}>CATALOG SIZE</span>
                <h2 style={{ fontSize: '1.5rem', color: '#fff', marginTop: '0.5rem', fontWeight: 400 }}>
                  {products.length}
                </h2>
              </div>
            </div>

            {/* Recent activity summary */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }} className="admin-dashboard-split">
              
              {/* Order alerts */}
              <div style={{ padding: '2rem', backgroundColor: '#050505', border: '1px solid #141414' }}>
                <h3 style={{ fontSize: '0.85rem', letterSpacing: '0.1em', marginBottom: '1.5rem', fontWeight: 400 }}>
                  PENDING QUEUE ({orders.filter(o => o.status === 'Processing').length})
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {orders.filter(o => o.status === 'Processing').length === 0 ? (
                    <div style={{ color: '#525252', fontSize: '0.8rem', fontStyle: 'italic' }}>Pending queue is empty.</div>
                  ) : (
                    orders.filter(o => o.status === 'Processing').map(ord => (
                      <div key={ord.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem' }}>
                        <div>
                          <span style={{ color: '#fff', fontWeight: 500 }}>{ord.id}</span>
                          <span style={{ color: '#525252', marginLeft: '8px' }}>{ord.customerName}</span>
                        </div>
                        <button onClick={() => setActiveTab('orders')} className="btn-text" style={{ fontSize: '0.65rem', paddingBottom: '2px' }}>DISPATCH</button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* System details */}
              <div style={{ padding: '2rem', backgroundColor: '#050505', border: '1px solid #141414', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h3 style={{ fontSize: '0.85rem', letterSpacing: '0.1em', marginBottom: '1rem', fontWeight: 400 }}>
                    CONCIERGE SERVER LOG
                  </h3>
                  <p style={{ fontSize: '0.75rem', color: '#666', lineHeight: '1.6' }}>
                    Local database active. State updates are automatically synchronized to client-facing web views. Admin triggers override product and order catalogs in real time.
                  </p>
                </div>
                <div style={{ fontSize: '0.7rem', color: '#525252', display: 'flex', alignItems: 'center', gap: '6px', borderTop: '1px solid #111', paddingTop: '1rem', marginTop: '1rem' }}>
                  <RefreshCw size={12} /> Sync Online | 100% Operations Integrity
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: PRODUCT CRUD MANAGER */}
        {activeTab === 'products' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '1rem', letterSpacing: '0.1em', fontWeight: 300 }}>INVENTORY CATALOG PRODUCTS</h3>
              <button onClick={handleOpenAddModal} className="btn-primary" style={{ display: 'flex', gap: '6px', fontSize: '0.75rem', padding: '0.6rem 1.5rem' }}>
                <Plus size={14} /> ADD NEW PRODUCT
              </button>
            </div>

            {/* Products Table */}
            <div style={{ overflowX: 'auto', border: '1px solid #141414' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', textAlign: 'left' }}>
                <thead>
                  <tr style={{ backgroundColor: '#050505', borderBottom: '1px solid #141414', color: '#666', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '0.1em' }}>
                    <th style={{ padding: '1rem' }}>IMAGE</th>
                    <th style={{ padding: '1rem' }}>NAME</th>
                    <th style={{ padding: '1rem' }}>CATEGORY</th>
                    <th style={{ padding: '1rem' }}>GENDER</th>
                    <th style={{ padding: '1rem' }}>PRICE</th>
                    <th style={{ padding: '1rem', textAlign: 'center' }}>ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map(prod => (
                    <tr key={prod.id} style={{ borderBottom: '1px solid #111' }}>
                      <td style={{ padding: '0.75rem 1rem' }}>
                        <img src={prod.image} alt={prod.name} style={{ width: '40px', height: '50px', objectFit: 'cover', border: '1px solid #222' }} />
                      </td>
                      <td style={{ padding: '0.75rem 1rem', color: '#fff', fontWeight: 400 }}>{prod.name}</td>
                      <td style={{ padding: '0.75rem 1rem', color: '#888', textTransform: 'uppercase' }}>{prod.category}</td>
                      <td style={{ padding: '0.75rem 1rem', color: '#888', textTransform: 'uppercase' }}>{prod.gender}</td>
                      <td style={{ padding: '0.75rem 1rem', color: '#fff' }}>₹{prod.price.toLocaleString('en-IN')}</td>
                      <td style={{ padding: '0.75rem 1rem' }}>
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                          <button onClick={() => handleOpenEditModal(prod)} style={{ color: '#888', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.color = '#fff'} onMouseLeave={(e) => e.currentTarget.style.color = '#888'}>
                            <Edit2 size={14} />
                          </button>
                          <button onClick={() => handleDelete(prod.id)} style={{ color: '#ff3333', cursor: 'pointer' }}>
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* VIEW 3: DISPATCH & ORDERS */}
        {activeTab === 'orders' && (
          <div>
            <h3 style={{ fontSize: '1rem', letterSpacing: '0.1em', marginBottom: '2rem', fontWeight: 300 }}>CLIENT TRANSACTIONS & DISPATCH STATUS</h3>

            <div style={{ overflowX: 'auto', border: '1px solid #141414' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', textAlign: 'left' }}>
                <thead>
                  <tr style={{ backgroundColor: '#050505', borderBottom: '1px solid #141414', color: '#666', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '0.1em' }}>
                    <th style={{ padding: '1rem' }}>ORDER REFERENCE</th>
                    <th style={{ padding: '1rem' }}>CLIENT</th>
                    <th style={{ padding: '1rem' }}>DATE</th>
                    <th style={{ padding: '1rem' }}>AMOUNT</th>
                    <th style={{ padding: '1rem' }}>STATUS</th>
                    <th style={{ padding: '1rem' }}>DISPATCH CONTROL</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map(ord => (
                    <tr key={ord.id} style={{ borderBottom: '1px solid #111' }}>
                      <td style={{ padding: '1rem', color: '#fff', fontWeight: 500 }}>{ord.id}</td>
                      <td style={{ padding: '1rem' }}>
                        <div style={{ color: '#fff' }}>{ord.customerName}</div>
                        <div style={{ fontSize: '0.7rem', color: '#525252' }}>{ord.customerEmail}</div>
                      </td>
                      <td style={{ padding: '1rem', color: '#888' }}>{ord.date}</td>
                      <td style={{ padding: '1rem', color: '#fff' }}>₹{ord.total.toLocaleString('en-IN')}</td>
                      <td style={{ padding: '1rem' }}>
                        <span className="luxury-badge" style={{
                          color: ord.status === 'Delivered' ? '#00ff66' : ord.status === 'Cancelled' ? '#ff3333' : '#fff',
                          borderColor: ord.status === 'Delivered' ? '#00ff66' : ord.status === 'Cancelled' ? '#ff3333' : '#222'
                        }}>
                          {ord.status}
                        </span>
                      </td>
                      <td style={{ padding: '1rem' }}>
                        <select
                          value={ord.status}
                          onChange={(e) => handleStatusChange(ord.id, e.target.value)}
                          style={{
                            padding: '0.35rem 0.5rem',
                            backgroundColor: '#0a0a0a',
                            border: '1px solid #222',
                            color: '#fff',
                            fontSize: '0.75rem',
                            outline: 'none',
                            cursor: 'pointer'
                          }}
                        >
                          <option value="Processing">Processing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Out for Delivery">Out for Delivery</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* VIEW 4: CUSTOMERS DIRECTORY */}
        {activeTab === 'customers' && (
          <div>
            <h3 style={{ fontSize: '1rem', letterSpacing: '0.1em', marginBottom: '2rem', fontWeight: 300 }}>VIP CLIENT ROSTER</h3>

            <div style={{ overflowX: 'auto', border: '1px solid #141414' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', textAlign: 'left' }}>
                <thead>
                  <tr style={{ backgroundColor: '#050505', borderBottom: '1px solid #141414', color: '#666', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '0.1em' }}>
                    <th style={{ padding: '1rem' }}>CLIENT NAME</th>
                    <th style={{ padding: '1rem' }}>EMAIL</th>
                    <th style={{ padding: '1rem' }}>PHONE</th>
                    <th style={{ padding: '1rem', textAlign: 'center' }}>ORDERS PLACED</th>
                    <th style={{ padding: '1rem', textAlign: 'right' }}>TOTAL TRANSACTED</th>
                  </tr>
                </thead>
                <tbody>
                  {customers.map(cust => (
                    <tr key={cust.id} style={{ borderBottom: '1px solid #111' }}>
                      <td style={{ padding: '1rem', color: '#fff', fontWeight: 500 }}>{cust.name}</td>
                      <td style={{ padding: '1rem', color: '#888' }}>{cust.email}</td>
                      <td style={{ padding: '1rem', color: '#888' }}>{cust.phone}</td>
                      <td style={{ padding: '1rem', textAlign: 'center', color: '#fff' }}>{cust.ordersCount}</td>
                      <td style={{ padding: '1rem', textAlign: 'right', color: '#fff', fontWeight: 500 }}>₹{cust.totalSpent.toLocaleString('en-IN')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* --- ADD / EDIT PRODUCT MODAL --- */}
      {isProductModalOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 3000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1rem'
        }}>
          {/* Backdrop */}
          <div 
            onClick={() => setIsProductModalOpen(false)}
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(0,0,0,0.85)',
              backdropFilter: 'blur(5px)'
            }}
          />

          {/* Modal Box */}
          <div style={{
            position: 'relative',
            width: '100%',
            maxWidth: '650px',
            backgroundColor: '#0a0a0a',
            border: '1px solid #222',
            padding: '2.5rem',
            zIndex: 1,
            maxHeight: '90vh',
            overflowY: 'auto'
          }} className="fade-in">
            
            <button 
              onClick={() => setIsProductModalOpen(false)}
              style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', color: '#666', cursor: 'pointer' }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#666'}
            >
              <X size={18} />
            </button>

            <h3 style={{ fontSize: '1rem', letterSpacing: '0.15em', marginBottom: '2rem', fontWeight: 300 }}>
              {editingProduct ? 'EDIT PREMIUM LISTING' : 'CREATING NEW PREMIUM LISTING'}
            </h3>

            <form onSubmit={handleProductSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.7rem', color: '#666', marginBottom: '0.5rem' }}>PRODUCT NAME</label>
                <input
                  type="text"
                  required
                  placeholder="AURA Apex compression..."
                  className="luxury-input"
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                />
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '0.7rem', color: '#666', marginBottom: '0.5rem' }}>PRICE (INR)</label>
                  <input
                    type="number"
                    required
                    placeholder="2999"
                    className="luxury-input"
                    value={productForm.price}
                    onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '0.7rem', color: '#666', marginBottom: '0.5rem' }}>CATEGORY</label>
                  <select
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.85rem 1rem',
                      backgroundColor: '#050505',
                      border: '1px solid #222',
                      color: '#fff',
                      fontSize: '0.85rem',
                      outline: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    <option value="apparel">Apparel</option>
                    <option value="gear">Gear</option>
                    <option value="accessories">Accessories</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '0.7rem', color: '#666', marginBottom: '0.5rem' }}>GENDER</label>
                  <select
                    value={productForm.gender}
                    onChange={(e) => setProductForm({ ...productForm, gender: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.85rem 1rem',
                      backgroundColor: '#050505',
                      border: '1px solid #222',
                      color: '#fff',
                      fontSize: '0.85rem',
                      outline: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    <option value="unisex">Unisex</option>
                    <option value="men">Men</option>
                    <option value="women">Women</option>
                  </select>
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '0.7rem', color: '#666', marginBottom: '0.5rem' }}>IMAGE URL</label>
                  <input
                    type="text"
                    required
                    placeholder="https://images.unsplash.com/..."
                    className="luxury-input"
                    value={productForm.image}
                    onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.7rem', color: '#666', marginBottom: '0.5rem' }}>SIZES (COMMA SEPARATED)</label>
                <input
                  type="text"
                  placeholder="XS, S, M, L, XL"
                  className="luxury-input"
                  value={productForm.sizes}
                  onChange={(e) => setProductForm({ ...productForm, sizes: e.target.value })}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.7rem', color: '#666', marginBottom: '0.5rem' }}>COLORS (FORMAT: Name:HexCode, separated by commas)</label>
                <input
                  type="text"
                  placeholder="Onyx Black:#000000, Slate Grey:#4A4A4A"
                  className="luxury-input"
                  value={productForm.colors}
                  onChange={(e) => setProductForm({ ...productForm, colors: e.target.value })}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.7rem', color: '#666', marginBottom: '0.5rem' }}>DESCRIPTION</label>
                <textarea
                  rows="4"
                  required
                  placeholder="Describe the apparel weave, materials and specs..."
                  className="luxury-input"
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                />
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                {editingProduct ? 'SAVE AMENDMENTS' : 'LAUNCH PRODUCT'}
              </button>
            </form>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .admin-tabs {
            gap: 0.5rem;
          }
          .admin-tabs button {
            flex: 1 1 45%;
            font-size: 0.75rem;
          }
          .admin-dashboard-split {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
