import React, { useState, useRef, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';

const SUGGESTIONS = [
  'Nature photography',
  'Urban architecture',
  'Portrait shots',
  'Street style',
  'Food photography',
  'Travel destinations',
  'Minimalist design',
  'Vintage aesthetic',
  'Golden hour',
  'Black and white',
];

export default function SearchBar() {
  const { searchQuery, setSearchQuery } = useAppContext();
  const inputRef = useRef(null);
  const wrapperRef = useRef(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [filteredSuggestions, setFilteredSuggestions] = useState([]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsExpanded(true);
        setTimeout(() => inputRef.current?.focus(), 100);
      }
      if (e.key === 'Escape') {
        setIsExpanded(false);
        inputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsExpanded(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (searchQuery.trim()) {
      const matches = SUGGESTIONS.filter((s) =>
        s.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredSuggestions(matches);
    } else {
      setFilteredSuggestions(SUGGESTIONS.slice(0, 5));
    }
  }, [searchQuery]);

  const handleSuggestionClick = (suggestion) => {
    setSearchQuery(suggestion);
    setIsExpanded(false);
    inputRef.current?.blur();
  };

  return (
    <div
      ref={wrapperRef}
      className={`searchbar ${isExpanded ? 'searchbar--expanded' : ''}`}
      id="searchbar"
    >
      <div className="searchbar-input-row">
        <span className="searchbar-icon">🔍</span>
        <input
          ref={inputRef}
          id="searchbar-input"
          className="searchbar-input"
          type="text"
          placeholder="cari fotonya yubi"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onFocus={() => setIsExpanded(true)}
          aria-label="Search"
          autoComplete="off"
        />
        <kbd className="searchbar-shortcut">anjay</kbd>
      </div>

      {isExpanded && (
        <ul className="searchbar-suggestions" id="searchbar-suggestions" role="listbox">
          {filteredSuggestions.length > 0 ? (
            filteredSuggestions.map((suggestion, index) => (
              <li
                key={suggestion}
                id={`searchbar-suggestion-${index}`}
                className="searchbar-suggestion-item"
                role="option"
                onClick={() => handleSuggestionClick(suggestion)}
              >
                <span className="searchbar-suggestion-icon">🔍</span>
                <span>{suggestion}</span>
              </li>
            ))
          ) : (
            <li className="searchbar-no-results">No results found</li>
          )}
        </ul>
      )}
    </div>
  );
}
