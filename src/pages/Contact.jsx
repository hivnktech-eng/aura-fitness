import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', phone: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleWhatsAppInquiry = () => {
    const messageText = "Hello AURA Concierge, I would like to inquire about corporate fits and custom orders.";
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(messageText)}`, '_blank');
  };

  return (
    <div className="luxury-container fade-in" style={{ padding: '5rem 0', fontFamily: 'var(--font-primary)' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <span style={{ fontSize: '0.7rem', color: '#666', letterSpacing: '0.3em' }}>CLIENT RELATIONS</span>
        <h1 style={{ fontSize: '2rem', letterSpacing: '0.15em', marginTop: '0.5rem', fontWeight: 300 }}>
          CONCIERGE & SUPPORT
        </h1>
        <p style={{ fontSize: '0.8rem', color: '#888', maxWidth: '500px', margin: '0.75rem auto 0 auto', fontWeight: 300 }}>
          Have sizing inquiries or need help with custom sports wear? Get in touch with our representative instantly.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(12, 1fr)',
        gap: '4rem'
      }} className="contact-grid">
        
        {/* Left Side: Contact Information */}
        <div style={{ gridColumn: 'span 5' }} className="contact-info-col">
          <h3 style={{ fontSize: '0.9rem', letterSpacing: '0.15em', marginBottom: '2rem', fontWeight: 400 }}>
            AURA HQ TERMINALS
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <MapPin size={20} style={{ color: '#fff', marginTop: '3px' }} />
              <div>
                <h4 style={{ fontSize: '0.8rem', letterSpacing: '0.05em', color: '#fff', marginBottom: '0.25rem' }}>OFFICE</h4>
                <p style={{ fontSize: '0.8rem', color: '#888', lineHeight: '1.6' }}>
                  Aura Athletics HQ, 14th Floor, Maker Chambers VI, Nariman Point, Mumbai, Maharashtra 400021
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <Mail size={20} style={{ color: '#fff', marginTop: '3px' }} />
              <div>
                <h4 style={{ fontSize: '0.8rem', letterSpacing: '0.05em', color: '#fff', marginBottom: '0.25rem' }}>DIGITAL MAIL</h4>
                <a href="mailto:concierge@auraathletics.com" style={{ fontSize: '0.8rem', color: '#888' }}>
                  concierge@auraathletics.com
                </a>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <Phone size={20} style={{ color: '#fff', marginTop: '3px' }} />
              <div>
                <h4 style={{ fontSize: '0.8rem', letterSpacing: '0.05em', color: '#fff', marginBottom: '0.25rem' }}>SUPPORT HOTLINE</h4>
                <p style={{ fontSize: '0.8rem', color: '#888' }}>
                  +91 (22) 6699 8800 (Mon - Sat, 09:00 - 18:00 IST)
                </p>
              </div>
            </div>
          </div>

          {/* Direct WhatsApp Callout */}
          <div style={{
            marginTop: '3.5rem',
            padding: '2rem',
            backgroundColor: '#050505',
            border: '1px solid #141414',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem'
          }}>
            <h4 style={{ fontSize: '0.8rem', color: '#fff', letterSpacing: '0.05em' }}>INSTANT MESSENGER</h4>
            <p style={{ fontSize: '0.75rem', color: '#666', lineHeight: '1.5', margin: 0 }}>
              Initiate a high-priority chat on WhatsApp. Average response time is under 15 minutes.
            </p>
            <button 
              onClick={handleWhatsAppInquiry}
              className="btn-secondary"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                fontSize: '0.75rem',
                padding: '0.65rem 1.5rem',
                width: '100%'
              }}
            >
              <MessageSquare size={16} /> CONNECT ON WHATSAPP
            </button>
          </div>
        </div>

        {/* Right Side: Form */}
        <div style={{ gridColumn: 'span 7' }} className="contact-form-col">
          <h3 style={{ fontSize: '0.9rem', letterSpacing: '0.15em', marginBottom: '2rem', fontWeight: 400 }}>
            SEND DIGITAL TRANSMISSION
          </h3>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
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

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }} className="form-row-2">
              <div style={{ flex: 1, minWidth: '200px' }}>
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
              <div style={{ flex: 1, minWidth: '200px' }}>
                <label style={{ display: 'block', fontSize: '0.7rem', color: '#666', marginBottom: '0.5rem', letterSpacing: '0.05em' }}>CONTACT NUMBER</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+91 98765 43210"
                  className="luxury-input"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.7rem', color: '#666', marginBottom: '0.5rem', letterSpacing: '0.05em' }}>TRANSMISSION MESSAGE</label>
              <textarea
                name="message"
                required
                rows="6"
                placeholder="Type details regarding sizing, order status, or customized branding..."
                className="luxury-input"
                value={formData.message}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn-primary" style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
              <Send size={14} /> SEND TRANSMISSION
            </button>

            {submitted && (
              <div style={{
                backgroundColor: '#0a0a0a',
                border: '1px solid #222',
                color: '#fff',
                padding: '1rem',
                textAlign: 'center',
                fontSize: '0.8rem',
                marginTop: '1rem'
              }}>
                Transmission secured. Our support team will respond to your inquiry shortly.
              </div>
            )}
          </form>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid > div {
            grid-column: span 12 !important;
          }
        }
      `}</style>
    </div>
  );
}
