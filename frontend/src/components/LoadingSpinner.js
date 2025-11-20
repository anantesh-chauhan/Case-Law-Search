import React from 'react';
import './LoadingSpinner.css';

const LoadingSpinner = () => {
  return (
    <div className="loading-container">
      <div className="loading-spinner">
        <div className="spinner"></div>
        <div className="loading-text">
          <h3>Searching case law...</h3>
          <p>Finding relevant legal precedents</p>
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner;