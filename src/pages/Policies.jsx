import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShieldCheck, Truck, RotateCcw, FileText } from 'lucide-react';

export default function Policies() {
  const { type } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('shipping');

  // Sync tab with URL parameter
  useEffect(() => {
    if (type) {
      setActiveTab(type);
    }
  }, [type]);

  const handleTabChange = (tabName) => {
    setActiveTab(tabName);
    navigate(`/policies/${tabName}`);
  };

  return (
    <div className="luxury-container fade-in" style={{ padding: '5rem 0', fontFamily: 'var(--font-primary)' }}>
      {/* Tab Selectors */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        borderBottom: '1px solid #141414',
        marginBottom: '4.5rem',
        flexWrap: 'wrap'
      }}>
        <button
          onClick={() => handleTabChange('shipping')}
          style={{
            padding: '1.25rem 2rem',
            fontSize: '0.8rem',
            letterSpacing: '0.15em',
            color: activeTab === 'shipping' ? '#fff' : '#666',
            borderBottom: activeTab === 'shipping' ? '2px solid #fff' : '2px solid transparent',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <Truck size={14} /> SHIPPING INFORMATION
        </button>
        <button
          onClick={() => handleTabChange('returns')}
          style={{
            padding: '1.25rem 2rem',
            fontSize: '0.8rem',
            letterSpacing: '0.15em',
            color: activeTab === 'returns' ? '#fff' : '#666',
            borderBottom: activeTab === 'returns' ? '2px solid #fff' : '2px solid transparent',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <RotateCcw size={14} /> RETURN POLICY
        </button>
        <button
          onClick={() => handleTabChange('terms')}
          style={{
            padding: '1.25rem 2rem',
            fontSize: '0.8rem',
            letterSpacing: '0.15em',
            color: activeTab === 'terms' ? '#fff' : '#666',
            borderBottom: activeTab === 'terms' ? '2px solid #fff' : '2px solid transparent',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <FileText size={14} /> TERMS & CONDITIONS
        </button>
      </div>

      {/* Policies details container */}
      <div style={{ maxWidth: '800px', margin: '0 auto', fontSize: '0.9rem', lineHeight: '1.8', color: '#a0a0a0' }}>
        
        {/* SHIPPING INFORMATION */}
        {activeTab === 'shipping' && (
          <div style={{ animation: 'fadeIn 0.3s ease' }}>
            <h2 style={{ fontSize: '1.25rem', color: '#fff', letterSpacing: '0.1em', marginBottom: '1.5rem', fontWeight: 300 }}>
              PREMIUM SHIPPING SERVICES
            </h2>
            <p style={{ marginBottom: '1.5rem' }}>
              At AURA Athletics, we design high-performance wear. To ensure garments arrive in immaculate condition, we partner with premier international logistics providers to coordinate secure routes and tracking.
            </p>
            <h4 style={{ fontSize: '0.8rem', color: '#fff', letterSpacing: '0.1em', marginTop: '2rem', marginBottom: '0.75rem' }}>DOMESTIC TRANSIT TIMELINES</h4>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li><strong>Metropolitan Regions:</strong> Delivery in 2 - 3 business days via air freight shipping.</li>
              <li><strong>Other Regions:</strong> Delivery in 4 - 6 business days.</li>
              <li><strong>Corporate Consignments:</strong> Timelines for bulk orders are coordinated separately.</li>
            </ul>
            <h4 style={{ fontSize: '0.8rem', color: '#fff', letterSpacing: '0.1em', marginTop: '2rem', marginBottom: '0.75rem' }}>DISPATCH FEES</h4>
            <p style={{ marginBottom: '1.5rem' }}>
              Standard delivery charges are ₹150 for orders below ₹5,000. All transactions exceeding ₹5,000 receive complimentary luxury priority shipping.
            </p>
            <h4 style={{ fontSize: '0.8rem', color: '#fff', letterSpacing: '0.1em', marginTop: '2rem', marginBottom: '0.75rem' }}>SECURE DELIVERY & TRACKING</h4>
            <p>
              Once your shipment enters the courier network, tracking numbers (e.g. TRK-AURA-XXXXXX) will be sent to your account profile immediately. All shipments require an signature upon delivery to prevent parcel theft.
            </p>
          </div>
        )}

        {/* RETURN POLICY */}
        {activeTab === 'returns' && (
          <div style={{ animation: 'fadeIn 0.3s ease' }}>
            <h2 style={{ fontSize: '1.25rem', color: '#fff', letterSpacing: '0.1em', marginBottom: '1.5rem', fontWeight: 300 }}>
              14-DAY PERFORMANCE GUARANTEE
            </h2>
            <p style={{ marginBottom: '1.5rem' }}>
              We stands behind the quality of our sports garments. If a size or fit does not meet your exact performance expectations, we offer a complimentary 14-day return and exchange policy.
            </p>
            <h4 style={{ fontSize: '0.8rem', color: '#fff', letterSpacing: '0.1em', marginTop: '2rem', marginBottom: '0.75rem' }}>RETURN CRITERIA</h4>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li>Items must be unworn, unwashed, and in brand new condition.</li>
              <li>All original AURA product labels and tags must remain attached.</li>
              <li>Garments must show no sweat markings, gym chalk, or cosmetic residues.</li>
              <li>For hygienic reasons, water bottles, socks, and compression undergarments cannot be returned.</li>
            </ul>
            <h4 style={{ fontSize: '0.8rem', color: '#fff', letterSpacing: '0.1em', marginTop: '2rem', marginBottom: '0.75rem' }}>PROCESS A RETURN</h4>
            <p style={{ marginBottom: '1.5rem' }}>
              To initiate a return, navigate to your client concierge dashboard or drop a message to our WhatsApp support crew. A support representative will coordinate a home pickup at your convenient schedule.
            </p>
            <h4 style={{ fontSize: '0.8rem', color: '#fff', letterSpacing: '0.1em', marginTop: '2rem', marginBottom: '0.75rem' }}>REFUND CREDITS</h4>
            <p>
              Refunds will be processed back to the original payment method (Credit Card/UPI) within 5 - 7 business days following inspect clearance at Nariman Point headquarters.
            </p>
          </div>
        )}

        {/* TERMS & CONDITIONS */}
        {activeTab === 'terms' && (
          <div style={{ animation: 'fadeIn 0.3s ease' }}>
            <h2 style={{ fontSize: '1.25rem', color: '#fff', letterSpacing: '0.1em', marginBottom: '1.5rem', fontWeight: 300 }}>
              PLATFORM DISCLOSURES & TERMS
            </h2>
            <p style={{ marginBottom: '1.5rem' }}>
              Welcome to AURA Athletics. By entering our digital catalog or completing transactions, you agree to comply with the terms set forth.
            </p>
            <h4 style={{ fontSize: '0.8rem', color: '#fff', letterSpacing: '0.1em', marginTop: '2rem', marginBottom: '0.75rem' }}>INTELLECTUAL PROPERTY</h4>
            <p style={{ marginBottom: '1.5rem' }}>
              All brand marks, textile patterns, engineering blueprints, logo designs, and typography configurations featured on this platform are owned by AURA Athletics Inc. and are protected under international copyright regulations.
            </p>
            <h4 style={{ fontSize: '0.8rem', color: '#fff', letterSpacing: '0.1em', marginTop: '2rem', marginBottom: '0.75rem' }}>LIABILITY CAPS</h4>
            <p style={{ marginBottom: '1.5rem' }}>
              We construct premium apparel. AURA Athletics is not liable for minor athletic chafing, misuse of compression garments during high-heat environments, or typical wear-and-tear damages.
            </p>
            <h4 style={{ fontSize: '0.8rem', color: '#fff', letterSpacing: '0.1em', marginTop: '2rem', marginBottom: '0.75rem' }}>GOVERNING LAWS</h4>
            <p>
              Platform terms and conditions are governed under the regulations of the Republic of India. Disputes shall fall exclusively within the jurisdiction of the courts of Mumbai.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
