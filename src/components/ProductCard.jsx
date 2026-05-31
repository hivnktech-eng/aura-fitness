import React, { useState } from 'react';
import { Heart, Star, Eye } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useNavigate } from 'react-router-dom';
import QuickViewModal from './QuickViewModal';

export default function ProductCard({ product }) {
  const { wishlist, toggleWishlist } = useStore();
  const [isHovered, setIsHovered] = useState(false);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const navigate = useNavigate();

  const isWishlisted = wishlist.includes(product.id);

  return (
    <>
      <div 
        style={{
          fontFamily: 'var(--font-primary)',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#030303',
          border: '1px solid #141414',
          transition: 'all 0.3s ease'
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Wishlist Icon */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            zIndex: 10,
            cursor: 'pointer',
            color: isWishlisted ? '#fff' : '#666',
            backgroundColor: 'rgba(0, 0, 0, 0.4)',
            borderRadius: '50%',
            width: '32px',
            height: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'color 0.2s ease',
            border: '1px solid rgba(255, 255, 255, 0.05)'
          }}
          onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
          onMouseLeave={(e) => e.currentTarget.style.color = isWishlisted ? '#fff' : '#666'}
        >
          <Heart size={15} fill={isWishlisted ? '#fff' : 'none'} />
        </button>

        {/* Product Image Wrapper */}
        <div 
          onClick={() => navigate(`/product/${product.id}`)}
          style={{
            position: 'relative',
            width: '100%',
            paddingBottom: '125%', // 4:5 ratio for portrait apparel layouts
            overflow: 'hidden',
            cursor: 'pointer',
            backgroundColor: '#0a0a0a'
          }}
        >
          <img 
            src={isHovered && product.gallery?.[1] ? product.gallery[1] : product.image} 
            alt={product.name} 
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
              transform: isHovered ? 'scale(1.05)' : 'scale(1)'
            }}
          />

          {/* Quick View Overlay (Desktop only) */}
          {isHovered && (
            <div style={{
              position: 'absolute',
              bottom: '1rem',
              left: '1rem',
              right: '1rem',
              display: 'flex',
              justifyContent: 'center',
              animation: 'fadeInUpShort 0.3s ease forwards'
            }}>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setIsQuickViewOpen(true);
                }}
                className="btn-primary"
                style={{
                  width: '100%',
                  fontSize: '0.7rem',
                  padding: '0.5rem 1rem',
                  display: 'flex',
                  gap: '0.4rem',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(5px)'
                }}
              >
                <Eye size={12} /> QUICK PREVIEW
              </button>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div style={{ padding: '1rem 0.5rem 0.75rem 0.5rem' }}>
          <span style={{ fontSize: '0.65rem', color: '#666', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            {product.category} {product.gender !== 'unisex' && `| ${product.gender}`}
          </span>
          <h4 
            onClick={() => navigate(`/product/${product.id}`)}
            style={{
              fontSize: '0.8rem',
              fontWeight: 400,
              letterSpacing: '0.05em',
              marginTop: '0.25rem',
              marginBottom: '0.4rem',
              cursor: 'pointer',
              color: '#fff',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              textTransform: 'none'
            }}
          >
            {product.name}
          </h4>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 500, color: '#fff' }}>
              ₹{product.price.toLocaleString('en-IN')}
            </span>

            {/* Stars */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '2px', color: '#fff' }}>
              <Star size={10} fill="#fff" />
              <span style={{ fontSize: '0.7rem', color: '#888' }}>{product.rating}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      <QuickViewModal 
        product={product} 
        isOpen={isQuickViewOpen} 
        onClose={() => setIsQuickViewOpen(false)} 
      />

      <style>{`
        @keyframes fadeInUpShort {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
}
