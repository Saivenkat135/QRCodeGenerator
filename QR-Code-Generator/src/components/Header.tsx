import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Header.css';

const Header: React.FC = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/qr');
  };

  return (
    <header className="header">
      <div className="header-bg-effects">
        <div className="floating-orb orb-1"></div>
        <div className="floating-orb orb-2"></div>
        <div className="floating-orb orb-3"></div>
        <div className="floating-orb orb-4"></div>
      </div>
      
      <div className="header-container">
        <div className="header-content">
          <div className="header-icon">
            <div className="qr-icon">
              <div className="qr-square"></div>
              <div className="qr-square"></div>
              <div className="qr-square"></div>
              <div className="qr-square"></div>
            </div>
          </div>
          
          <h1 className="header-title">
            <span className="title-gradient">QR Code</span>
            <span className="title-accent">Generator</span>
          </h1>
          
          <div className="header-subtitle">
            <span className="subtitle-icon">⚡</span>
            <p className="subtitle-text">Create stunning QR codes instantly</p>
            <span className="subtitle-icon sparkle">✨</span>
          </div>
          
          <div className="header-divider"></div>
          
          <div className="header-cta">
            <button 
              className="get-started-btn"
              onClick={handleGetStarted}
            >
              <span className="btn-text">Get Started</span>
              <span className="btn-icon">🚀</span>
            </button>
            
            <p className="cta-subtext">
              No registration required • Free to use • Instant results
            </p>
          </div>
        </div>
      </div>
      
      <div className="header-wave">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" fill="rgba(255,255,255,0.1)"/>
        </svg>
      </div>
    </header>
  );
};

export default Header;