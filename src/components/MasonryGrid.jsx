import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useAppContext } from '../context/AppContext';
import PhotoCard from './PhotoCard';

const CATEGORIES = ['Semua', 'portrait', 'street', 'art', 'food', 'travel'];

export default function MasonryGrid({ onOpenModal }) {
  const { filteredPosts, isLoading } = useAppContext();
  const gridRef = useRef(null);
  const [columnCount, setColumnCount] = useState(4);
  const [activeCategory, setActiveCategory] = useState('Semua');

  const updateColumns = useCallback(() => {
    const width = window.innerWidth;
    if (width < 600) setColumnCount(2);
    else if (width < 900) setColumnCount(3);
    else if (width < 1200) setColumnCount(4);
    else setColumnCount(5);
  }, []);

  useEffect(() => {
    updateColumns();
    window.addEventListener('resize', updateColumns);
    return () => window.removeEventListener('resize', updateColumns);
  }, [updateColumns]);

  const displayPosts = activeCategory === 'Semua'
    ? filteredPosts
    : filteredPosts.filter(p => p.category === activeCategory);

  if (isLoading) {
    return (
      <div className="masonry-container">
        <div className="masonry-grid" style={{ columnCount }}>
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="skeleton skeleton-card"
              style={{ height: `${280 + Math.random() * 200}px` }}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <section className="masonry-container" id="masonry-container">
      {/* Category Tabs */}
      <div className="category-tabs" id="category-tabs">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`category-tab ${activeCategory === cat ? 'active' : ''}`}
            id={`category-tab-${cat}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat === 'Semua' ? '✨ Semua' : cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {/* Header */}
      <div className="masonry-header">
        <h1 className="masonry-title">
          {activeCategory === 'Semua' ? 'Explore' : activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)}
        </h1>
        <span className="masonry-count">{displayPosts.length} pins</span>
      </div>

      {/* Grid */}
      <div
        ref={gridRef}
        className="masonry-grid"
        id="masonry-grid"
        style={{ columnCount }}
      >
        {displayPosts.map((post, index) => (
          <div
            key={post.id}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <PhotoCard post={post} onOpenModal={onOpenModal} />
          </div>
        ))}
      </div>

      {/* Empty State */}
      {displayPosts.length === 0 && (
        <div className="masonry-empty" id="masonry-empty">
          <div className="masonry-empty-icon">🔍</div>
          <p className="masonry-empty-text">Gak nemu apa-apa nih...</p>
          <p className="masonry-empty-sub">Coba kata kunci lain atau explore kategori baru!</p>
        </div>
      )}
    </section>
  );
}
