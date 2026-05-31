import React, { useState } from 'react';
import { MessageSquare, Send, X } from 'lucide-react';

export default function WhatsAppFloat() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    
    // Open a mock WhatsApp link
    const encodedText = encodeURIComponent(message);
    const phoneNumber = "919876543210"; // dummy number
    window.open(`https://wa.me/${phoneNumber}?text=${encodedText}`, '_blank');
    setMessage('');
    setIsOpen(false);
  };

  return (
    <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 1000, fontFamily: 'var(--font-primary)' }}>
      {/* Popover Window */}
      {isOpen && (
        <div style={{
          backgroundColor: '#0a0a0a',
          border: '1px solid #222',
          borderRadius: '4px',
          padding: '1.25rem',
          width: '300px',
          marginBottom: '1rem',
          boxShadow: 'var(--shadow-lg)',
          animation: 'fadeIn 0.3s ease forwards'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <div>
              <h4 style={{ fontSize: '0.85rem', letterSpacing: '0.1em', fontWeight: 500, color: '#fff' }}>AURA CONCIERGE</h4>
              <span style={{ fontSize: '0.65rem', color: '#00ff66', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ width: '6px', height: '6px', backgroundColor: '#00ff66', borderRadius: '50%' }}></span>
                Online & Ready
              </span>
            </div>
            <button onClick={() => setIsOpen(false)} style={{ color: '#666', cursor: 'pointer' }}>
              <X size={16} />
            </button>
          </div>
          <p style={{ fontSize: '0.75rem', color: '#a0a0a0', marginBottom: '1rem' }}>
            Inquire about sizing, custom athletic fits, or corporate corporate bulk orders.
          </p>
          <form onSubmit={handleSend} style={{ display: 'flex', gap: '0.5rem' }}>
            <input
              type="text"
              placeholder="Ask AURA concierge..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              style={{
                flex: 1,
                padding: '0.5rem 0.75rem',
                fontSize: '0.8rem',
                backgroundColor: '#121212',
                border: '1px solid #333',
                color: '#fff',
                borderRadius: '2px'
              }}
            />
            <button type="submit" style={{
              backgroundColor: '#fff',
              color: '#000',
              padding: '0.5rem',
              borderRadius: '2px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Send size={14} />
            </button>
          </form>
        </div>
      )}

      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '56px',
          height: '56px',
          backgroundColor: '#fff',
          color: '#000',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: 'var(--shadow-lg)',
          border: '1px solid #fff',
          transition: 'transform 0.3s ease',
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        <MessageSquare size={24} />
      </button>
    </div>
  );
}
