import React from 'react';
import './SearchResults.css';

const SearchResults = ({ results, keyword, onViewCase, isViewingCase }) => {
  if (!results || results.length === 0) {
    return (
      <div className="search-results">
        <div className="no-results">
          <i className="fas fa-search"></i>
          <h3>No results found</h3>
          <p>No case law found for "{keyword}". Try different keywords or check spelling.</p>
          <div className="search-tips">
            <h4>Search Tips:</h4>
            <ul>
              <li>Try broader terms like "bail" instead of specific case names</li>
              <li>Use legal terminology and keywords</li>
              <li>Check for spelling errors</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="search-results">
      <div className="results-header">
        <h2>Search Results</h2>
        <p className="results-count">
          Found <strong>{results.length}</strong> case{results.length !== 1 ? 's' : ''} for "{keyword}"
        </p>
      </div>

      <div className="results-grid">
        {results.map((caseItem) => (
          <div key={caseItem.id} className="case-card">
            <div className="case-header">
              <h3 className="case-name">{caseItem.caseName}</h3>
              <span className="case-year">{caseItem.year}</span>
            </div>
            
            <div className="case-details">
              <div className="citation-row">
                <i className="fas fa-bookmark"></i>
                <span className="citation">{caseItem.citation}</span>
              </div>
              
              <div className="court-row">
                <i className="fas fa-gavel"></i>
                <span className="court">{caseItem.court}</span>
              </div>
            </div>
            
            <div className="case-summary">
              <p>{caseItem.summary}</p>
            </div>
            
            <div className="case-keywords">
              {caseItem.keywords.map((keyword, index) => (
                <span key={index} className="keyword-tag">
                  {keyword}
                </span>
              ))}
            </div>
            
            <div className="case-actions">
              <button 
                className="action-btn primary"
                onClick={() => onViewCase(caseItem.id)}
                disabled={isViewingCase}
              >
                {isViewingCase ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    Loading...
                  </>
                ) : (
                  <>
                    <i className="fas fa-eye"></i>
                    View Details
                  </>
                )}
              </button>
              <button className="action-btn secondary">
                <i className="fas fa-bookmark"></i>
                Save
              </button>
              <button className="action-btn secondary">
                <i className="fas fa-share"></i>
                Share
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchResults;