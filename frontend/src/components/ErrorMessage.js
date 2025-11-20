import React from 'react';
import './ErrorMessage.css';

const ErrorMessage = ({ message, onClose }) => {
  return (
    <div className="error-message">
      <div className="error-content">
        <i className="fas fa-exclamation-triangle"></i>
        <div className="error-text">
          <h4>Error</h4>
          <p>{message}</p>
        </div>
        <button onClick={onClose} className="error-close">
          <i className="fas fa-times"></i>
        </button>
      </div>
    </div>
  );
};

export default ErrorMessage;