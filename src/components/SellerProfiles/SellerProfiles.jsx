import { useState } from 'react';
import { 
  Search, 
  MapPin, 
  Building2, 
  Users, 
  DollarSign, 
  Clock, 
  CheckCircle, 
  XCircle,
  Eye,
  TrendingUp,
  Calendar,
  Target,
  Star
} from 'lucide-react';
import './SellerProfiles.scss';

const SellerProfiles = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilters, setSelectedFilters] = useState({
    industry: '',
    revenue: '',
    companySize: '',
    valuation: ''
  });
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [viewMode, setViewMode] = useState('cards');

  // Mock seller data
  const sellers = [
    {
      id: 1,
      companyName: 'TechStart Solutions',
      industry: 'Technology',
      location: 'Austin, TX',
      companySize: '51-200',
      annualRevenue: '$10M - $50M',
      companyAge: '5-10 years',
      profitability: 'Yes, consistently profitable',
      valuationExpectation: '$25M - $50M',
      reasonForSale: ['Strategic exit', 'Partnership opportunity'],
      description: 'Leading SaaS company with strong recurring revenue and growing customer base. Specializes in enterprise workflow automation.',
      matchScore: 89,
      lastActive: '1 hour ago',
      verified: true,
      dealExperience: 2,
      keyMetrics: {
        revenue: '$15.2M',
        growth: '+35%',
        profitMargin: '22%',
        customerCount: '1,200+'
      },
      investmentHighlights: [
        'Strong recurring revenue model',
        'High customer retention rate',
        'Scalable technology platform',
        'Experienced management team'
      ]
    },
    {
      id: 2,
      companyName: 'Green Manufacturing Co',
      industry: 'Manufacturing',
      location: 'Detroit, MI',
      companySize: '201-500',
      annualRevenue: '$50M - $100M',
      companyAge: '10-20 years',
      profitability: 'Yes, but seasonal',
      valuationExpectation: '$50M - $100M',
      reasonForSale: ['Retirement', 'Market conditions'],
      description: 'Established manufacturing company with modern facilities and strong supplier relationships. Specializes in automotive components.',
      matchScore: 76,
      lastActive: '3 hours ago',
      verified: true,
      dealExperience: 1,
      keyMetrics: {
        revenue: '$75M',
        growth: '+8%',
        profitMargin: '12%',
        employeeCount: '350'
      },
      investmentHighlights: [
        'Modern manufacturing facilities',
        'Long-term supplier contracts',
        'Established customer base',
        'Strong operational efficiency'
      ]
    },
    {
      id: 3,
      companyName: 'HealthTech Innovations',
      industry: 'Healthcare',
      location: 'Boston, MA',
      companySize: '11-50',
      annualRevenue: '$5M - $10M',
      companyAge: '3-5 years',
      profitability: 'Break-even',
      valuationExpectation: '$10M - $25M',
      reasonForSale: ['Strategic exit', 'Financial need'],
      description: 'Innovative healthcare technology startup with FDA-approved products and growing market presence.',
      matchScore: 82,
      lastActive: '2 hours ago',
      verified: false,
      dealExperience: 0,
      keyMetrics: {
        revenue: '$7.8M',
        growth: '+45%',
        profitMargin: '5%',
        productCount: '3 FDA-approved'
      },
      investmentHighlights: [
        'FDA-approved products',
        'High growth potential',
        'Intellectual property portfolio',
        'Experienced medical team'
      ]
    },
    {
      id: 4,
      companyName: 'Retail Chain Express',
      industry: 'Retail',
      location: 'Chicago, IL',
      companySize: '501-1000',
      annualRevenue: '$100M+',
      companyAge: '20+ years',
      profitability: 'Yes, consistently profitable',
      valuationExpectation: '$100M+',
      reasonForSale: ['Strategic exit', 'Geographic expansion'],
      description: 'Successful retail chain with multiple locations and strong brand recognition. Well-established operations and customer base.',
      matchScore: 71,
      lastActive: '5 hours ago',
      verified: true,
      dealExperience: 3,
      keyMetrics: {
        revenue: '$125M',
        growth: '+12%',
        profitMargin: '15%',
        locations: '45 stores'
      },
      investmentHighlights: [
        'Multiple retail locations',
        'Strong brand recognition',
        'Established supply chain',
        'Proven business model'
      ]
    }
  ];

  const industries = ['Technology', 'Healthcare', 'Manufacturing', 'Retail', 'Finance', 'Real Estate', 'Education'];
  const revenues = ['Under $1M', '$1M - $5M', '$5M - $10M', '$10M - $50M', '$50M - $100M', '$100M+'];
  const companySizes = ['1-10', '11-50', '51-200', '201-500', '501-1000', '1000+'];
  const valuations = ['Under $1M', '$1M - $5M', '$5M - $10M', '$10M - $25M', '$25M - $50M', '$50M+'];

  const filteredSellers = sellers.filter(seller => {
    const matchesSearch = seller.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         seller.industry.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         seller.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesIndustry = !selectedFilters.industry || seller.industry === selectedFilters.industry;
    const matchesRevenue = !selectedFilters.revenue || seller.annualRevenue === selectedFilters.revenue;
    const matchesSize = !selectedFilters.companySize || seller.companySize === selectedFilters.companySize;
    const matchesValuation = !selectedFilters.valuation || seller.valuationExpectation === selectedFilters.valuation;

    return matchesSearch && matchesIndustry && matchesRevenue && matchesSize && matchesValuation;
  });

  const handleExpressInterest = (sellerId) => {
    // Handle express interest logic
    console.log('Expressed interest in seller:', sellerId);
  };

  const handlePass = (sellerId) => {
    // Handle pass logic
    console.log('Passed on seller:', sellerId);
  };

  const handleViewProfile = (seller) => {
    setSelectedProfile(seller);
  };

  const closeProfile = () => {
    setSelectedProfile(null);
  };

  return (
    <div className="seller-profiles">
      <div className="profiles-header">
        <div className="header-content">
          <h1>Browse Sellers</h1>
          <p>Discover businesses available for acquisition that match your criteria</p>
        </div>
        
        <div className="view-controls">
          <button 
            className={`view-btn ${viewMode === 'cards' ? 'active' : ''}`}
            onClick={() => setViewMode('cards')}
          >
            Cards
          </button>
          <button 
            className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
          >
            List
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="search-filters">
        <div className="search-container">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search sellers by company, industry, or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filters-container">
          <select
            value={selectedFilters.industry}
            onChange={(e) => setSelectedFilters(prev => ({ ...prev, industry: e.target.value }))}
            className="filter-select"
          >
            <option value="">All Industries</option>
            {industries.map(industry => (
              <option key={industry} value={industry}>{industry}</option>
            ))}
          </select>

          <select
            value={selectedFilters.revenue}
            onChange={(e) => setSelectedFilters(prev => ({ ...prev, revenue: e.target.value }))}
            className="filter-select"
          >
            <option value="">All Revenue Ranges</option>
            {revenues.map(revenue => (
              <option key={revenue} value={revenue}>{revenue}</option>
            ))}
          </select>

          <select
            value={selectedFilters.companySize}
            onChange={(e) => setSelectedFilters(prev => ({ ...prev, companySize: e.target.value }))}
            className="filter-select"
          >
            <option value="">All Company Sizes</option>
            {companySizes.map(size => (
              <option key={size} value={size}>{size}</option>
            ))}
          </select>

          <select
            value={selectedFilters.valuation}
            onChange={(e) => setSelectedFilters(prev => ({ ...prev, valuation: e.target.value }))}
            className="filter-select"
          >
            <option value="">All Valuation Ranges</option>
            {valuations.map(valuation => (
              <option key={valuation} value={valuation}>{valuation}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Results Count */}
      <div className="results-info">
        <p>Showing {filteredSellers.length} of {sellers.length} sellers</p>
      </div>

      {/* Seller Cards/List */}
      <div className={`sellers-container ${viewMode}`}>
        {filteredSellers.map(seller => (
          <div key={seller.id} className="seller-card">
            <div className="card-header">
              <div className="company-info">
                <div className="company-avatar">
                  <Building2 size={24} />
                </div>
                <div>
                  <h3>{seller.companyName}</h3>
                  <div className="company-meta">
                    <span className="industry">{seller.industry}</span>
                    <span className="location">
                      <MapPin size={14} />
                      {seller.location}
                    </span>
                    {seller.verified && (
                      <span className="verified">
                        <CheckCircle size={14} />
                        Verified
                      </span>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="match-score">
                <div className="score-circle">
                  <span>{seller.matchScore}%</span>
                </div>
                <span className="score-label">Match</span>
              </div>
            </div>

            <div className="card-body">
              <p className="description">{seller.description}</p>
              
              <div className="key-metrics">
                <div className="metric">
                  <DollarSign size={16} />
                  <span>Revenue: {seller.annualRevenue}</span>
                </div>
                <div className="metric">
                  <Users size={16} />
                  <span>Size: {seller.companySize}</span>
                </div>
                <div className="metric">
                  <Calendar size={16} />
                  <span>Age: {seller.companyAge}</span>
                </div>
                <div className="metric">
                  <TrendingUp size={16} />
                  <span>Valuation: {seller.valuationExpectation}</span>
                </div>
              </div>

              <div className="investment-highlights">
                <h4>Investment Highlights:</h4>
                <div className="highlights-tags">
                  {seller.investmentHighlights.map(highlight => (
                    <span key={highlight} className="highlight-tag">{highlight}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="card-footer">
              <div className="footer-meta">
                <span className="last-active">Active {seller.lastActive}</span>
                <span className="profitability">{seller.profitability}</span>
              </div>
              
              <div className="card-actions">
                <button 
                  className="btn btn-ghost btn-sm"
                  onClick={() => handleViewProfile(seller)}
                >
                  <Eye size={16} />
                  View Details
                </button>
                
                <button 
                  className="btn btn-outline btn-sm"
                  onClick={() => handlePass(seller.id)}
                >
                  <XCircle size={16} />
                  Pass
                </button>
                
                <button 
                  className="btn btn-primary btn-sm"
                  onClick={() => handleExpressInterest(seller.id)}
                >
                  <CheckCircle size={16} />
                  Express Interest
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Detailed Profile Modal */}
      {selectedProfile && (
        <div className="profile-modal-overlay" onClick={closeProfile}>
          <div className="profile-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{selectedProfile.companyName}</h2>
              <button className="close-btn" onClick={closeProfile}>
                <XCircle size={24} />
              </button>
            </div>
            
            <div className="modal-body">
              <div className="profile-section">
                <h3>Company Overview</h3>
                <div className="overview-grid">
                  <div className="overview-item">
                    <label>Industry</label>
                    <span>{selectedProfile.industry}</span>
                  </div>
                  <div className="overview-item">
                    <label>Location</label>
                    <span>{selectedProfile.location}</span>
                  </div>
                  <div className="overview-item">
                    <label>Company Size</label>
                    <span>{selectedProfile.companySize} employees</span>
                  </div>
                  <div className="overview-item">
                    <label>Annual Revenue</label>
                    <span>{selectedProfile.annualRevenue}</span>
                  </div>
                  <div className="overview-item">
                    <label>Company Age</label>
                    <span>{selectedProfile.companyAge}</span>
                  </div>
                  <div className="overview-item">
                    <label>Valuation Expectation</label>
                    <span>{selectedProfile.valuationExpectation}</span>
                  </div>
                </div>
              </div>

              <div className="profile-section">
                <h3>Financial Metrics</h3>
                <div className="metrics-grid">
                  <div className="metric-item">
                    <DollarSign size={16} />
                    <div>
                      <label>Revenue</label>
                      <span>{selectedProfile.keyMetrics.revenue}</span>
                    </div>
                  </div>
                  <div className="metric-item">
                    <TrendingUp size={16} />
                    <div>
                      <label>Growth Rate</label>
                      <span>{selectedProfile.keyMetrics.growth}</span>
                    </div>
                  </div>
                  <div className="metric-item">
                    <Star size={16} />
                    <div>
                      <label>Profit Margin</label>
                      <span>{selectedProfile.keyMetrics.profitMargin}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="profile-section">
                <h3>Investment Highlights</h3>
                <div className="highlights-list">
                  {selectedProfile.investmentHighlights.map(highlight => (
                    <div key={highlight} className="highlight-item">
                      <CheckCircle size={16} />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="profile-section">
                <h3>Reason for Sale</h3>
                <div className="reasons-list">
                  {selectedProfile.reasonForSale.map(reason => (
                    <div key={reason} className="reason-item">
                      <Target size={16} />
                      <span>{reason}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={closeProfile}>
                Close
              </button>
              <button 
                className="btn btn-outline"
                onClick={() => handlePass(selectedProfile.id)}
              >
                Pass on this seller
              </button>
              <button 
                className="btn btn-primary"
                onClick={() => handleExpressInterest(selectedProfile.id)}
              >
                Express Interest & Start Deal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SellerProfiles;
