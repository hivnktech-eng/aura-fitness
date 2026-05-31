import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import { SlidersHorizontal, Grid3X3, Grid2X2, Search } from 'lucide-react';

export default function Catalog() {
  const { products } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [genderFilter, setGenderFilter] = useState('all');
  const [sortBy, setSortBy] = useState('default');

  // Read URL query params on mount/change
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) {
      setCategoryFilter(cat);
    } else {
      setCategoryFilter('all');
    }
  }, [searchParams]);

  // Filter & Sort Logic
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = categoryFilter === 'all' || product.category.toLowerCase() === categoryFilter.toLowerCase();
    const matchesGender = genderFilter === 'all' || product.gender.toLowerCase() === genderFilter.toLowerCase();

    return matchesSearch && matchesCategory && matchesGender;
  });

  // Sorting
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // Default sorting
  });

  const clearFilters = () => {
    setSearchQuery('');
    setCategoryFilter('all');
    setGenderFilter('all');
    setSortBy('default');
    setSearchParams({});
  };

  return (
    <div className="luxury-container fade-in" style={{ padding: '4rem 0', fontFamily: 'var(--font-primary)' }}>
      {/* Page Header */}
      <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
        <span style={{ fontSize: '0.7rem', color: '#666', letterSpacing: '0.25em', textTransform: 'uppercase' }}>
          SHOP ALL
        </span>
        <h1 style={{ fontSize: '2rem', letterSpacing: '0.15em', marginTop: '0.5rem', fontWeight: 300 }}>
          THE AURA CATALOG
        </h1>
        <p style={{ fontSize: '0.8rem', color: '#888', maxWidth: '500px', margin: '0.75rem auto 0 auto', fontWeight: 300 }}>
          Browse our high-performance line of corporate and elite sports gear. Use filters to narrow down your requirements.
        </p>
      </div>

      {/* Control Panel: Search & Filters */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '1.5rem',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '1.5rem',
        backgroundColor: '#050505',
        border: '1px solid #141414',
        marginBottom: '2.5rem'
      }}>
        {/* Search */}
        <div style={{
          position: 'relative',
          flex: '1 1 300px'
        }}>
          <input
            type="text"
            placeholder="Search catalog..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '0.65rem 1rem 0.65rem 2.5rem',
              backgroundColor: '#0a0a0a',
              border: '1px solid #222',
              fontSize: '0.85rem',
              color: '#fff',
              outline: 'none'
            }}
          />
          <Search size={16} style={{
            position: 'absolute',
            left: '0.85rem',
            top: '50%',
            transform: 'translateY(-50%)',
            color: '#666'
          }} />
        </div>

        {/* Filters Group */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1rem',
          alignItems: 'center'
        }}>
          {/* Category */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.7rem', color: '#666', letterSpacing: '0.05em' }}>CATEGORY</span>
            <select
              value={categoryFilter}
              onChange={(e) => {
                setCategoryFilter(e.target.value);
                if (e.target.value === 'all') {
                  searchParams.delete('category');
                  setSearchParams(searchParams);
                } else {
                  setSearchParams({ category: e.target.value });
                }
              }}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#0a0a0a',
                border: '1px solid #222',
                color: '#fff',
                fontSize: '0.75rem',
                cursor: 'pointer',
                outline: 'none'
              }}
            >
              <option value="all">ALL CATEGORIES</option>
              <option value="apparel">APPAREL</option>
              <option value="gear">GEAR</option>
              <option value="accessories">ACCESSORIES</option>
            </select>
          </div>

          {/* Gender */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.7rem', color: '#666', letterSpacing: '0.05em' }}>GENDER</span>
            <select
              value={genderFilter}
              onChange={(e) => setGenderFilter(e.target.value)}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#0a0a0a',
                border: '1px solid #222',
                color: '#fff',
                fontSize: '0.75rem',
                cursor: 'pointer',
                outline: 'none'
              }}
            >
              <option value="all">ALL GENDERS</option>
              <option value="men">MEN</option>
              <option value="women">WOMEN</option>
              <option value="unisex">UNISEX</option>
            </select>
          </div>

          {/* Sort By */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.7rem', color: '#666', letterSpacing: '0.05em' }}>SORT</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#0a0a0a',
                border: '1px solid #222',
                color: '#fff',
                fontSize: '0.75rem',
                cursor: 'pointer',
                outline: 'none'
              }}
            >
              <option value="default">DEFAULT</option>
              <option value="price-low">PRICE: LOW TO HIGH</option>
              <option value="price-high">PRICE: HIGH TO LOW</option>
              <option value="rating">HIGHEST RATING</option>
            </select>
          </div>

          {/* Reset button */}
          {(categoryFilter !== 'all' || genderFilter !== 'all' || sortBy !== 'default' || searchQuery) && (
            <button 
              onClick={clearFilters}
              style={{
                fontSize: '0.7rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#fff',
                cursor: 'pointer',
                borderBottom: '1px solid #fff',
                paddingBottom: '2px'
              }}
            >
              CLEAR ALL
            </button>
          )}
        </div>
      </div>

      {/* Grid listing */}
      {sortedProducts.length === 0 ? (
        <div style={{
          padding: '6rem 0',
          textAlign: 'center',
          color: '#666',
          border: '1px dashed #222'
        }}>
          <p style={{ fontSize: '0.9rem', letterSpacing: '0.1em', marginBottom: '1rem' }}>NO PRODUCTS FOUND MATCHING THE CRITERIA</p>
          <button onClick={clearFilters} className="btn-secondary" style={{ fontSize: '0.75rem' }}>RESET SEARCH FILTER</button>
        </div>
      ) : (
        <div className="luxury-grid-4">
          {sortedProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
