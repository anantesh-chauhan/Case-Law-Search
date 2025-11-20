import React, { useState } from 'react';
import './SearchBar.css';

const SearchBar = ({ onSearch, isLoading }) => {
  const [keyword, setKeyword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(keyword);
  };

  const handleKeywordChange = (e) => {
    setKeyword(e.target.value);
  };

  const suggestedKeywords = ['bail', 'FIR', 'custody', 'investigation', 'detention'];

  const handleSuggestionClick = (suggestion) => {
    setKeyword(suggestion);
    onSearch(suggestion);
  };

  return (
    <div className="search-bar-container">
      <form onSubmit={handleSubmit} className="search-form">
        <div className="search-input-group">
          <div className="search-input-container">
            <i className="fas fa-search search-icon"></i>
            <input
              type="text"
              value={keyword}
              onChange={handleKeywordChange}
              placeholder="Enter legal keyword (e.g., bail, FIR, custody)..."
              className="search-input"
              disabled={isLoading}
              autoFocus
            />
            {keyword && (
              <button
                type="button"
                onClick={() => setKeyword('')}
                className="clear-button"
                disabled={isLoading}
              >
                <i className="fas fa-times"></i>
              </button>
            )}
          </div>
          <button
            type="submit"
            disabled={!keyword.trim() || isLoading}
            className="search-button"
          >
            {isLoading ? (
              <>
                <i className="fas fa-spinner fa-spin"></i>
                Searching...
              </>
            ) : (
              <>
                <i className="fas fa-search"></i>
                Search
              </>
            )}
          </button>
        </div>
      </form>

      <div className="search-suggestions">
        <span className="suggestions-label">Popular searches:</span>
        {suggestedKeywords.map((suggestion, index) => (
          <button
            key={index}
            onClick={() => handleSuggestionClick(suggestion)}
            className="suggestion-chip"
            disabled={isLoading}
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchBar;