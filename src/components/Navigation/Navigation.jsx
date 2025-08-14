import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  Search, 
  MessageSquare, 
  Bell, 
  Settings, 
  User, 
  LogOut,
  Building2,
  Users,
  TrendingUp,
  FileText
} from 'lucide-react';
import './Navigation.scss';

const Navigation = ({ userType }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, message: 'New buyer match available', time: '2 min ago', unread: true },
    { id: 2, message: 'Document review completed', time: '1 hour ago', unread: true },
    { id: 3, message: 'Deal status updated', time: '3 hours ago', unread: false }
  ]);
  const location = useLocation();
  
  // Refs for click-outside detection
  const profileRef = useRef(null);
  const notificationRef = useRef(null);

  const navItems = [
    { path: '/dashboard', icon: Home, label: 'Dashboard' },
    { 
      path: userType === 'seller' ? '/buyers' : '/sellers', 
      icon: Search, 
      label: userType === 'seller' ? 'Browse Buyers' : 'Browse Sellers' 
    },
    { path: '/deals', icon: TrendingUp, label: 'Active Deals' },
    { path: '/documents', icon: FileText, label: 'Documents' },
    { path: '/messages', icon: MessageSquare, label: 'Messages' }
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  // Handle click outside to close dropdowns
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setIsNotificationOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleNotificationClick = (notificationId) => {
    setNotifications(prev => 
      prev.map(n => 
        n.id === notificationId ? { ...n, unread: false } : n
      )
    );
  };

  const handleLogout = () => {
    // Handle logout logic
    window.location.reload();
  };

  const toggleNotifications = () => {
    setIsNotificationOpen(!isNotificationOpen);
    setIsProfileOpen(false); // Close profile dropdown when opening notifications
  };

  const toggleProfile = () => {
    setIsProfileOpen(!isProfileOpen);
    setIsNotificationOpen(false); // Close notifications when opening profile
  };

  return (
    <nav className="navigation">
      <div className="nav-container">
        {/* Logo */}
        <div className="nav-logo">
          <Link to="/dashboard">
            <Building2 size={28} />
            <span>Caprae</span>
          </Link>
        </div>

        {/* Main Navigation */}
        <div className="nav-menu">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-item ${isActive ? 'active' : ''}`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Right Side Actions */}
        <div className="nav-actions">
          {/* Notifications */}
          <div className="notification-dropdown" ref={notificationRef}>
            <button 
              className="nav-action-btn"
              onClick={toggleNotifications}
            >
              <Bell size={18} />
              {unreadCount > 0 && (
                <span className="notification-badge">{unreadCount}</span>
              )}
            </button>
            
            {isNotificationOpen && (
              <div className="notification-panel">
                <div className="notification-header">
                  <h3>Notifications</h3>
                  {unreadCount > 0 && (
                    <button 
                      className="btn btn-ghost btn-sm"
                      onClick={() => setNotifications(prev => prev.map(n => ({ ...n, unread: false })))}
                    >
                      Mark all read
                    </button>
                  )}
                </div>
                
                <div className="notification-list">
                  {notifications.length > 0 ? (
                    notifications.map(notification => (
                      <div 
                        key={notification.id}
                        className={`notification-item ${notification.unread ? 'unread' : ''}`}
                        onClick={() => handleNotificationClick(notification.id)}
                      >
                        <div className="notification-content">
                          <p>{notification.message}</p>
                          <span className="notification-time">{notification.time}</span>
                        </div>
                        {notification.unread && <div className="unread-dot"></div>}
                      </div>
                    ))
                  ) : (
                    <div className="no-notifications">
                      <p>No notifications</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Profile Dropdown */}
          <div className="profile-dropdown" ref={profileRef}>
            <button 
              className="nav-action-btn profile-btn"
              onClick={toggleProfile}
            >
              <div className="profile-avatar">
                <User size={14} />
              </div>
              <span className="profile-name">
                {userType === 'buyer' ? 'Acme Corp' : 'TechStart Inc'}
              </span>
            </button>
            
            {isProfileOpen && (
              <div className="profile-panel">
                <div className="profile-header">
                  <div className="profile-info">
                    <div className="profile-avatar-large">
                      <User size={20} />
                    </div>
                    <div>
                      <h4>{userType === 'buyer' ? 'Acme Corporation' : 'TechStart Inc'}</h4>
                      <p className="text-muted">{userType === 'buyer' ? 'Business Buyer' : 'Business Seller'}</p>
                    </div>
                  </div>
                </div>
                
                <div className="profile-menu">
                  <Link to="/profile" className="profile-menu-item">
                    <User size={16} />
                    <span>Profile</span>
                  </Link>
                  
                  <Link to="/settings" className="profile-menu-item">
                    <Settings size={16} />
                    <span>Settings</span>
                  </Link>
                  
                  <div className="profile-menu-divider"></div>
                  
                  <button className="profile-menu-item" onClick={handleLogout}>
                    <LogOut size={16} />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
