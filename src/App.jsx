import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import './App.scss';

// Components
import Onboarding from './components/Onboarding/Onboarding';
import BuyerProfiles from './components/BuyerProfiles/BuyerProfiles';
import SellerProfiles from './components/SellerProfiles/SellerProfiles';
import AcquisitionProcess from './components/AcquisitionProcess/AcquisitionProcess';
import Navigation from './components/Navigation/Navigation';
import Settings from './components/Settings/Settings';
import Profile from './components/Profile/Profile';

function App() {
  const [userType, setUserType] = useState(null); // 'buyer' or 'seller'
  const [isOnboarded, setIsOnboarded] = useState(false);

  return (
    <Router>
      <div className="app">
        {isOnboarded && <Navigation userType={userType} />}
        
        <main className="main-content">
          <Routes>
            <Route 
              path="/" 
              element={
                !isOnboarded ? (
                  <Onboarding 
                    setUserType={setUserType} 
                    setIsOnboarded={setIsOnboarded} 
                  />
                ) : (
                  <Navigate to="/dashboard" replace />
                )
              } 
            />
            
            <Route 
              path="/dashboard" 
              element={
                isOnboarded ? (
                  <div className="dashboard">
                    <h1>Welcome to Caprae</h1>
                    <p>Your acquisition journey starts here.</p>
                    <div className="dashboard-actions">
                      {userType === 'seller' ? (
                        <div className="action-card">
                          <h3>Browse Buyers</h3>
                          <p>Find qualified buyers interested in your business</p>
                          <a href="/buyers" className="btn btn-primary">Start Browsing</a>
                        </div>
                      ) : (
                        <div className="action-card">
                          <h3>Browse Sellers</h3>
                          <p>Discover businesses available for acquisition</p>
                          <a href="/sellers" className="btn btn-primary">Start Browsing</a>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <Navigate to="/" replace />
                )
              } 
            />
            
            <Route 
              path="/buyers" 
              element={
                isOnboarded && userType === 'seller' ? (
                  <BuyerProfiles />
                ) : (
                  <Navigate to="/dashboard" replace />
                )
              } 
            />
            
            <Route 
              path="/sellers" 
              element={
                isOnboarded && userType === 'buyer' ? (
                  <SellerProfiles />
                ) : (
                  <Navigate to="/dashboard" replace />
                )
              } 
            />
            
            <Route 
              path="/acquisition/:dealId" 
              element={
                isOnboarded ? (
                  <AcquisitionProcess />
                ) : (
                  <Navigate to="/" replace />
                )
              } 
            />
            
            <Route 
              path="/settings" 
              element={
                isOnboarded ? (
                  <Settings userType={userType} />
                ) : (
                  <Navigate to="/" replace />
                )
              } 
            />
            
            <Route 
              path="/profile" 
              element={
                isOnboarded ? (
                  <Profile userType={userType} />
                ) : (
                  <Navigate to="/" replace />
                )
              } 
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
