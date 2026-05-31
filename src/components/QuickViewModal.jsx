import React, { useState } from 'react';
import { X, Heart, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useNavigate } from 'react-router-dom';

export default function QuickViewModal({ product, isOpen, onClose }) {
  if (!isOpen || !product) return null;

  const { addToCart, toggleWishlist, wishlist } = useStore();
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || '');
  const [added, setAdded] = useState(false);
  const navigate = useNavigate();

  const isWishlisted = wishlist.includes(product.id);

  const handleAddToCart = () => {
    addToCart(product, 1, selectedSize, selectedColor);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
    }, 2000);
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 2500,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem',
      fontFamily: 'var(--font-primary)'
    }}>
      {/* Backdrop */}
      <div 
        onClick={onClose}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          backdropFilter: 'blur(5px)',
          animation: 'fadeIn 0.2s ease forwards'
        }}
      />

      {/* Modal Container */}
      <div style={{
        position: 'relative',
        width: '100%',
        maxWidth: '850px',
        backgroundColor: '#070707',
        border: '1px solid #1c1c1c',
        borderRadius: '4px',
        display: 'flex',
        flexWrap: 'wrap',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-lg)',
        zIndex: 1,
        animation: 'fadeInUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards'
      }}>
        {/* Close Button */}
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            color: '#fff',
            cursor: 'pointer',
            backgroundColor: 'rgba(0,0,0,0.5)',
            borderRadius: '50%',
            padding: '4px',
            zIndex: 10
          }}
        >
          <X size={18} />
        </button>

        {/* Left Side: Product Image */}
        <div style={{
          flex: '1 1 400px',
          height: '450px',
          overflow: 'hidden',
          borderRight: '1px solid #111'
        }}>
          <img 
            src={product.image} 
            alt={product.name} 
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          />
        </div>

        {/* Right Side: Product Details */}
        <div style={{
          flex: '1 1 400px',
          padding: '2.5rem 2rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          maxHeight: '450px',
          overflowY: 'auto'
        }}>
          <div>
            <span style={{ fontSize: '0.65rem', color: '#666', textTransform: 'uppercase', letterSpacing: '0.15em' }}>
              {product.category} {product.gender !== 'unisex' && `| ${product.gender}`}
            </span>
            <h3 style={{ fontSize: '1.2rem', letterSpacing: '0.05em', marginTop: '0.5rem', marginBottom: '0.75rem', fontWeight: 300 }}>
              {product.name}
            </h3>
            
            <div style={{ fontSize: '1.1rem', fontWeight: 400, marginBottom: '1.25rem' }}>
              ₹{product.price.toLocaleString('en-IN')}
            </div>

            <p style={{ fontSize: '0.8rem', color: '#a0a0a0', lineHeight: '1.6', marginBottom: '1.5rem' }}>
              {product.description}
            </p>

            {/* Colors Select */}
            {product.colors.length > 0 && (
              <div style={{ marginBottom: '1.25rem' }}>
                <span style={{ fontSize: '0.7rem', color: '#666', letterSpacing: '0.1em', display: 'block', marginBottom: '0.5rem' }}>COLORS</span>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {product.colors.map(color => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      style={{
                        width: '24px',
                        height: '24px',
                        backgroundColor: color.value,
                        borderRadius: '50%',
                        border: selectedColor === color.name ? '2px solid #fff' : '1px solid #333',
                        cursor: 'pointer',
                        transform: selectedColor === color.name ? 'scale(1.15)' : 'none',
                        transition: 'all 0.2s ease'
                      }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Sizes Select */}
            {product.sizes.length > 0 && product.sizes[0] !== 'One Size' && (
              <div style={{ marginBottom: '1.5rem' }}>
                <span style={{ fontSize: '0.7rem', color: '#666', letterSpacing: '0.1em', display: 'block', marginBottom: '0.5rem' }}>SIZES</span>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      style={{
                        padding: '0.4rem 0.8rem',
                        fontSize: '0.75rem',
                        border: '1px solid',
                        borderColor: selectedSize === size ? '#fff' : '#222',
                        backgroundColor: selectedSize === size ? '#fff' : 'transparent',
                        color: selectedSize === size ? '#000' : '#fff',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Row */}
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button 
              onClick={handleAddToCart}
              className="btn-primary"
              style={{ flex: 1, display: 'flex', gap: '0.5rem', alignItems: 'center', justifyContent: 'center' }}
            >
              {added ? "ADDED TO BAG" : (
                <>
                  <ShoppingBag size={16} /> ADD TO BAG
                </>
              )}
            </button>

            <button 
              onClick={() => toggleWishlist(product.id)}
              style={{
                width: '45px',
                border: '1px solid #222',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: isWishlisted ? '#fff' : '#666',
                backgroundColor: isWishlisted ? '#111' : 'transparent',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.borderColor = '#fff'}
              onMouseLeave={(e) => e.currentTarget.style.borderColor = '#222'}
            >
              <Heart size={16} fill={isWishlisted ? '#fff' : 'none'} />
            </button>
          </div>

          <button
            onClick={() => {
              onClose();
              navigate(`/product/${product.id}`);
            }}
            style={{
              marginTop: '1rem',
              fontSize: '0.7rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: '#666',
              alignSelf: 'center',
              cursor: 'pointer',
              borderBottom: '1px solid transparent',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
            onMouseLeave={(e) => e.currentTarget.style.color = '#666'}
          >
            VIEW FULL DETAILS
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
