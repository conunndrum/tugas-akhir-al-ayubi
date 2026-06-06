import React, { useRef, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';

export default function Navbar() {
  const { searchQuery, setSearchQuery, currentUser } = useAppContext();
  const searchInputRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <nav className="navbar" id="main-navbar">
      <a href="/" className="navbar-logo" id="navbar-logo">
      webofgigs
      </a>

      <div className="navbar-search" id="navbar-search-wrapper">
        <div className="navbar-search-wrapper">
          <span className="navbar-search-icon">🔍</span>
          <input
            ref={searchInputRef}
            id="navbar-search-input"
            className="navbar-search-input"
            type="text"
            placeholder="nyari poto yubi nih? "
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search"
          />
          {searchQuery ? (
            <button
              className="navbar-search-clear"
              id="navbar-search-clear"
              onClick={() => {
                setSearchQuery('');
                searchInputRef.current?.focus();
              }}
              aria-label="Clear search"
              style={{
                cursor: 'pointer',
                fontSize: '0.85rem',
                color: 'var(--text-tertiary)',
                padding: '4px',
              }}
            >
              ✕
            </button>
          ) : (
            <span className="navbar-search-shortcut">Ctrl+K</span>
          )}
        </div>
      </div>

      <div className="navbar-actions">
        <button className="navbar-btn" id="navbar-notif-btn" aria-label="Notifications">
          🔔
          <span className="notif-badge"></span>
        </button>

        <div className="navbar-avatar" id="navbar-avatar-btn">
          <img
            src={currentUser?.avatar}
            alt={currentUser?.name || 'User'}
          />
        </div>
      </div>
    </nav>
  );
}
