import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 5000);
  };

  return (
    <footer style={{
      backgroundColor: '#030303',
      borderTop: '1px solid #141414',
      padding: '5rem 0 2rem 0',
      color: 'var(--text-secondary)',
      fontSize: '0.85rem',
      fontFamily: 'var(--font-primary)'
    }}>
      <div className="luxury-container">
        {/* Top Grid */}
        <div className="luxury-grid-4" style={{ marginBottom: '4rem' }}>
          {/* Brand Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h3 style={{ fontSize: '0.9rem', color: '#fff', letterSpacing: '0.2em' }}>AURA ATHLETICS</h3>
            <p style={{ color: '#666', fontSize: '0.75rem', lineHeight: '1.7' }}>
              Precision-engineered luxury fitness apparel and accessories for the corporate elite, runners, and high-performance athletes.
            </p>
            {/* Social Icons */}
            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ color: '#525252' }} onMouseEnter={(e) => e.currentTarget.style.color = '#fff'} onMouseLeave={(e) => e.currentTarget.style.color = '#525252'}>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={{ color: '#525252' }} onMouseEnter={(e) => e.currentTarget.style.color = '#fff'} onMouseLeave={(e) => e.currentTarget.style.color = '#525252'}>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" style={{ color: '#525252' }} onMouseEnter={(e) => e.currentTarget.style.color = '#fff'} onMouseLeave={(e) => e.currentTarget.style.color = '#525252'}>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/><path d="m10 15 5-3-5-3z"/></svg>
              </a>
            </div>
          </div>

          {/* Catalog Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <h4 style={{ fontSize: '0.75rem', color: '#fff', letterSpacing: '0.15em', marginBottom: '0.5rem' }}>COLLECTIONS</h4>
            <Link to="/catalog?category=apparel" className="footer-link">Apparel</Link>
            <Link to="/catalog?category=gear" className="footer-link">Gear</Link>
            <Link to="/catalog?category=accessories" className="footer-link">Accessories</Link>
            <Link to="/catalog" className="footer-link">All Products</Link>
          </div>

          {/* Support Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <h4 style={{ fontSize: '0.75rem', color: '#fff', letterSpacing: '0.15em', marginBottom: '0.5rem' }}>SUPPORT</h4>
            <Link to="/contact" className="footer-link">Client Concierge</Link>
            <Link to="/policies/shipping" className="footer-link">Shipping Information</Link>
            <Link to="/policies/returns" className="footer-link">Returns & Exchanges</Link>
            <Link to="/contact" className="footer-link">Corporate Partnerships</Link>
          </div>

          {/* Newsletter Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <h4 style={{ fontSize: '0.75rem', color: '#fff', letterSpacing: '0.15em', marginBottom: '0.5rem' }}>NEWSLETTER</h4>
            <p style={{ color: '#666', fontSize: '0.75rem', lineHeight: '1.5' }}>
              Subscribe to unlock private drops and elite athletic insights.
            </p>
            <form onSubmit={handleSubscribe} style={{
              display: 'flex',
              borderBottom: '1px solid #222',
              paddingBottom: '4px',
              marginTop: '0.5rem'
            }}>
              <input
                type="email"
                placeholder="YOUR EMAIL"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  flex: 1,
                  backgroundColor: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: '#fff',
                  fontSize: '0.75rem',
                  letterSpacing: '0.1em'
                }}
                required
              />
              <button type="submit" style={{ cursor: 'pointer', color: '#fff' }}>
                <ArrowRight size={16} />
              </button>
            </form>
            {subscribed && (
              <span style={{ fontSize: '0.7rem', color: '#fff', marginTop: '4px', animation: 'fadeIn 0.3s ease' }}>
                WELCOME TO THE ELITE LIST.
              </span>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: '1px solid #141414',
          paddingTop: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          color: '#525252',
          fontSize: '0.7rem',
          letterSpacing: '0.05em'
        }}>
          <div>
            &copy; {new Date().getFullYear()} AURA ATHLETICS. ALL RIGHTS RESERVED.
          </div>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link to="/policies/terms" className="footer-link-small">TERMS OF SERVICE</Link>
            <Link to="/policies/returns" className="footer-link-small">PRIVACY POLICY</Link>
            <a href="#payment-methods" className="footer-link-small">PAYMENT METHODS</a>
          </div>
        </div>
      </div>

      <style>{`
        .footer-link {
          color: #666;
          font-size: 0.8rem;
          letter-spacing: 0.05em;
          transition: color 0.2s ease;
        }
        .footer-link:hover {
          color: #fff;
        }
        .footer-link-small {
          color: #525252;
          transition: color 0.2s ease;
        }
        .footer-link-small:hover {
          color: #a3a3a3;
        }
      `}</style>
    </footer>
  );
}
