import React, { useState } from 'react';
import axios from 'axios';
import SearchBar from './components/SearchBar';
import SearchResults from './components/SearchResults';
import ErrorMessage from './components/ErrorMessage';
import LoadingSpinner from './components/LoadingSpinner';
import Header from './components/Header';
import CaseDetail from './components/CaseDetail';
import './App.css';

function App() {
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchPerformed, setSearchPerformed] = useState(false);
  const [lastSearchKeyword, setLastSearchKeyword] = useState('');
  const [selectedCase, setSelectedCase] = useState(null);
  const [showCaseDetail, setShowCaseDetail] = useState(false);
  const [caseDetailLoading, setCaseDetailLoading] = useState(false);

  const handleSearch = async (keyword) => {
    if (!keyword.trim()) {
      setError('Please enter a search keyword');
      return;
    }

    setIsLoading(true);
    setError(null);
    setSearchPerformed(false);
    setLastSearchKeyword(keyword);

    try {
      const response = await axios.get(`http://localhost:5001/api/search?keyword=${encodeURIComponent(keyword)}`);
      
      if (response.data.success) {
        setSearchResults(response.data.results);
        setSearchPerformed(true);
      } else {
        throw new Error(response.data.error || 'Search failed');
      }
    } catch (err) {
      console.error('Search error:', err);
      if (err.code === 'ECONNABORTED' || err.message.includes('timeout')) {
        setError('Request timeout. Please check if the backend server is running.');
      } else if (err.response) {
        setError(err.response.data?.error || `Server error: ${err.response.status}`);
      } else if (err.request) {
        setError('Unable to connect to the server. Please ensure the backend is running on port 5001.');
      } else {
        setError(err.message || 'An unexpected error occurred');
      }
      setSearchResults([]);
      setSearchPerformed(true);
    } finally {
      setIsLoading(false);
    }
  };

  const clearError = () => {
    setError(null);
  };

  const handleViewCase = async (caseId) => {
    setCaseDetailLoading(true);
    setError(null);
    
    try {
      const response = await axios.get(`http://localhost:5001/api/case/${caseId}`);
      
      if (response.data.success) {
        setSelectedCase(response.data.case);
        setShowCaseDetail(true);
      } else {
        throw new Error(response.data.error || 'Failed to fetch case details');
      }
    } catch (err) {
      console.error('Case detail error:', err);
      if (err.response) {
        setError(err.response.data?.error || `Server error: ${err.response.status}`);
      } else if (err.request) {
        setError('Unable to connect to the server. Please ensure the backend is running.');
      } else {
        setError(err.message || 'An unexpected error occurred while fetching case details');
      }
    } finally {
      setCaseDetailLoading(false);
    }
  };

  const closeCaseDetail = () => {
    setShowCaseDetail(false);
    setSelectedCase(null);
  };

  return (
    <div className="App">
      <Header />
      
      <main className="main-content">
        <div className="search-container">
          <div className="search-intro">
            <h1>Case Law Search</h1>
            <p>Find relevant legal precedents and case law decisions</p>
          </div>
          
          <SearchBar 
            onSearch={handleSearch} 
            isLoading={isLoading}
          />
          
          {error && (
            <ErrorMessage 
              message={error} 
              onClose={clearError}
            />
          )}
          
          {isLoading && <LoadingSpinner />}
          
          {searchPerformed && !isLoading && !error && (
            <SearchResults 
              results={searchResults} 
              keyword={lastSearchKeyword}
              onViewCase={handleViewCase}
              isViewingCase={caseDetailLoading}
            />
          )}
        </div>
      </main>
      
      {showCaseDetail && selectedCase && (
        <CaseDetail 
          caseData={selectedCase}
          onClose={closeCaseDetail}
          isLoading={caseDetailLoading}
        />
      )}
      
      <footer className="footer">
        <p>&copy; 2025 Case Law Search Platform. Built for legal research.</p>
      </footer>
    </div>
  );
}

export default App;