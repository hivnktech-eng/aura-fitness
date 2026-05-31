import React from 'react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import { Trash2, ShoppingBag, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Wishlist() {
  const { wishlist, products, toggleWishlist, addToCart } = useStore();
  const navigate = useNavigate();

  // Find actual products in wishlist
  const wishlistedItems = products.filter((prod) => wishlist.includes(prod.id));

  return (
    <div className="luxury-container fade-in" style={{ padding: '4rem 0', minHeight: '60vh', fontFamily: 'var(--font-primary)' }}>
      {/* Page Header */}
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <Heart size={28} style={{ color: '#fff', marginBottom: '1rem' }} />
        <h1 style={{ fontSize: '2rem', letterSpacing: '0.15em', fontWeight: 300 }}>YOUR WISHLIST</h1>
        <p style={{ fontSize: '0.8rem', color: '#666', marginTop: '0.5rem', letterSpacing: '0.05em' }}>
          Items you are tracking for your active training routine.
        </p>
      </div>

      {wishlistedItems.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '5rem 0',
          border: '1px dashed #222',
          borderRadius: '4px',
          color: '#666'
        }}>
          <p style={{ fontSize: '0.9rem', letterSpacing: '0.1em', marginBottom: '1.5rem' }}>YOUR WISHLIST IS CURRENTLY EMPTY</p>
          <button onClick={() => navigate('/catalog')} className="btn-primary">
            DISCOVER PRODUCTS
          </button>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '2rem'
        }}>
          {wishlistedItems.map((product) => (
            <div key={product.id} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <ProductCard product={product} />
              
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  onClick={() => {
                    addToCart(product, 1, product.sizes[0], product.colors[0]?.name || '');
                    toggleWishlist(product.id);
                  }}
                  className="btn-primary"
                  style={{
                    flex: 1,
                    fontSize: '0.7rem',
                    padding: '0.5rem 1rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '4px'
                  }}
                >
                  <ShoppingBag size={12} /> ADD TO BAG
                </button>
                
                <button
                  onClick={() => toggleWishlist(product.id)}
                  style={{
                    padding: '0.5rem',
                    border: '1px solid #222',
                    cursor: 'pointer',
                    color: '#666',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#666'}
                  title="Remove from Wishlist"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
