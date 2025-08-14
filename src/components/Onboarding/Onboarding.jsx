import { useState } from 'react';
import { Building2, Users, ArrowRight, ArrowLeft, CheckCircle } from 'lucide-react';
import './Onboarding.scss';

const Onboarding = ({ setUserType, setIsOnboarded }) => {
  const [step, setStep] = useState(0);
  const [selectedType, setSelectedType] = useState(null);
  const [buyerAnswers, setBuyerAnswers] = useState({});
  const [sellerAnswers, setSellerAnswers] = useState({});

  const buyerQuestions = [
    {
      id: 'company_name',
      label: 'What is your company name?',
      type: 'text',
      placeholder: 'Enter your company name'
    },
    {
      id: 'industry',
      label: 'What industry are you in?',
      type: 'select',
      options: [
        'Technology',
        'Healthcare',
        'Finance',
        'Manufacturing',
        'Retail',
        'Real Estate',
        'Education',
        'Other'
      ]
    },
    {
      id: 'company_size',
      label: 'How many employees does your company have?',
      type: 'select',
      options: [
        '1-10',
        '11-50',
        '51-200',
        '201-500',
        '501-1000',
        '1000+'
      ]
    },
    {
      id: 'annual_revenue',
      label: 'What is your annual revenue?',
      type: 'select',
      options: [
        'Under $1M',
        '$1M - $5M',
        '$5M - $10M',
        '$10M - $50M',
        '$50M - $100M',
        '$100M+'
      ]
    },
    {
      id: 'acquisition_budget',
      label: 'What is your target acquisition budget?',
      type: 'select',
      options: [
        'Under $1M',
        '$1M - $5M',
        '$5M - $10M',
        '$10M - $25M',
        '$25M - $50M',
        '$50M+'
      ]
    },
    {
      id: 'acquisition_goals',
      label: 'What are your primary acquisition goals?',
      type: 'multiselect',
      options: [
        'Market expansion',
        'Technology/IP acquisition',
        'Talent acquisition',
        'Revenue growth',
        'Geographic expansion',
        'Product diversification',
        'Operational efficiency'
      ]
    },
    {
      id: 'timeline',
      label: 'What is your preferred timeline for acquisition?',
      type: 'select',
      options: [
        '3-6 months',
        '6-12 months',
        '1-2 years',
        '2+ years',
        'No specific timeline'
      ]
    }
  ];

  const sellerQuestions = [
    {
      id: 'company_name',
      label: 'What is your company name?',
      type: 'text',
      placeholder: 'Enter your company name'
    },
    {
      id: 'industry',
      label: 'What industry is your company in?',
      type: 'select',
      options: [
        'Technology',
        'Healthcare',
        'Finance',
        'Manufacturing',
        'Retail',
        'Real Estate',
        'Education',
        'Other'
      ]
    },
    {
      id: 'company_age',
      label: 'How long has your company been in business?',
      type: 'select',
      options: [
        'Less than 1 year',
        '1-3 years',
        '3-5 years',
        '5-10 years',
        '10-20 years',
        '20+ years'
      ]
    },
    {
      id: 'annual_revenue',
      label: 'What is your annual revenue?',
      type: 'select',
      options: [
        'Under $1M',
        '$1M - $5M',
        '$5M - $10M',
        '$10M - $50M',
        '$50M - $100M',
        '$100M+'
      ]
    },
    {
      id: 'profitability',
      label: 'Is your company profitable?',
      type: 'select',
      options: [
        'Yes, consistently profitable',
        'Yes, but seasonal',
        'Break-even',
        'Not yet profitable',
        'Prefer not to say'
      ]
    },
    {
      id: 'valuation_expectation',
      label: 'What is your expected valuation range?',
      type: 'select',
      options: [
        'Under $1M',
        '$1M - $5M',
        '$5M - $10M',
        '$10M - $25M',
        '$25M - $50M',
        '$50M+'
      ]
    },
    {
      id: 'reason_for_sale',
      label: 'What is your primary reason for considering a sale?',
      type: 'multiselect',
      options: [
        'Retirement',
        'Strategic exit',
        'Financial need',
        'Market conditions',
        'Partnership opportunity',
        'Geographic relocation',
        'Other'
      ]
    }
  ];

  const handleTypeSelection = (type) => {
    setSelectedType(type);
    setStep(1);
  };

  const handleAnswerChange = (questionId, value) => {
    if (selectedType === 'buyer') {
      setBuyerAnswers(prev => ({ ...prev, [questionId]: value }));
    } else {
      setSellerAnswers(prev => ({ ...prev, [questionId]: value }));
    }
  };

  const handleNext = () => {
    if (step < (selectedType === 'buyer' ? buyerQuestions.length : sellerQuestions.length)) {
      setStep(step + 1);
    } else {
      // Complete onboarding
      setUserType(selectedType);
      setIsOnboarded(true);
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
    } else {
      setSelectedType(null);
    }
  };

  const renderQuestion = (question) => {
    const currentAnswers = selectedType === 'buyer' ? buyerAnswers : sellerAnswers;
    const value = currentAnswers[question.id] || '';

    switch (question.type) {
      case 'text':
        return (
          <input
            type="text"
            className="form-input form-input-lg"
            placeholder={question.placeholder}
            value={value}
            onChange={(e) => handleAnswerChange(question.id, e.target.value)}
          />
        );
      
      case 'select':
        return (
          <select
            className="form-select form-input-lg"
            value={value}
            onChange={(e) => handleAnswerChange(question.id, e.target.value)}
          >
            <option value="">Select an option</option>
            {question.options.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        );
      
      case 'multiselect':
        const selectedValues = Array.isArray(value) ? value : [];
        return (
          <div className="multiselect-container">
            {question.options.map(option => (
              <label key={option} className="checkbox-label">
                <input
                  type="checkbox"
                  checked={selectedValues.includes(option)}
                  onChange={(e) => {
                    const newValues = e.target.checked
                      ? [...selectedValues, option]
                      : selectedValues.filter(v => v !== option);
                    handleAnswerChange(question.id, newValues);
                  }}
                />
                <span className="checkmark"></span>
                {option}
              </label>
            ))}
          </div>
        );
      
      default:
        return null;
    }
  };

  const currentQuestions = selectedType === 'buyer' ? buyerQuestions : sellerQuestions;
  const currentAnswers = selectedType === 'buyer' ? buyerAnswers : sellerAnswers;
  const progress = ((step - (selectedType ? 1 : 0)) / currentQuestions.length) * 100;

  if (step === 0) {
    return (
      <div className="onboarding-container">
        <div className="onboarding-header">
          <h1>Welcome to Caprae</h1>
          <p>Connect with the right business partners for successful acquisitions</p>
        </div>

        <div className="user-type-selection">
          <h2>I am a...</h2>
          <div className="type-cards">
            <div 
              className={`type-card ${selectedType === 'buyer' ? 'selected' : ''}`}
              onClick={() => handleTypeSelection('buyer')}
            >
              <div className="type-icon">
                <Building2 size={48} />
              </div>
              <h3>Business Buyer</h3>
              <p>Looking to acquire a business to grow your portfolio</p>
              <ul>
                <li>Browse seller profiles</li>
                <li>Get matched with compatible businesses</li>
                <li>Streamlined acquisition process</li>
              </ul>
            </div>

            <div 
              className={`type-card ${selectedType === 'seller' ? 'selected' : ''}`}
              onClick={() => handleTypeSelection('seller')}
            >
              <div className="type-icon">
                <Users size={48} />
              </div>
              <h3>Business Seller</h3>
              <p>Ready to sell your business to the right buyer</p>
              <ul>
                <li>Create compelling business profiles</li>
                <li>Connect with qualified buyers</li>
                <li>Maximize your exit value</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="onboarding-container">
      <div className="onboarding-header">
        <h1>Complete Your Profile</h1>
        <p>Help us match you with the right {selectedType === 'buyer' ? 'businesses' : 'buyers'}</p>
      </div>

      <div className="progress-container">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }}></div>
        </div>
        <span className="progress-text">
          Step {step - (selectedType ? 1 : 0)} of {currentQuestions.length}
        </span>
      </div>

      <div className="question-container">
        <div className="question-card">
          <h2>{currentQuestions[step - 1]?.label}</h2>
          {renderQuestion(currentQuestions[step - 1])}
          
          <div className="question-actions">
            <button 
              className="btn btn-ghost" 
              onClick={handleBack}
              disabled={step === 1}
            >
              <ArrowLeft size={16} />
              Back
            </button>
            
            <button 
              className="btn btn-primary btn-lg" 
              onClick={handleNext}
              disabled={!currentAnswers[currentQuestions[step - 1]?.id]}
            >
              {step === currentQuestions.length ? (
                <>
                  Complete Profile
                  <CheckCircle size={16} />
                </>
              ) : (
                <>
                  Next
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
