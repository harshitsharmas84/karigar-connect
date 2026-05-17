"use client";
import { useState, useMemo } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import KarigarCard from '../../components/KarigarCard/KarigarCard';
import { karigars } from '../../data/karigars';
import styles from './page.module.css';

const CATEGORIES = ['Carpentry', 'Laborer', 'Electrical', 'Plumbing'];

export default function FindKarigar() {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('recommended');

  const handleCategoryToggle = (category) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const filteredKarigars = useMemo(() => {
    return karigars
      .filter(k => {
        // Category filter
        if (selectedCategories.length > 0 && !selectedCategories.includes(k.category)) return false;
        
        // Verified filter
        if (verifiedOnly && !k.verified) return false;
        
        // Search filter (name or specialty or location)
        if (searchQuery) {
          const query = searchQuery.toLowerCase();
          return k.name.toLowerCase().includes(query) || 
                 k.specialty.toLowerCase().includes(query) || 
                 k.location.toLowerCase().includes(query);
        }
        
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'reviews') return b.reviews - a.reviews;
        return 0; // recommended (default order in data)
      });
  }, [selectedCategories, verifiedOnly, searchQuery, sortBy]);

  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.header}>
          <div className={styles.headerContainer}>
            <h1 className={styles.title}>Find a Karigar</h1>
            <p className={styles.subtitle}>Discover skilled karigars for your next project.</p>
          </div>
        </div>

        <div className={styles.content}>
          {/* Sidebar */}
          <aside className={styles.sidebar}>
            {/* Search */}
            <div className={styles.filterSection}>
              <div className={styles.locationInputWrapper}>
                <span className={`material-symbols-outlined ${styles.locationIcon}`}>search</span>
                <input 
                  type="text" 
                  placeholder="Search name, skill, location..." 
                  className={styles.locationInput}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className={styles.filterSection}>
              <h3 className={styles.filterTitle}>Category</h3>
              <div className={styles.checkboxList}>
                {CATEGORIES.map(category => (
                  <label key={category} className={styles.checkboxLabel}>
                    <input 
                      type="checkbox" 
                      className={styles.checkboxInput}
                      checked={selectedCategories.includes(category)}
                      onChange={() => handleCategoryToggle(category)}
                    />
                    {category}
                  </label>
                ))}
              </div>
            </div>

            {/* Verified Filter */}
            <div className={styles.filterSection} style={{ borderBottom: 'none' }}>
              <label className={styles.checkboxLabel} style={{ fontWeight: '600', color: 'var(--color-on-surface)' }}>
                <input 
                  type="checkbox" 
                  className={styles.checkboxInput}
                  checked={verifiedOnly}
                  onChange={() => setVerifiedOnly(!verifiedOnly)}
                />
                <span className="material-symbols-outlined" style={{ color: 'var(--color-secondary)', fontSize: '20px' }}>verified</span>
                Verified Karigars Only
              </label>
            </div>
          </aside>

          {/* Results Area */}
          <div className={styles.resultsArea}>
            <div className={styles.resultsHeader}>
              <div className={styles.resultsCount}>
                Showing <strong>{filteredKarigars.length}</strong> karigars
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: 'var(--fs-body-md)', color: 'var(--color-on-surface-variant)' }}>Sort by:</span>
                <select 
                  className={styles.sortSelect}
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="recommended">Recommended</option>
                  <option value="rating">Highest Rating</option>
                  <option value="reviews">Most Reviews</option>
                </select>
              </div>
            </div>

            {filteredKarigars.length > 0 ? (
              <div className={styles.grid}>
                {filteredKarigars.map(karigar => (
                  <KarigarCard key={karigar.id} karigar={karigar} />
                ))}
              </div>
            ) : (
              <div className={styles.emptyState}>
                <div className={`material-symbols-outlined ${styles.emptyStateIcon}`}>search_off</div>
                <h3 className="headline-md" style={{ marginBottom: '0.5rem' }}>No karigars found</h3>
                <p className="body-md">Try adjusting your filters or searching for something else.</p>
                <button 
                  onClick={() => {
                    setSelectedCategories([]);
                    setVerifiedOnly(false);
                    setSearchQuery('');
                  }}
                  style={{
                    marginTop: '1.5rem',
                    padding: '8px 16px',
                    backgroundColor: 'var(--color-surface-container-high)',
                    borderRadius: 'var(--radius-md)',
                    color: 'var(--color-on-surface)',
                    fontWeight: '600'
                  }}
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
