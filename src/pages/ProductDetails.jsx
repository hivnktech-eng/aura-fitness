import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Heart, Star, ShoppingBag, Plus, Minus, ArrowLeft, Send } from 'lucide-react';
import ProductCard from '../components/ProductCard';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart, toggleWishlist, wishlist, addProductReview, currentUser } = useStore();

  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  // Review Form States
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  // Find product by id
  useEffect(() => {
    const foundProduct = products.find(p => p.id === id);
    if (foundProduct) {
      setProduct(foundProduct);
      setActiveImage(foundProduct.image);
      setSelectedSize(foundProduct.sizes[0] || '');
      setSelectedColor(foundProduct.colors[0]?.name || '');
      setQuantity(1);
      setReviewSubmitted(false);
      setReviewName(currentUser ? currentUser.name : '');
    } else {
      // product not found redirection
      navigate('/catalog');
    }
  }, [id, products, currentUser, navigate]);

  if (!product) return (
    <div style={{ height: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }} className="shimmer" />
  );

  const isWishlisted = wishlist.includes(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedColor);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewText.trim()) return;
    
    const userName = reviewName.trim() || (currentUser ? currentUser.name : "Anonymous");
    addProductReview(product.id, reviewText, reviewRating, userName);
    setReviewText('');
    setReviewSubmitted(true);
    setTimeout(() => setReviewSubmitted(false), 4000);
  };

  // Recommended products in same category
  const recommendations = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="luxury-container fade-in" style={{ padding: '3rem 0', fontFamily: 'var(--font-primary)' }}>
      {/* Back Button */}
      <button 
        onClick={() => navigate(-1)} 
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '0.75rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          marginBottom: '2rem',
          color: '#666',
          cursor: 'pointer'
        }}
        onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
        onMouseLeave={(e) => e.currentTarget.style.color = '#666'}
      >
        <ArrowLeft size={14} /> BACK TO PRODUCTS
      </button>

      {/* Main Layout Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(12, 1fr)',
        gap: '3rem',
        marginBottom: '5rem'
      }} className="product-detail-layout">
        
        {/* Left Column: Gallery */}
        <div style={{ gridColumn: 'span 7' }} className="product-detail-gallery">
          {/* Main Display */}
          <div style={{
            width: '100%',
            height: '600px',
            backgroundColor: '#0a0a0a',
            border: '1px solid #141414',
            overflow: 'hidden',
            marginBottom: '1rem'
          }}>
            <img 
              src={activeImage} 
              alt={product.name} 
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover'
              }}
            />
          </div>

          {/* Thumbnails */}
          {product.gallery && product.gallery.length > 1 && (
            <div style={{ display: 'flex', gap: '1rem' }}>
              {product.gallery.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  style={{
                    width: '90px',
                    height: '110px',
                    backgroundColor: '#0a0a0a',
                    border: '1px solid',
                    borderColor: activeImage === img ? '#fff' : '#141414',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    padding: 0
                  }}
                >
                  <img src={img} alt="thumbnail" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Buying controls */}
        <div style={{ gridColumn: 'span 5', display: 'flex', flexDirection: 'column', gap: '2rem' }} className="product-detail-buy">
          <div>
            <span style={{ fontSize: '0.7rem', color: '#666', textTransform: 'uppercase', letterSpacing: '0.15em' }}>
              {product.category} {product.gender !== 'unisex' && `| ${product.gender}`}
            </span>
            <h1 style={{ fontSize: '1.75rem', letterSpacing: '0.05em', marginTop: '0.5rem', marginBottom: '0.5rem', fontWeight: 300 }}>
              {product.name}
            </h1>

            {/* Ratings */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', color: '#fff' }}>
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={13} 
                    fill={i < Math.floor(product.rating) ? '#fff' : 'none'} 
                    color={i < Math.floor(product.rating) ? '#fff' : '#444'} 
                  />
                ))}
              </div>
              <span style={{ fontSize: '0.75rem', color: '#666', marginLeft: '6px' }}>
                {product.rating} ({product.reviews.length} reviews)
              </span>
            </div>

            <div style={{ fontSize: '1.3rem', fontWeight: 400, color: '#fff' }}>
              ₹{product.price.toLocaleString('en-IN')}
            </div>
          </div>

          {/* Description */}
          <div style={{ borderBottom: '1px solid #141414', paddingBottom: '1.5rem' }}>
            <p style={{ fontSize: '0.85rem', color: '#a0a0a0', lineHeight: '1.7' }}>
              {product.description}
            </p>
          </div>

          {/* Configuration Form */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Colors Swatches */}
            {product.colors.length > 0 && (
              <div>
                <span style={{ fontSize: '0.7rem', color: '#666', letterSpacing: '0.15em', display: 'block', marginBottom: '0.5rem' }}>COLOR: {selectedColor}</span>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {product.colors.map(color => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      style={{
                        width: '28px',
                        height: '28px',
                        backgroundColor: color.value,
                        borderRadius: '50%',
                        border: selectedColor === color.name ? '2px solid #fff' : '1px solid #333',
                        cursor: 'pointer',
                        transform: selectedColor === color.name ? 'scale(1.1)' : 'none',
                        transition: 'all 0.2s ease'
                      }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Sizes Swatches */}
            {product.sizes.length > 0 && product.sizes[0] !== 'One Size' && (
              <div>
                <span style={{ fontSize: '0.7rem', color: '#666', letterSpacing: '0.15em', display: 'block', marginBottom: '0.5rem' }}>SIZE: {selectedSize}</span>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      style={{
                        padding: '0.5rem 1rem',
                        fontSize: '0.75rem',
                        border: '1px solid',
                        borderColor: selectedSize === size ? '#fff' : '#222',
                        backgroundColor: selectedSize === size ? '#fff' : 'transparent',
                        color: selectedSize === size ? '#000' : '#fff',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        width: '45px',
                        textAlign: 'center'
                      }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div>
              <span style={{ fontSize: '0.7rem', color: '#666', letterSpacing: '0.15em', display: 'block', marginBottom: '0.5rem' }}>QUANTITY</span>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                border: '1px solid #222',
                padding: '4px'
              }}>
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  style={{ padding: '6px 12px', cursor: 'pointer', color: '#888' }}
                >
                  <Minus size={14} />
                </button>
                <span style={{ padding: '0 16px', fontSize: '0.9rem', width: '45px', textAlign: 'center' }}>{quantity}</span>
                <button 
                  onClick={() => setQuantity(q => q + 1)}
                  style={{ padding: '6px 12px', cursor: 'pointer', color: '#888' }}
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', gap: '1rem', borderTop: '1px solid #141414', paddingTop: '2rem' }}>
            <button 
              onClick={handleAddToCart}
              className="btn-primary"
              style={{ flex: 1, display: 'flex', gap: '0.5rem', alignItems: 'center', justifyContent: 'center' }}
            >
              <ShoppingBag size={18} /> {added ? "ADDED TO BAG" : "ADD TO BAG"}
            </button>

            <button 
              onClick={() => toggleWishlist(product.id)}
              style={{
                width: '56px',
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
              <Heart size={18} fill={isWishlisted ? '#fff' : 'none'} />
            </button>
          </div>

          {/* Fabric Specifications */}
          <div style={{ borderTop: '1px solid #141414', paddingTop: '1.5rem' }}>
            <h4 style={{ fontSize: '0.75rem', color: '#fff', letterSpacing: '0.15em', marginBottom: '0.75rem' }}>PRODUCT SPECIFICATIONS</h4>
            <ul style={{
              fontSize: '0.8rem',
              color: '#888',
              paddingLeft: '1.15rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.4rem',
              lineHeight: '1.6'
            }}>
              {product.specs && product.specs.map((spec, idx) => (
                <li key={idx}>{spec}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <section style={{ borderTop: '1px solid #141414', paddingTop: '4rem', marginBottom: '5rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(12, 1fr)',
          gap: '3rem'
        }} className="product-reviews-grid">
          
          {/* Left reviews display */}
          <div style={{ gridColumn: 'span 7' }} className="reviews-list-col">
            <h3 style={{ fontSize: '1rem', letterSpacing: '0.15em', marginBottom: '2rem' }}>
              CUSTOMER REVIEWS ({product.reviews.length})
            </h3>
            
            {product.reviews.length === 0 ? (
              <p style={{ color: '#666', fontSize: '0.85rem', fontStyle: 'italic' }}>
                No reviews yet. Be the first to purchase and review this high-performance garment.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {product.reviews.map((rev) => (
                  <div key={rev.id} style={{
                    borderBottom: '1px solid #111',
                    paddingBottom: '1.5rem'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <div>
                        <h5 style={{ fontSize: '0.8rem', letterSpacing: '0.05em', color: '#fff' }}>{rev.user}</h5>
                        <span style={{ fontSize: '0.65rem', color: '#525252' }}>{rev.date}</span>
                      </div>
                      <div style={{ display: 'flex', color: '#fff' }}>
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            size={10} 
                            fill={i < rev.rating ? '#fff' : 'none'} 
                            color={i < rev.rating ? '#fff' : '#444'} 
                          />
                        ))}
                      </div>
                    </div>
                    <p style={{ fontSize: '0.8rem', color: '#a3a3a3', lineHeight: '1.6' }}>
                      {rev.comment}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right submit review form */}
          <div style={{ gridColumn: 'span 5' }} className="reviews-form-col">
            <h3 style={{ fontSize: '1rem', letterSpacing: '0.15em', marginBottom: '2rem' }}>
              SUBMIT AN ATHLETIC RATING
            </h3>

            <form onSubmit={handleReviewSubmit} style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem',
              padding: '2rem',
              backgroundColor: '#050505',
              border: '1px solid #141414'
            }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.7rem', color: '#666', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>YOUR NAME</label>
                <input
                  type="text"
                  placeholder="e.g. Vikram Malhotra"
                  className="luxury-input"
                  value={reviewName}
                  onChange={(e) => setReviewName(e.target.value)}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.7rem', color: '#666', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>RATING</label>
                <select
                  value={reviewRating}
                  onChange={(e) => setReviewRating(Number(e.target.value))}
                  style={{
                    width: '100%',
                    padding: '0.85rem 1rem',
                    backgroundColor: '#080808',
                    border: '1px solid #262626',
                    color: '#fff',
                    outline: 'none',
                    fontSize: '0.85rem'
                  }}
                >
                  <option value="5">5 Stars (Exceptional fit & material)</option>
                  <option value="4">4 Stars (Great performance)</option>
                  <option value="3">3 Stars (Acceptable)</option>
                  <option value="2">2 Stars (Average)</option>
                  <option value="1">1 Star (Not recommended)</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.7rem', color: '#666', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>REVIEW COMMENT</label>
                <textarea
                  rows="4"
                  placeholder="Write your performance review..."
                  className="luxury-input"
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn-primary" style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                <Send size={14} /> SUBMIT RATING
              </button>

              {reviewSubmitted && (
                <p style={{ color: '#00ff66', fontSize: '0.75rem', textAlign: 'center', marginTop: '0.5rem' }}>
                  Thank you! Your feedback has been published in the database.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Recommended Products */}
      {recommendations.length > 0 && (
        <section style={{ borderTop: '1px solid #141414', paddingTop: '4rem' }}>
          <h3 style={{ fontSize: '1rem', letterSpacing: '0.15em', marginBottom: '2.5rem', textAlign: 'center' }}>
            YOU MAY ALSO REQUIRE
          </h3>
          <div className="luxury-grid-4">
            {recommendations.map(prod => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </section>
      )}

      <style>{`
        @media (max-width: 900px) {
          .product-detail-layout > div {
            grid-column: span 12 !important;
          }
          .product-detail-gallery {
            height: auto !important;
          }
          .product-detail-gallery > div:first-child {
            height: 400px !important;
          }
          .product-reviews-grid > div {
            grid-column: span 12 !important;
          }
        }
      `}</style>
    </div>
  );
}
