import { useState } from 'react';
import { 
  Settings as SettingsIcon, 
  Bell, 
  Shield, 
  User, 
  Mail, 
  Globe,
  Save,
  ToggleLeft,
  ToggleRight
} from 'lucide-react';
import './Settings.scss';

const Settings = ({ userType }) => {
  const [activeTab, setActiveTab] = useState('profile');
  const [settings, setSettings] = useState({
    notifications: {
      email: true,
      push: true,
      sms: false,
      dealUpdates: true,
      newMatches: true,
      documentReviews: true
    },
    privacy: {
      profileVisibility: 'public',
      showContactInfo: true,
      allowMessages: true,
      showAnalytics: false
    },
    preferences: {
      language: 'English',
      timezone: 'EST',
      currency: 'USD',
      theme: 'light'
    }
  });

  const handleSettingChange = (category, setting, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [setting]: value
      }
    }));
  };

  const handleSave = () => {
    // Handle save logic
    console.log('Settings saved:', settings);
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy', icon: Shield },
    { id: 'preferences', label: 'Preferences', icon: SettingsIcon }
  ];

  return (
    <div className="settings">
      <div className="settings-header">
        <h1>Settings</h1>
        <p>Manage your account preferences and privacy settings</p>
      </div>

      <div className="settings-container">
        <div className="settings-sidebar">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                className={`sidebar-tab ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <Icon size={20} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="settings-content">
          {activeTab === 'profile' && (
            <div className="profile-settings">
              <h2>Profile Settings</h2>
              
              <div className="settings-section">
                <h3>Company Information</h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Company Name</label>
                    <input 
                      type="text" 
                      className="form-input"
                      defaultValue={userType === 'buyer' ? 'Acme Corporation' : 'TechStart Inc'}
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>Industry</label>
                    <select className="form-select">
                      <option>Technology</option>
                      <option>Healthcare</option>
                      <option>Manufacturing</option>
                      <option>Retail</option>
                    </select>
                  </div>
                  
                  <div className="form-group">
                    <label>Location</label>
                    <input 
                      type="text" 
                      className="form-input"
                      defaultValue="San Francisco, CA"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>Website</label>
                    <input 
                      type="url" 
                      className="form-input"
                      defaultValue="https://example.com"
                    />
                  </div>
                </div>
              </div>

              <div className="settings-section">
                <h3>Contact Information</h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Email</label>
                    <input 
                      type="email" 
                      className="form-input"
                      defaultValue="contact@example.com"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>Phone</label>
                    <input 
                      type="tel" 
                      className="form-input"
                      defaultValue="+1 (555) 123-4567"
                    />
                  </div>
                </div>
              </div>

              <div className="settings-section">
                <h3>About</h3>
                <div className="form-group">
                  <label>Company Description</label>
                  <textarea 
                    className="form-input"
                    rows={4}
                    defaultValue="Leading technology company focused on innovative solutions..."
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="notification-settings">
              <h2>Notification Preferences</h2>
              
              <div className="settings-section">
                <h3>Notification Channels</h3>
                <div className="toggle-settings">
                  <div className="toggle-item">
                    <div className="toggle-info">
                      <Mail size={20} />
                      <div>
                        <span className="toggle-label">Email Notifications</span>
                        <span className="toggle-description">Receive notifications via email</span>
                      </div>
                    </div>
                    <button 
                      className={`toggle-btn ${settings.notifications.email ? 'active' : ''}`}
                      onClick={() => handleSettingChange('notifications', 'email', !settings.notifications.email)}
                    >
                      {settings.notifications.email ? <ToggleRight size={20} /> : <ToggleLeft size={20} />}
                    </button>
                  </div>
                  
                  <div className="toggle-item">
                    <div className="toggle-info">
                      <Bell size={20} />
                      <div>
                        <span className="toggle-label">Push Notifications</span>
                        <span className="toggle-description">Receive notifications in browser</span>
                      </div>
                    </div>
                    <button 
                      className={`toggle-btn ${settings.notifications.push ? 'active' : ''}`}
                      onClick={() => handleSettingChange('notifications', 'push', !settings.notifications.push)}
                    >
                      {settings.notifications.push ? <ToggleRight size={20} /> : <ToggleLeft size={20} />}
                    </button>
                  </div>
                  
                  <div className="toggle-item">
                    <div className="toggle-info">
                      <Mail size={20} />
                      <div>
                        <span className="toggle-label">SMS Notifications</span>
                        <span className="toggle-description">Receive notifications via SMS</span>
                      </div>
                    </div>
                    <button 
                      className={`toggle-btn ${settings.notifications.sms ? 'active' : ''}`}
                      onClick={() => handleSettingChange('notifications', 'sms', !settings.notifications.sms)}
                    >
                      {settings.notifications.sms ? <ToggleRight size={20} /> : <ToggleLeft size={20} />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="settings-section">
                <h3>Notification Types</h3>
                <div className="toggle-settings">
                  <div className="toggle-item">
                    <div className="toggle-info">
                      <div>
                        <span className="toggle-label">Deal Updates</span>
                        <span className="toggle-description">Get notified about deal progress</span>
                      </div>
                    </div>
                    <button 
                      className={`toggle-btn ${settings.notifications.dealUpdates ? 'active' : ''}`}
                      onClick={() => handleSettingChange('notifications', 'dealUpdates', !settings.notifications.dealUpdates)}
                    >
                      {settings.notifications.dealUpdates ? <ToggleRight size={20} /> : <ToggleLeft size={20} />}
                    </button>
                  </div>
                  
                  <div className="toggle-item">
                    <div className="toggle-info">
                      <div>
                        <span className="toggle-label">New Matches</span>
                        <span className="toggle-description">Get notified about new potential matches</span>
                      </div>
                    </div>
                    <button 
                      className={`toggle-btn ${settings.notifications.newMatches ? 'active' : ''}`}
                      onClick={() => handleSettingChange('notifications', 'newMatches', !settings.notifications.newMatches)}
                    >
                      {settings.notifications.newMatches ? <ToggleRight size={20} /> : <ToggleLeft size={20} />}
                    </button>
                  </div>
                  
                  <div className="toggle-item">
                    <div className="toggle-info">
                      <div>
                        <span className="toggle-label">Document Reviews</span>
                        <span className="toggle-description">Get notified when documents are reviewed</span>
                      </div>
                    </div>
                    <button 
                      className={`toggle-btn ${settings.notifications.documentReviews ? 'active' : ''}`}
                      onClick={() => handleSettingChange('notifications', 'documentReviews', !settings.notifications.documentReviews)}
                    >
                      {settings.notifications.documentReviews ? <ToggleRight size={20} /> : <ToggleLeft size={20} />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'privacy' && (
            <div className="privacy-settings">
              <h2>Privacy & Security</h2>
              
              <div className="settings-section">
                <h3>Profile Visibility</h3>
                <div className="form-group">
                  <label>Profile Visibility</label>
                  <select 
                    className="form-select"
                    value={settings.privacy.profileVisibility}
                    onChange={(e) => handleSettingChange('privacy', 'profileVisibility', e.target.value)}
                  >
                    <option value="public">Public - Visible to all users</option>
                    <option value="private">Private - Only visible to matches</option>
                    <option value="hidden">Hidden - Not visible to anyone</option>
                  </select>
                </div>
              </div>

              <div className="settings-section">
                <h3>Contact Preferences</h3>
                <div className="toggle-settings">
                  <div className="toggle-item">
                    <div className="toggle-info">
                      <div>
                        <span className="toggle-label">Show Contact Information</span>
                        <span className="toggle-description">Allow others to see your contact details</span>
                      </div>
                    </div>
                    <button 
                      className={`toggle-btn ${settings.privacy.showContactInfo ? 'active' : ''}`}
                      onClick={() => handleSettingChange('privacy', 'showContactInfo', !settings.privacy.showContactInfo)}
                    >
                      {settings.privacy.showContactInfo ? <ToggleRight size={20} /> : <ToggleLeft size={20} />}
                    </button>
                  </div>
                  
                  <div className="toggle-item">
                    <div className="toggle-info">
                      <div>
                        <span className="toggle-label">Allow Direct Messages</span>
                        <span className="toggle-description">Allow other users to send you messages</span>
                      </div>
                    </div>
                    <button 
                      className={`toggle-btn ${settings.privacy.allowMessages ? 'active' : ''}`}
                      onClick={() => handleSettingChange('privacy', 'allowMessages', !settings.privacy.allowMessages)}
                    >
                      {settings.privacy.allowMessages ? <ToggleRight size={20} /> : <ToggleLeft size={20} />}
                    </button>
                  </div>
                  
                  <div className="toggle-item">
                    <div className="toggle-info">
                      <div>
                        <span className="toggle-label">Show Analytics</span>
                        <span className="toggle-description">Share analytics data with the platform</span>
                      </div>
                    </div>
                    <button 
                      className={`toggle-btn ${settings.privacy.showAnalytics ? 'active' : ''}`}
                      onClick={() => handleSettingChange('privacy', 'showAnalytics', !settings.privacy.showAnalytics)}
                    >
                      {settings.privacy.showAnalytics ? <ToggleRight size={20} /> : <ToggleLeft size={20} />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'preferences' && (
            <div className="preference-settings">
              <h2>Preferences</h2>
              
              <div className="settings-section">
                <h3>Display Settings</h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Language</label>
                    <select 
                      className="form-select"
                      value={settings.preferences.language}
                      onChange={(e) => handleSettingChange('preferences', 'language', e.target.value)}
                    >
                      <option>English</option>
                      <option>Spanish</option>
                      <option>French</option>
                      <option>German</option>
                    </select>
                  </div>
                  
                  <div className="form-group">
                    <label>Timezone</label>
                    <select 
                      className="form-select"
                      value={settings.preferences.timezone}
                      onChange={(e) => handleSettingChange('preferences', 'timezone', e.target.value)}
                    >
                      <option>EST</option>
                      <option>CST</option>
                      <option>MST</option>
                      <option>PST</option>
                      <option>UTC</option>
                    </select>
                  </div>
                  
                  <div className="form-group">
                    <label>Currency</label>
                    <select 
                      className="form-select"
                      value={settings.preferences.currency}
                      onChange={(e) => handleSettingChange('preferences', 'currency', e.target.value)}
                    >
                      <option>USD</option>
                      <option>EUR</option>
                      <option>GBP</option>
                      <option>CAD</option>
                    </select>
                  </div>
                  
                  <div className="form-group">
                    <label>Theme</label>
                    <select 
                      className="form-select"
                      value={settings.preferences.theme}
                      onChange={(e) => handleSettingChange('preferences', 'theme', e.target.value)}
                    >
                      <option>Light</option>
                      <option>Dark</option>
                      <option>Auto</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="settings-actions">
            <button className="btn btn-primary" onClick={handleSave}>
              <Save size={16} />
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
