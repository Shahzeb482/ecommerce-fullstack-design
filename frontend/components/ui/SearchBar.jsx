'use client';

import { useState, useEffect, useRef } from 'react';
import styles from './SearchBar.module.css';

export default function SearchBar({ onSearch, initialValue = '', placeholder = 'Search...' }) {
  const [query, setQuery] = useState(initialValue);
  const isFirstRender = useRef(true);

  // Sync with URL param changes
  useEffect(() => {
    setQuery(initialValue);
  }, [initialValue]);

  // Debounced search — 300ms
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const timer = setTimeout(() => {
      onSearch(query);
    }, 300);

    return () => clearTimeout(timer);
  }, [query, onSearch]);

  return (
    <div className={styles.wrapper}>
      <svg
        viewBox="0 0 24 24"
        className={styles.icon}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-3-3" />
      </svg>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        className={styles.input}
      />

      {query && (
        <button
          type="button"
          className={styles.clearBtn}
          onClick={() => {
            setQuery('');
            onSearch('');
          }}
          aria-label="Clear search"
        >
          ×
        </button>
      )}
    </div>
  );
}
