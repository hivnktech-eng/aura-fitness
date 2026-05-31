import React from 'react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Activity, Award } from 'lucide-react';

export default function Home() {
  const { products } = useStore();
  const navigate = useNavigate();

  // Get featured products
  const featuredProducts = products.filter(p => p.featured).slice(0, 4);

  return (
    <div className="fade-in" style={{ fontFamily: 'var(--font-primary)' }}>
      {/* Hero Section */}
      <section style={{
        position: 'relative',
        height: '85vh',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.8)), url("https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1600&auto=format&fit=crop")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        textAlign: 'center',
        padding: '0 1rem'
      }}>
        <div style={{ maxWidth: '800px', zIndex: 2 }}>
          <span style={{
            fontSize: '0.75rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: '#a3a3a3',
            display: 'block',
            marginBottom: '1rem'
          }}>
            PRECISION ENGINEERED ATHLETICS
          </span>
          <h1 style={{
            fontSize: 'calc(1.8rem + 2.5vw)',
            lineHeight: 1.1,
            letterSpacing: '0.15em',
            marginBottom: '1.5rem',
            color: '#fff',
            fontWeight: 200
          }}>
            RAW STRENGTH.<br />ELITE DESIGN.
          </h1>
          <p style={{
            fontSize: '0.9rem',
            color: '#a3a3a3',
            marginBottom: '2.5rem',
            letterSpacing: '0.05em',
            fontWeight: 300,
            maxWidth: '600px',
            margin: '0 auto 2.5rem auto'
          }}>
            Minimalist high-performance gear designed for executives, runners, and premium athletes. Zero distractions, maximum speed.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => navigate('/catalog')} className="btn-primary">
              EXPLORE GEAR
            </button>
            <button onClick={() => navigate('/catalog?category=apparel')} className="btn-secondary">
              VIEW APPAREL
            </button>
          </div>
        </div>
      </section>

      {/* Brand Values / Trust Bar */}
      <section style={{
        backgroundColor: '#050505',
        borderBottom: '1px solid #141414',
        padding: '3rem 0'
      }}>
        <div className="luxury-container">
          <div style={{
            display: 'flex',
            justifyContent: 'space-around',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '2rem',
            textAlign: 'center'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <ShieldCheck size={20} style={{ color: '#fff' }} />
              <span style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 300 }}>Premium Luxury Materials</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Activity size={20} style={{ color: '#fff' }} />
              <span style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 300 }}>High-Performance Weave</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Award size={20} style={{ color: '#fff' }} />
              <span style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 300 }}>Lifetime Durability Guarantee</span>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Collections Grid */}
      <section style={{ padding: '6rem 0' }}>
        <div className="luxury-container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span style={{ fontSize: '0.7rem', color: '#666', letterSpacing: '0.2em' }}>THE AURA LINE</span>
            <h2 style={{ fontSize: '1.75rem', letterSpacing: '0.15em', marginTop: '0.5rem', fontWeight: 300 }}>CURATED CATEGORIES</h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '1.5rem',
          }} className="collections-grid">
            {/* Gym Apparel */}
            <div 
              onClick={() => navigate('/catalog?category=apparel')}
              style={{
                gridColumn: 'span 7',
                height: '450px',
                backgroundImage: 'linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.75)), url("https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                display: 'flex',
                alignItems: 'flex-end',
                padding: '2rem',
                cursor: 'pointer',
                transition: 'all 0.5s ease',
              }}
              className="collection-card"
            >
              <div>
                <h3 style={{ fontSize: '1.15rem', color: '#fff', letterSpacing: '0.1em', fontWeight: 300 }}>HIGH-PERFORMANCE APPAREL</h3>
                <span className="btn-text" style={{ color: '#fff', borderBottomColor: '#fff', marginTop: '0.5rem', fontSize: '0.7rem' }}>DISCOVER APPAREL</span>
              </div>
            </div>

            {/* Accessories */}
            <div 
              onClick={() => navigate('/catalog?category=accessories')}
              style={{
                gridColumn: 'span 5',
                height: '450px',
                backgroundImage: 'linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.75)), url("https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=800&auto=format&fit=crop")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                display: 'flex',
                alignItems: 'flex-end',
                padding: '2rem',
                cursor: 'pointer',
                transition: 'all 0.5s ease'
              }}
              className="collection-card"
            >
              <div>
                <h3 style={{ fontSize: '1.15rem', color: '#fff', letterSpacing: '0.1em', fontWeight: 300 }}>ELITE ACCESSORIES</h3>
                <span className="btn-text" style={{ color: '#fff', borderBottomColor: '#fff', marginTop: '0.5rem', fontSize: '0.7rem' }}>DISCOVER ACCESSORIES</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section style={{ padding: '6rem 0', backgroundColor: '#050505', borderTop: '1px solid #141414', borderBottom: '1px solid #141414' }}>
        <div className="luxury-container">
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: '3rem'
          }}>
            <div>
              <span style={{ fontSize: '0.7rem', color: '#666', letterSpacing: '0.2em' }}>BESTSELLERS</span>
              <h2 style={{ fontSize: '1.75rem', letterSpacing: '0.15em', marginTop: '0.5rem', fontWeight: 300 }}>FEATURED GEAR</h2>
            </div>
            <button onClick={() => navigate('/catalog')} className="btn-text" style={{ fontSize: '0.75rem' }}>
              VIEW ALL PRODUCTS <ArrowRight size={14} style={{ marginLeft: '4px' }} />
            </button>
          </div>

          <div className="luxury-grid-4">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Brand Statement / Philosophy */}
      <section style={{ padding: '8rem 0', textAlign: 'center' }}>
        <div className="luxury-container" style={{ maxWidth: '900px' }}>
          <span style={{ fontSize: '0.7rem', color: '#666', letterSpacing: '0.3em', display: 'block', marginBottom: '1.5rem' }}>PHILOSOPHY</span>
          <p style={{
            fontFamily: 'var(--font-secondary)',
            fontSize: 'calc(1.1rem + 0.5vw)',
            fontWeight: 200,
            lineHeight: '1.8',
            letterSpacing: '0.05em',
            color: '#fff',
            marginBottom: '2rem'
          }}>
            "WE REJECT DECORATION IN FAVOR OF FUNCTION. EVERY STITCH IN AN AURA GARMENT SERVES A PHYSIOLOGICAL PURPOSE, STRENGTHENING COGNITIVE PERFORMANCE AND PHYSICAL VELOCITY."
          </p>
          <span style={{ fontSize: '0.75rem', letterSpacing: '0.2em', color: '#888', textTransform: 'uppercase' }}>
            — AURA RESEARCH LAB
          </span>
        </div>
      </section>

      {/* Testimonials Slider */}
      <section style={{
        padding: '6rem 0',
        backgroundColor: '#050505',
        borderTop: '1px solid #141414'
      }}>
        <div className="luxury-container" style={{ maxWidth: '1000px' }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <span style={{ fontSize: '0.7rem', color: '#666', letterSpacing: '0.2em' }}>TESTIMONIALS</span>
            <h2 style={{ fontSize: '1.75rem', letterSpacing: '0.15em', marginTop: '0.5rem', fontWeight: 300 }}>ATHLETE FEEDBACK</h2>
          </div>

          <div style={{
            display: 'flex',
            gap: '2rem',
            overflowX: 'auto',
            paddingBottom: '2rem'
          }} className="testimonials-slider">
            <div className="testimonial-card">
              <p style={{ fontStyle: 'italic', fontSize: '0.9rem', color: '#ccc', marginBottom: '1.5rem' }}>
                "The seamless Tee is unlike anything else. It holds shape, handles excessive sweating during 15k runs, and looks sharp enough to grab coffee with investors immediately after."
              </p>
              <h5 style={{ fontSize: '0.75rem', letterSpacing: '0.1em', color: '#fff' }}>ARJUN DIWAN</h5>
              <span style={{ fontSize: '0.65rem', color: '#666' }}>Marathon Runner & Tech VP</span>
            </div>

            <div className="testimonial-card">
              <p style={{ fontStyle: 'italic', fontSize: '0.9rem', color: '#ccc', marginBottom: '1.5rem' }}>
                "I bought the TPU duffle bag for gym gear and laptop storage. The design fits perfectly inside executive offices. Exceptional weather resistance and premium zippers."
              </p>
              <h5 style={{ fontSize: '0.75rem', letterSpacing: '0.1em', color: '#fff' }}>SARAH DSOUZA</h5>
              <span style={{ fontSize: '0.65rem', color: '#666' }}>CrossFit Athlete & Corporate Director</span>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .collection-card {
          position: relative;
          background-repeat: no-repeat;
          filter: grayscale(100%);
        }
        .collection-card:hover {
          filter: grayscale(0%);
          transform: translateY(-5px);
        }
        .testimonial-card {
          flex: 1 0 350px;
          background-color: #0c0c0c;
          border: 1px solid #141414;
          padding: 2.5rem;
          min-width: 320px;
        }
        @media (max-width: 768px) {
          .collections-grid > div {
            grid-column: span 12 !important;
            height: 300px !important;
          }
          .testimonials-slider {
            flex-direction: column;
          }
          .testimonial-card {
            flex: 1 1 auto;
          }
        }
      `}</style>
    </div>
  );
}
