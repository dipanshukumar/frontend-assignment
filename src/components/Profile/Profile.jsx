import { useState } from 'react';
import { 
  User, 
  Building2, 
  MapPin, 
  Mail, 
  Phone, 
  Globe, 
  Edit, 
  TrendingUp,
  Calendar,
  CheckCircle,
  Clock,
  Star,
  Activity,
  FileText,
  MessageSquare,
  DollarSign
} from 'lucide-react';
import './Profile.scss';

const Profile = ({ userType }) => {
  const [isEditing, setIsEditing] = useState(false);

  const profileData = {
    companyName: userType === 'buyer' ? 'Acme Corporation' : 'TechStart Inc',
    industry: 'Technology',
    location: 'San Francisco, CA',
    website: 'https://example.com',
    email: 'contact@example.com',
    phone: '+1 (555) 123-4567',
    description: 'Leading technology company focused on innovative solutions and digital transformation. We specialize in enterprise software development and cloud infrastructure services.',
    founded: '2018',
    employees: '150',
    revenue: '$25M',
    verified: true
  };

  const stats = {
    dealsCompleted: 12,
    activeDeals: 3,
    totalValue: '$45M',
    avgDealSize: '$3.8M',
    responseTime: '2.4 hours',
    successRate: '94%'
  };

  const recentActivity = [
    {
      id: 1,
      type: 'deal',
      action: 'New deal initiated',
      description: 'Started acquisition process with TechCorp Solutions',
      timestamp: '2 hours ago',
      status: 'active'
    },
    {
      id: 2,
      type: 'document',
      action: 'Document uploaded',
      description: 'Financial statements Q4 2023 uploaded and analyzed',
      timestamp: '1 day ago',
      status: 'completed'
    },
    {
      id: 3,
      type: 'message',
      action: 'Message sent',
      description: 'Responded to inquiry from Global Manufacturing Inc',
      timestamp: '2 days ago',
      status: 'completed'
    },
    {
      id: 4,
      type: 'deal',
      action: 'Deal completed',
      description: 'Successfully closed acquisition of StartupXYZ',
      timestamp: '1 week ago',
      status: 'completed'
    }
  ];

  const achievements = [
    {
      id: 1,
      title: 'First Deal',
      description: 'Completed your first acquisition',
      icon: CheckCircle,
      earned: true
    },
    {
      id: 2,
      title: 'Quick Responder',
      description: 'Maintain response time under 3 hours',
      icon: Clock,
      earned: true
    },
    {
      id: 3,
      title: 'High Success Rate',
      description: 'Achieve 90%+ deal success rate',
      icon: Star,
      earned: true
    },
    {
      id: 4,
      title: 'Document Master',
      description: 'Upload and analyze 10+ documents',
      icon: FileText,
      earned: false
    }
  ];

  const getActivityIcon = (type) => {
    switch (type) {
      case 'deal':
        return <TrendingUp size={16} />;
      case 'document':
        return <FileText size={16} />;
      case 'message':
        return <MessageSquare size={16} />;
      default:
        return <Activity size={16} />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'success';
      case 'active':
        return 'primary';
      case 'pending':
        return 'warning';
      default:
        return 'muted';
    }
  };

  return (
    <div className="profile">
      <div className="profile-header">
        <div className="profile-info">
          <div className="profile-avatar">
            <Building2 size={48} />
          </div>
          <div className="profile-details">
            <div className="profile-name">
              <h1>{profileData.companyName}</h1>
              {profileData.verified && (
                <span className="verified-badge">
                  <CheckCircle size={16} />
                  Verified
                </span>
              )}
            </div>
            <p className="profile-subtitle">{profileData.industry} • {profileData.location}</p>
            <p className="profile-description">{profileData.description}</p>
          </div>
        </div>
        
        <div className="profile-actions">
          <button 
            className="btn btn-outline"
            onClick={() => setIsEditing(!isEditing)}
          >
            <Edit size={16} />
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </button>
        </div>
      </div>

      <div className="profile-content">
        <div className="profile-grid">
          {/* Company Information */}
          <div className="profile-section">
            <h2>Company Information</h2>
            <div className="info-grid">
              <div className="info-item">
                <Building2 size={20} />
                <div>
                  <label>Company Name</label>
                  <span>{profileData.companyName}</span>
                </div>
              </div>
              
              <div className="info-item">
                <MapPin size={20} />
                <div>
                  <label>Location</label>
                  <span>{profileData.location}</span>
                </div>
              </div>
              
              <div className="info-item">
                <Globe size={20} />
                <div>
                  <label>Website</label>
                  <a href={profileData.website} target="_blank" rel="noopener noreferrer">
                    {profileData.website}
                  </a>
                </div>
              </div>
              
              <div className="info-item">
                <Mail size={20} />
                <div>
                  <label>Email</label>
                  <a href={`mailto:${profileData.email}`}>{profileData.email}</a>
                </div>
              </div>
              
              <div className="info-item">
                <Phone size={20} />
                <div>
                  <label>Phone</label>
                  <a href={`tel:${profileData.phone}`}>{profileData.phone}</a>
                </div>
              </div>
              
              <div className="info-item">
                <Calendar size={20} />
                <div>
                  <label>Founded</label>
                  <span>{profileData.founded}</span>
                </div>
              </div>
              
              <div className="info-item">
                <User size={20} />
                <div>
                  <label>Employees</label>
                  <span>{profileData.employees}</span>
                </div>
              </div>
              
              <div className="info-item">
                <TrendingUp size={20} />
                <div>
                  <label>Annual Revenue</label>
                  <span>{profileData.revenue}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="profile-section">
            <h2>Platform Statistics</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">
                  <CheckCircle size={24} />
                </div>
                <div className="stat-content">
                  <span className="stat-value">{stats.dealsCompleted}</span>
                  <span className="stat-label">Deals Completed</span>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">
                  <TrendingUp size={24} />
                </div>
                <div className="stat-content">
                  <span className="stat-value">{stats.activeDeals}</span>
                  <span className="stat-label">Active Deals</span>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">
                  <DollarSign size={24} />
                </div>
                <div className="stat-content">
                  <span className="stat-value">{stats.totalValue}</span>
                  <span className="stat-label">Total Value</span>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">
                  <Star size={24} />
                </div>
                <div className="stat-content">
                  <span className="stat-value">{stats.successRate}</span>
                  <span className="stat-label">Success Rate</span>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">
                  <Clock size={24} />
                </div>
                <div className="stat-content">
                  <span className="stat-value">{stats.responseTime}</span>
                  <span className="stat-label">Avg Response Time</span>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">
                  <TrendingUp size={24} />
                </div>
                <div className="stat-content">
                  <span className="stat-value">{stats.avgDealSize}</span>
                  <span className="stat-label">Avg Deal Size</span>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="profile-section">
            <h2>Recent Activity</h2>
            <div className="activity-list">
              {recentActivity.map(activity => (
                <div key={activity.id} className="activity-item">
                  <div className="activity-icon">
                    {getActivityIcon(activity.type)}
                  </div>
                  <div className="activity-content">
                    <div className="activity-header">
                      <span className="activity-action">{activity.action}</span>
                      <span className={`activity-status ${getStatusColor(activity.status)}`}>
                        {activity.status}
                      </span>
                    </div>
                    <p className="activity-description">{activity.description}</p>
                    <span className="activity-time">{activity.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="profile-section">
            <h2>Achievements</h2>
            <div className="achievements-grid">
              {achievements.map(achievement => {
                const Icon = achievement.icon;
                return (
                  <div key={achievement.id} className={`achievement-card ${achievement.earned ? 'earned' : 'locked'}`}>
                    <div className="achievement-icon">
                      <Icon size={24} />
                    </div>
                    <div className="achievement-content">
                      <h4>{achievement.title}</h4>
                      <p>{achievement.description}</p>
                    </div>
                    {achievement.earned && (
                      <div className="achievement-badge">
                        <CheckCircle size={16} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
