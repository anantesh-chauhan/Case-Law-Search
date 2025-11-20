import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <i className="fas fa-balance-scale"></i>
          <span className="logo-text">LegalSearch</span>
        </div>
        <nav className="nav">
          <a href="#home" className="nav-link active">Search</a>
          <a href="#about" className="nav-link">About</a>
          <a href="#help" className="nav-link">Help</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;