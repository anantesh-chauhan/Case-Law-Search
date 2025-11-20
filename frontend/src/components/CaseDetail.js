import React from 'react';
import './CaseDetail.css';

const CaseDetail = ({ caseData, onClose, isLoading }) => {
  if (isLoading) {
    return (
      <div className="case-detail-overlay">
        <div className="case-detail-modal loading">
          <div className="loading-spinner">
            <i className="fas fa-spinner fa-spin"></i>
            <p>Loading case details...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="case-detail-overlay" onClick={onClose}>
      <div className="case-detail-modal" onClick={(e) => e.stopPropagation()}>
        <div className="case-detail-header">
          <div className="case-title-section">
            <h2 className="case-title">{caseData.caseName}</h2>
            <div className="case-meta">
              <span className="citation">{caseData.citation}</span>
              <span className="court">{caseData.court}</span>
              <span className="year">{caseData.year}</span>
            </div>
          </div>
          <button className="close-btn" onClick={onClose}>
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className="case-detail-content">
          <div className="case-info-grid">
            <div className="info-card">
              <h3><i className="fas fa-calendar"></i> Case Information</h3>
              <div className="info-item">
                <strong>Date:</strong> {new Date(caseData.date).toLocaleDateString('en-IN', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
              <div className="info-item">
                <strong>Category:</strong> <span className="category-tag">{caseData.category}</span>
              </div>
              <div className="info-item">
                <strong>Importance:</strong> 
                <span className={`importance-badge ${caseData.importance.toLowerCase()}`}>
                  {caseData.importance}
                </span>
              </div>
              <div className="info-item">
                <strong>Status:</strong> <span className="status-final">{caseData.status}</span>
              </div>
            </div>

            <div className="info-card">
              <h3><i className="fas fa-gavel"></i> Bench</h3>
              <ul className="judges-list">
                {caseData.judges.map((judge, index) => (
                  <li key={index} className="judge-name">{judge}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="case-section">
            <h3><i className="fas fa-tags"></i> Keywords</h3>
            <div className="keywords-container">
              {caseData.keywords.map((keyword, index) => (
                <span key={index} className="keyword-chip">{keyword}</span>
              ))}
            </div>
          </div>

          <div className="case-section">
            <h3><i className="fas fa-file-text"></i> Summary</h3>
            <p className="summary-text">{caseData.summary}</p>
          </div>

          <div className="case-section">
            <h3><i className="fas fa-clipboard-list"></i> Facts of the Case</h3>
            <p className="facts-text">{caseData.facts}</p>
          </div>

          <div className="case-section">
            <h3><i className="fas fa-question-circle"></i> Legal Issues</h3>
            <ul className="issues-list">
              {caseData.legalIssues.map((issue, index) => (
                <li key={index} className="issue-item">{issue}</li>
              ))}
            </ul>
          </div>

          <div className="case-section">
            <h3><i className="fas fa-balance-scale"></i> Judgment</h3>
            <p className="judgment-text">{caseData.judgment}</p>
          </div>

          <div className="case-section">
            <h3><i className="fas fa-lightbulb"></i> Ratio Decidendi</h3>
            <p className="ratio-text">{caseData.ratio}</p>
          </div>

          <div className="case-section">
            <h3><i className="fas fa-book"></i> Legal Principles</h3>
            <ul className="principles-list">
              {caseData.legalPrinciples.map((principle, index) => (
                <li key={index} className="principle-item">{principle}</li>
              ))}
            </ul>
          </div>

          <div className="references-grid">
            <div className="reference-card">
              <h3><i className="fas fa-link"></i> Precedents Cited</h3>
              <ul className="precedents-list">
                {caseData.precedents.map((precedent, index) => (
                  <li key={index} className="precedent-item">{precedent}</li>
                ))}
              </ul>
            </div>

            <div className="reference-card">
              <h3><i className="fas fa-quote-right"></i> Cited In</h3>
              <ul className="cited-list">
                {caseData.citedIn.map((citation, index) => (
                  <li key={index} className="citation-item">{citation}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="case-section">
            <h3><i className="fas fa-section"></i> Sections/Articles</h3>
            <div className="sections-container">
              {caseData.sections.map((section, index) => (
                <span key={index} className="section-tag">{section}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="case-detail-footer">
          <div className="footer-actions">
            <button className="action-btn secondary">
              <i className="fas fa-download"></i>
              Download PDF
            </button>
            <button className="action-btn secondary">
              <i className="fas fa-bookmark"></i>
              Save Case
            </button>
            <button className="action-btn secondary">
              <i className="fas fa-share"></i>
              Share
            </button>
            <button className="action-btn primary" onClick={onClose}>
              <i className="fas fa-times"></i>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseDetail;