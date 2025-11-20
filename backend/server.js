const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Load case data from JSON file
let caseLawDatabase = [];
try {
  const dataPath = path.join(__dirname, 'caseData.json');
  const rawData = fs.readFileSync(dataPath, 'utf8');
  const jsonData = JSON.parse(rawData);
  caseLawDatabase = jsonData.cases;
  console.log(`📚 Loaded ${caseLawDatabase.length} cases from database`);
} catch (error) {
  console.error('Error loading case data:', error.message);
  caseLawDatabase = []; // Fallback to empty array
}

// Search endpoint
app.get('/api/search', (req, res) => {
  try {
    const { keyword } = req.query;
    
    if (!keyword) {
      return res.status(400).json({
        error: 'Keyword parameter is required',
        success: false
      });
    }

    // Simulate API delay for loading state demonstration
    setTimeout(() => {
      const searchTerm = keyword.toLowerCase().trim();
      
      // Filter cases based on keyword matching in case name, keywords, or summary
      const results = caseLawDatabase.filter(caseItem => {
        const matchInName = caseItem.caseName.toLowerCase().includes(searchTerm);
        const matchInKeywords = caseItem.keywords.some(kw => 
          kw.toLowerCase().includes(searchTerm)
        );
        const matchInSummary = caseItem.summary.toLowerCase().includes(searchTerm);
        const matchInCitation = caseItem.citation.toLowerCase().includes(searchTerm);
        
        return matchInName || matchInKeywords || matchInSummary || matchInCitation;
      });

      res.json({
        success: true,
        keyword: keyword,
        count: results.length,
        results: results
      });
    }, 800); // 800ms delay to show loading state
    
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({
      error: 'Internal server error occurred while searching',
      success: false
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Case Law Search API is running',
    timestamp: new Date().toISOString()
  });
});

// Get detailed case information by ID
app.get('/api/case/:id', (req, res) => {
  try {
    const caseId = parseInt(req.params.id);
    
    if (isNaN(caseId)) {
      return res.status(400).json({
        error: 'Invalid case ID. Please provide a valid numeric ID.',
        success: false
      });
    }

    // Simulate API delay
    setTimeout(() => {
      const caseDetail = caseLawDatabase.find(caseItem => caseItem.id === caseId);
      
      if (!caseDetail) {
        return res.status(404).json({
          error: 'Case not found',
          success: false
        });
      }

      res.json({
        success: true,
        case: caseDetail
      });
    }, 500); // 500ms delay for realistic API feel
    
  } catch (error) {
    console.error('Case detail error:', error);
    res.status(500).json({
      error: 'Internal server error occurred while fetching case details',
      success: false
    });
  }
});

// Get all cases (for admin purposes or full listing)
app.get('/api/cases', (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    
    const paginatedCases = caseLawDatabase.slice(startIndex, endIndex);
    
    res.json({
      success: true,
      page: page,
      limit: limit,
      total: caseLawDatabase.length,
      totalPages: Math.ceil(caseLawDatabase.length / limit),
      cases: paginatedCases.map(caseItem => ({
        id: caseItem.id,
        caseName: caseItem.caseName,
        citation: caseItem.citation,
        court: caseItem.court,
        year: caseItem.year,
        keywords: caseItem.keywords,
        summary: caseItem.summary,
        category: caseItem.category,
        importance: caseItem.importance
      }))
    });
  } catch (error) {
    console.error('Cases listing error:', error);
    res.status(500).json({
      error: 'Internal server error occurred while fetching cases',
      success: false
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    error: 'Internal server error',
    success: false
  });
});

// Handle 404 routes
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Route not found',
    success: false
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Case Law Search API is running on http://localhost:${PORT}`);
  console.log(`📚 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🔍 Search endpoint: http://localhost:${PORT}/api/search?keyword=your_search_term`);
  console.log(`📖 Case details: http://localhost:${PORT}/api/case/:id`);
  console.log(`📋 All cases: http://localhost:${PORT}/api/cases`);
});

module.exports = app;