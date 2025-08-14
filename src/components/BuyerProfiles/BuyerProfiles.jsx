import { useState } from 'react';
import { 
  Search, 
  Filter, 
  MapPin, 
  Building2, 
  Users, 
  DollarSign, 
  Clock, 
  CheckCircle, 
  XCircle,
  Eye,
  Star,
  TrendingUp,
  Calendar,
  Target
} from 'lucide-react';
import './BuyerProfiles.scss';

const BuyerProfiles = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilters, setSelectedFilters] = useState({
    industry: '',
    budget: '',
    timeline: '',
    companySize: ''
  });
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [viewMode, setViewMode] = useState('cards'); // 'cards' or 'list'

  // Mock buyer data
  const buyers = [
    {
      id: 1,
      companyName: 'TechCorp Solutions',
      industry: 'Technology',
      location: 'San Francisco, CA',
      companySize: '201-500',
      annualRevenue: '$50M - $100M',
      acquisitionBudget: '$10M - $25M',
      timeline: '6-12 months',
      acquisitionGoals: ['Market expansion', 'Technology/IP acquisition', 'Talent acquisition'],
      description: 'Leading enterprise software company looking to expand into new markets through strategic acquisitions.',
      matchScore: 92,
      lastActive: '2 hours ago',
      verified: true,
      dealExperience: 5,
      preferredIndustries: ['SaaS', 'FinTech', 'Healthcare Tech'],
      investmentCriteria: {
        revenue: '$5M - $50M',
        profitability: 'Profitable',
        growth: '20%+ YoY',
        teamSize: '10-100 employees'
      }
    },
    {
      id: 2,
      companyName: 'Global Manufacturing Inc',
      industry: 'Manufacturing',
      location: 'Chicago, IL',
      companySize: '501-1000',
      annualRevenue: '$100M+',
      acquisitionBudget: '$25M - $50M',
      timeline: '1-2 years',
      acquisitionGoals: ['Geographic expansion', 'Operational efficiency', 'Product diversification'],
      description: 'Established manufacturing company seeking to expand operations and diversify product portfolio.',
      matchScore: 87,
      lastActive: '1 day ago',
      verified: true,
      dealExperience: 3,
      preferredIndustries: ['Automotive', 'Aerospace', 'Electronics'],
      investmentCriteria: {
        revenue: '$10M - $100M',
        profitability: 'Profitable',
        growth: '10%+ YoY',
        teamSize: '50-500 employees'
      }
    },
    {
      id: 3,
      companyName: 'HealthTech Ventures',
      industry: 'Healthcare',
      location: 'Boston, MA',
      companySize: '51-200',
      annualRevenue: '$10M - $50M',
      acquisitionBudget: '$5M - $10M',
      timeline: '3-6 months',
      acquisitionGoals: ['Technology/IP acquisition', 'Market expansion'],
      description: 'Healthcare technology startup focused on innovative medical solutions and patient care platforms.',
      matchScore: 78,
      lastActive: '3 hours ago',
      verified: false,
      dealExperience: 1,
      preferredIndustries: ['Digital Health', 'MedTech', 'Telemedicine'],
      investmentCriteria: {
        revenue: '$1M - $20M',
        profitability: 'Break-even or profitable',
        growth: '30%+ YoY',
        teamSize: '5-50 employees'
      }
    },
    {
      id: 4,
      companyName: 'Retail Innovations Group',
      industry: 'Retail',
      location: 'New York, NY',
      companySize: '1000+',
      annualRevenue: '$100M+',
      acquisitionBudget: '$50M+',
      timeline: '6-12 months',
      acquisitionGoals: ['Market expansion', 'Revenue growth', 'Digital transformation'],
      description: 'Major retail chain looking to modernize operations and expand into new markets.',
      matchScore: 85,
      lastActive: '5 hours ago',
      verified: true,
      dealExperience: 8,
      preferredIndustries: ['E-commerce', 'Retail Tech', 'Consumer Goods'],
      investmentCriteria: {
        revenue: '$20M - $200M',
        profitability: 'Profitable',
        growth: '15%+ YoY',
        teamSize: '100-1000 employees'
      }
    }
  ];

  const industries = ['Technology', 'Healthcare', 'Manufacturing', 'Retail', 'Finance', 'Real Estate', 'Education'];
  const budgets = ['Under $1M', '$1M - $5M', '$5M - $10M', '$10M - $25M', '$25M - $50M', '$50M+'];
  const timelines = ['3-6 months', '6-12 months', '1-2 years', '2+ years'];
  const companySizes = ['1-10', '11-50', '51-200', '201-500', '501-1000', '1000+'];

  const filteredBuyers = buyers.filter(buyer => {
    const matchesSearch = buyer.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         buyer.industry.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         buyer.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesIndustry = !selectedFilters.industry || buyer.industry === selectedFilters.industry;
    const matchesBudget = !selectedFilters.budget || buyer.acquisitionBudget === selectedFilters.budget;
    const matchesTimeline = !selectedFilters.timeline || buyer.timeline === selectedFilters.timeline;
    const matchesSize = !selectedFilters.companySize || buyer.companySize === selectedFilters.companySize;

    return matchesSearch && matchesIndustry && matchesBudget && matchesTimeline && matchesSize;
  });

  const handleAccept = (buyerId) => {
    // Handle accept logic
    console.log('Accepted buyer:', buyerId);
  };

  const handleReject = (buyerId) => {
    // Handle reject logic
    console.log('Rejected buyer:', buyerId);
  };

  const handleViewProfile = (buyer) => {
    setSelectedProfile(buyer);
  };

  const closeProfile = () => {
    setSelectedProfile(null);
  };

  return (
    <div className="buyer-profiles">
      <div className="profiles-header">
        <div className="header-content">
          <h1>Browse Buyers</h1>
          <p>Review and connect with qualified buyers for your business</p>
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
            placeholder="Search buyers by company, industry, or location..."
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
            value={selectedFilters.budget}
            onChange={(e) => setSelectedFilters(prev => ({ ...prev, budget: e.target.value }))}
            className="filter-select"
          >
            <option value="">All Budgets</option>
            {budgets.map(budget => (
              <option key={budget} value={budget}>{budget}</option>
            ))}
          </select>

          <select
            value={selectedFilters.timeline}
            onChange={(e) => setSelectedFilters(prev => ({ ...prev, timeline: e.target.value }))}
            className="filter-select"
          >
            <option value="">All Timelines</option>
            {timelines.map(timeline => (
              <option key={timeline} value={timeline}>{timeline}</option>
            ))}
          </select>

          <select
            value={selectedFilters.companySize}
            onChange={(e) => setSelectedFilters(prev => ({ ...prev, companySize: e.target.value }))}
            className="filter-select"
          >
            <option value="">All Sizes</option>
            {companySizes.map(size => (
              <option key={size} value={size}>{size}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Results Count */}
      <div className="results-info">
        <p>Showing {filteredBuyers.length} of {buyers.length} buyers</p>
      </div>

      {/* Buyer Cards/List */}
      <div className={`buyers-container ${viewMode}`}>
        {filteredBuyers.map(buyer => (
          <div key={buyer.id} className="buyer-card">
            <div className="card-header">
              <div className="company-info">
                <div className="company-avatar">
                  <Building2 size={24} />
                </div>
                <div>
                  <h3>{buyer.companyName}</h3>
                  <div className="company-meta">
                    <span className="industry">{buyer.industry}</span>
                    <span className="location">
                      <MapPin size={14} />
                      {buyer.location}
                    </span>
                    {buyer.verified && (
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
                  <span>{buyer.matchScore}%</span>
                </div>
                <span className="score-label">Match</span>
              </div>
            </div>

            <div className="card-body">
              <p className="description">{buyer.description}</p>
              
              <div className="key-metrics">
                <div className="metric">
                  <DollarSign size={16} />
                  <span>Budget: {buyer.acquisitionBudget}</span>
                </div>
                <div className="metric">
                  <Clock size={16} />
                  <span>Timeline: {buyer.timeline}</span>
                </div>
                <div className="metric">
                  <Users size={16} />
                  <span>Size: {buyer.companySize}</span>
                </div>
                <div className="metric">
                  <TrendingUp size={16} />
                  <span>Revenue: {buyer.annualRevenue}</span>
                </div>
              </div>

              <div className="acquisition-goals">
                <h4>Acquisition Goals:</h4>
                <div className="goals-tags">
                  {buyer.acquisitionGoals.map(goal => (
                    <span key={goal} className="goal-tag">{goal}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="card-footer">
              <div className="footer-meta">
                <span className="last-active">Active {buyer.lastActive}</span>
                <span className="deal-experience">{buyer.dealExperience} deals completed</span>
              </div>
              
              <div className="card-actions">
                <button 
                  className="btn btn-ghost btn-sm"
                  onClick={() => handleViewProfile(buyer)}
                >
                  <Eye size={16} />
                  View Details
                </button>
                
                <button 
                  className="btn btn-outline btn-sm"
                  onClick={() => handleReject(buyer.id)}
                >
                  <XCircle size={16} />
                  Pass
                </button>
                
                <button 
                  className="btn btn-primary btn-sm"
                  onClick={() => handleAccept(buyer.id)}
                >
                  <CheckCircle size={16} />
                  Accept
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
                    <label>Acquisition Budget</label>
                    <span>{selectedProfile.acquisitionBudget}</span>
                  </div>
                  <div className="overview-item">
                    <label>Timeline</label>
                    <span>{selectedProfile.timeline}</span>
                  </div>
                </div>
              </div>

              <div className="profile-section">
                <h3>Investment Criteria</h3>
                <div className="criteria-grid">
                  <div className="criteria-item">
                    <Target size={16} />
                    <div>
                      <label>Target Revenue</label>
                      <span>{selectedProfile.investmentCriteria.revenue}</span>
                    </div>
                  </div>
                  <div className="criteria-item">
                    <TrendingUp size={16} />
                    <div>
                      <label>Growth Rate</label>
                      <span>{selectedProfile.investmentCriteria.growth}</span>
                    </div>
                  </div>
                  <div className="criteria-item">
                    <CheckCircle size={16} />
                    <div>
                      <label>Profitability</label>
                      <span>{selectedProfile.investmentCriteria.profitability}</span>
                    </div>
                  </div>
                  <div className="criteria-item">
                    <Users size={16} />
                    <div>
                      <label>Team Size</label>
                      <span>{selectedProfile.investmentCriteria.teamSize}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="profile-section">
                <h3>Preferred Industries</h3>
                <div className="preferred-industries">
                  {selectedProfile.preferredIndustries.map(industry => (
                    <span key={industry} className="industry-tag">{industry}</span>
                  ))}
                </div>
              </div>

              <div className="profile-section">
                <h3>Acquisition Goals</h3>
                <div className="goals-list">
                  {selectedProfile.acquisitionGoals.map(goal => (
                    <div key={goal} className="goal-item">
                      <CheckCircle size={16} />
                      <span>{goal}</span>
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
                onClick={() => handleReject(selectedProfile.id)}
              >
                Pass on this buyer
              </button>
              <button 
                className="btn btn-primary"
                onClick={() => handleAccept(selectedProfile.id)}
              >
                Accept & Start Deal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BuyerProfiles;
