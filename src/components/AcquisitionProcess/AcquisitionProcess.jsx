import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { 
  FileText, 
  Upload, 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  TrendingUp,
  DollarSign,
  Users,
  Building2,
  MessageSquare,
  Calendar,
  Target,
  Bot,
  Sparkles,
  Download,
  Eye,
  Edit,
  Send,
  ArrowRight,
  ArrowLeft,
  Zap
} from 'lucide-react';
import './AcquisitionProcess.scss';

const AcquisitionProcess = () => {
  const { dealId } = useParams();
  const [currentStep, setCurrentStep] = useState(2);
  const [activeTab, setActiveTab] = useState('overview');
  const [documents, setDocuments] = useState([
    {
      id: 1,
      name: 'Financial Statements Q4 2023.pdf',
      type: 'financial',
      status: 'analyzed',
      uploadedAt: '2024-01-15',
      size: '2.4 MB',
      aiAnalysis: {
        summary: 'Strong financial performance with 25% YoY revenue growth and healthy profit margins.',
        keyMetrics: {
          revenue: '$8.2M',
          growth: '+25%',
          profitMargin: '18%',
          cashFlow: 'Positive'
        },
        riskFactors: ['Seasonal revenue fluctuations', 'Customer concentration risk'],
        recommendations: ['Consider diversifying customer base', 'Maintain current growth trajectory']
      }
    },
    {
      id: 2,
      name: 'Business Plan 2024.pdf',
      type: 'business',
      status: 'pending',
      uploadedAt: '2024-01-16',
      size: '1.8 MB'
    },
    {
      id: 3,
      name: 'Legal Structure & Contracts.pdf',
      type: 'legal',
      status: 'uploaded',
      uploadedAt: '2024-01-17',
      size: '3.1 MB'
    }
  ]);

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'buyer',
      message: 'Thanks for sharing the financial documents. The AI analysis looks promising. Can we schedule a call to discuss the next steps?',
      timestamp: '2024-01-17 14:30',
      attachments: []
    },
    {
      id: 2,
      sender: 'seller',
      message: 'Absolutely! I\'m available tomorrow between 2-4 PM EST. The AI insights were quite helpful in highlighting our key strengths.',
      timestamp: '2024-01-17 15:45',
      attachments: []
    },
    {
      id: 3,
      sender: 'system',
      message: 'AI Analysis Complete: Financial documents reviewed. Key metrics extracted and risk assessment generated.',
      timestamp: '2024-01-17 16:00',
      attachments: [],
      isSystem: true
    }
  ]);

  const steps = [
    { id: 1, title: 'Initial Match', status: 'completed', description: 'Buyer and seller matched' },
    { id: 2, title: 'Document Review', status: 'active', description: 'AI-powered analysis in progress' },
    { id: 3, title: 'Due Diligence', status: 'pending', description: 'Comprehensive review phase' },
    { id: 4, title: 'Valuation', status: 'pending', description: 'AI-assisted valuation model' },
    { id: 5, title: 'Negotiation', status: 'pending', description: 'Structured negotiation process' },
    { id: 6, title: 'Closing', status: 'pending', description: 'Final documentation and transfer' }
  ];

  const dealMetrics = {
    progress: 35,
    estimatedValue: '$12.5M',
    timeToClose: '45 days',
    riskScore: 'Low',
    matchScore: 92
  };

  const handleDocumentUpload = (event) => {
    const files = Array.from(event.target.files);
    const newDocuments = files.map((file, index) => ({
      id: documents.length + index + 1,
      name: file.name,
      type: 'pending',
      status: 'uploaded',
      uploadedAt: new Date().toISOString().split('T')[0],
      size: `${(file.size / 1024 / 1024).toFixed(1)} MB`
    }));
    setDocuments([...documents, ...newDocuments]);
  };

  const handleSendMessage = (message) => {
    const newMessage = {
      id: messages.length + 1,
      sender: 'seller',
      message,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      attachments: []
    };
    setMessages([...messages, newMessage]);
  };

  const renderStep = (step) => {
    const isCompleted = step.status === 'completed';
    const isActive = step.status === 'active';
    
    return (
      <div key={step.id} className={`process-step ${step.status}`}>
        <div className="step-indicator">
          {isCompleted ? (
            <CheckCircle size={24} className="step-icon completed" />
          ) : isActive ? (
            <div className="step-icon active">
              <Clock size={20} />
            </div>
          ) : (
            <div className="step-icon pending">
              {step.id}
            </div>
          )}
        </div>
        <div className="step-content">
          <h4>{step.title}</h4>
          <p>{step.description}</p>
        </div>
      </div>
    );
  };

  const renderDocumentCard = (doc) => {
    return (
      <div key={doc.id} className="document-card">
        <div className="document-header">
          <div className="document-info">
            <FileText size={20} />
            <div>
              <h4>{doc.name}</h4>
              <p>{doc.size} • Uploaded {doc.uploadedAt}</p>
            </div>
          </div>
          <div className="document-status">
            {doc.status === 'analyzed' && (
              <span className="status-badge success">
                <CheckCircle size={14} />
                Analyzed
              </span>
            )}
            {doc.status === 'pending' && (
              <span className="status-badge warning">
                <Clock size={14} />
                Pending
              </span>
            )}
            {doc.status === 'uploaded' && (
              <span className="status-badge info">
                <Upload size={14} />
                Uploaded
              </span>
            )}
          </div>
        </div>
        
        {doc.aiAnalysis && (
          <div className="ai-analysis">
            <div className="ai-header">
              <Bot size={16} />
              <span>AI Analysis</span>
              <Sparkles size={16} />
            </div>
            
            <div className="analysis-summary">
              <p>{doc.aiAnalysis.summary}</p>
            </div>
            
            <div className="key-metrics">
              <h5>Key Metrics:</h5>
              <div className="metrics-grid">
                {Object.entries(doc.aiAnalysis.keyMetrics).map(([key, value]) => (
                  <div key={key} className="metric-item">
                    <span className="metric-label">{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</span>
                    <span className="metric-value">{value}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="risk-factors">
              <h5>Risk Factors:</h5>
              <ul>
                {doc.aiAnalysis.riskFactors.map((risk, index) => (
                  <li key={index}>{risk}</li>
                ))}
              </ul>
            </div>
            
            <div className="recommendations">
              <h5>Recommendations:</h5>
              <ul>
                {doc.aiAnalysis.recommendations.map((rec, index) => (
                  <li key={index}>{rec}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
        
        <div className="document-actions">
          <button className="btn btn-ghost btn-sm">
            <Eye size={16} />
            View
          </button>
          <button className="btn btn-ghost btn-sm">
            <Download size={16} />
            Download
          </button>
          {doc.status === 'uploaded' && (
            <button className="btn btn-primary btn-sm">
              <Bot size={16} />
              Analyze with AI
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="acquisition-process">
      <div className="process-header">
        <div className="header-content">
          <h1>Deal #CAP-{dealId}</h1>
          <p>TechCorp Solutions → TechStart Inc</p>
        </div>
        
        <div className="deal-metrics">
          <div className="metric">
            <TrendingUp size={20} />
            <div>
              <span className="metric-value">{dealMetrics.progress}%</span>
              <span className="metric-label">Complete</span>
            </div>
          </div>
          <div className="metric">
            <DollarSign size={20} />
            <div>
              <span className="metric-value">{dealMetrics.estimatedValue}</span>
              <span className="metric-label">Est. Value</span>
            </div>
          </div>
          <div className="metric">
            <Calendar size={20} />
            <div>
              <span className="metric-value">{dealMetrics.timeToClose}</span>
              <span className="metric-label">Time to Close</span>
            </div>
          </div>
        </div>
      </div>

      {/* Process Steps */}
      <div className="process-steps">
        <h2>Acquisition Process</h2>
        <div className="steps-container">
          {steps.map(renderStep)}
        </div>
      </div>

      {/* Main Content Tabs */}
      <div className="process-content">
        <div className="content-tabs">
          <button 
            className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </button>
          <button 
            className={`tab-btn ${activeTab === 'documents' ? 'active' : ''}`}
            onClick={() => setActiveTab('documents')}
          >
            Documents
          </button>
          <button 
            className={`tab-btn ${activeTab === 'communication' ? 'active' : ''}`}
            onClick={() => setActiveTab('communication')}
          >
            Communication
          </button>
          <button 
            className={`tab-btn ${activeTab === 'ai-insights' ? 'active' : ''}`}
            onClick={() => setActiveTab('ai-insights')}
          >
            AI Insights
          </button>
        </div>

        <div className="tab-content">
          {activeTab === 'overview' && (
            <div className="overview-tab">
              <div className="overview-grid">
                <div className="overview-card">
                  <h3>Deal Summary</h3>
                  <div className="summary-stats">
                    <div className="stat">
                      <span className="stat-label">Match Score</span>
                      <span className="stat-value">{dealMetrics.matchScore}%</span>
                    </div>
                    <div className="stat">
                      <span className="stat-label">Risk Level</span>
                      <span className="stat-value risk-low">{dealMetrics.riskScore}</span>
                    </div>
                    <div className="stat">
                      <span className="stat-label">Progress</span>
                      <span className="stat-value">{dealMetrics.progress}%</span>
                    </div>
                  </div>
                </div>

                <div className="overview-card">
                  <h3>Next Steps</h3>
                  <div className="next-steps">
                    <div className="step-item">
                      <CheckCircle size={16} />
                      <span>Complete document upload</span>
                    </div>
                    <div className="step-item">
                      <Clock size={16} />
                      <span>Schedule due diligence call</span>
                    </div>
                    <div className="step-item">
                      <Target size={16} />
                      <span>AI valuation analysis</span>
                    </div>
                  </div>
                </div>

                <div className="overview-card">
                  <h3>AI Recommendations</h3>
                  <div className="ai-recommendations">
                    <div className="recommendation">
                      <Zap size={16} />
                      <span>Accelerate document review with AI analysis</span>
                    </div>
                    <div className="recommendation">
                      <TrendingUp size={16} />
                      <span>Consider early valuation to set expectations</span>
                    </div>
                    <div className="recommendation">
                      <MessageSquare size={16} />
                      <span>Schedule weekly check-ins to maintain momentum</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'documents' && (
            <div className="documents-tab">
              <div className="documents-header">
                <h3>Document Management</h3>
                <div className="upload-section">
                  <label className="upload-btn">
                    <Upload size={16} />
                    Upload Documents
                    <input 
                      type="file" 
                      multiple 
                      onChange={handleDocumentUpload}
                      style={{ display: 'none' }}
                    />
                  </label>
                </div>
              </div>
              
              <div className="documents-grid">
                {documents.map(renderDocumentCard)}
              </div>
            </div>
          )}

          {activeTab === 'communication' && (
            <div className="communication-tab">
              <div className="messages-container">
                <div className="messages-list">
                  {messages.map(message => (
                    <div key={message.id} className={`message ${message.sender} ${message.isSystem ? 'system' : ''}`}>
                      {message.isSystem ? (
                        <div className="system-message">
                          <Bot size={16} />
                          <span>{message.message}</span>
                        </div>
                      ) : (
                        <>
                          <div className="message-header">
                            <span className="sender">
                              {message.sender === 'buyer' ? 'TechCorp Solutions' : 'TechStart Inc'}
                            </span>
                            <span className="timestamp">{message.timestamp}</span>
                          </div>
                          <div className="message-content">
                            {message.message}
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
                
                <div className="message-input">
                  <input 
                    type="text" 
                    placeholder="Type your message..."
                    className="message-field"
                  />
                  <button className="btn btn-primary">
                    <Send size={16} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'ai-insights' && (
            <div className="ai-insights-tab">
              <div className="ai-header">
                <Bot size={24} />
                <h3>AI-Powered Insights</h3>
                <Sparkles size={24} />
              </div>
              
              <div className="insights-grid">
                <div className="insight-card">
                  <h4>Deal Health Score</h4>
                  <div className="health-score">
                    <div className="score-circle">
                      <span>85</span>
                    </div>
                    <p>Excellent progress with strong alignment between parties</p>
                  </div>
                </div>
                
                <div className="insight-card">
                  <h4>Risk Assessment</h4>
                  <div className="risk-assessment">
                    <div className="risk-item low">
                      <span className="risk-label">Financial Risk</span>
                      <span className="risk-level">Low</span>
                    </div>
                    <div className="risk-item medium">
                      <span className="risk-label">Legal Risk</span>
                      <span className="risk-level">Medium</span>
                    </div>
                    <div className="risk-item low">
                      <span className="risk-label">Operational Risk</span>
                      <span className="risk-level">Low</span>
                    </div>
                  </div>
                </div>
                
                <div className="insight-card">
                  <h4>Timeline Prediction</h4>
                  <div className="timeline-prediction">
                    <div className="prediction-item">
                      <Calendar size={16} />
                      <div>
                        <span className="prediction-label">Estimated Close Date</span>
                        <span className="prediction-value">March 15, 2024</span>
                      </div>
                    </div>
                    <div className="prediction-item">
                      <TrendingUp size={16} />
                      <div>
                        <span className="prediction-label">Confidence Level</span>
                        <span className="prediction-value">87%</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="insight-card">
                  <h4>Optimization Suggestions</h4>
                  <div className="optimization-suggestions">
                    <div className="suggestion">
                      <Zap size={16} />
                      <span>Upload remaining documents to accelerate due diligence</span>
                    </div>
                    <div className="suggestion">
                      <MessageSquare size={16} />
                      <span>Schedule weekly progress calls to maintain momentum</span>
                    </div>
                    <div className="suggestion">
                      <Target size={16} />
                      <span>Consider early valuation discussion to align expectations</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AcquisitionProcess;
