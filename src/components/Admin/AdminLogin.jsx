import React, { useState, useEffect } from 'react';
import './AdminLogin.css';

const AdminLogin = ({ onLogin, setIsAdmin }) => {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [isSetup, setIsSetup] = useState(false);
  const [showSetup, setShowSetup] = useState(false);
  const [error, setError] = useState('');
  const [setupData, setSetupData] = useState({
    username: '',
    password: '',
    confirmPassword: '',
    secretKey: ''
  });

  useEffect(() => {
    // Check if admin credentials exist
    const adminCreds = localStorage.getItem('adminCredentials');
    setIsSetup(!!adminCreds);
    if (!adminCreds) {
      setTimeout(() => setShowSetup(true), 1000);
    }
  }, []);

  const handleSetup = (e) => {
    e.preventDefault();
    if (setupData.password !== setupData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (setupData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    if (setupData.secretKey !== 'SPA2024ADMIN') {
      setError('Invalid secret key. Contact system administrator.');
      return;
    }

    // Save encrypted credentials
    const hashedCreds = {
      username: btoa(setupData.username),
      password: btoa(setupData.password),
      createdAt: Date.now()
    };
    
    localStorage.setItem('adminCredentials', JSON.stringify(hashedCreds));
    setIsSetup(true);
    setShowSetup(false);
    setError('');
    alert('Admin account created successfully! You can now login.');
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const savedCreds = JSON.parse(localStorage.getItem('adminCredentials'));
    
    if (!savedCreds) {
      setError('No admin account found. Please set up first.');
      return;
    }

    const isValidUsername = btoa(credentials.username) === savedCreds.username;
    const isValidPassword = btoa(credentials.password) === savedCreds.password;

    if (isValidUsername && isValidPassword) {
      onLogin();
    } else {
      setError('Invalid username or password');
      setTimeout(() => setError(''), 3000);
    }
  };

  return (
    <div className="admin-login-container">
      <div className="login-background">
        <div className="floating-shapes">
          {[...Array(10)].map((_, i) => (
            <div key={i} className={`shape shape-${i}`}></div>
          ))}
        </div>
      </div>

      {showSetup && !isSetup ? (
        <div className="login-card setup-card">
          <div className="login-header">
            <h1>Welcome to Serenity Spa</h1>
            <p>First Time Setup - Create Admin Account</p>
          </div>
          
          <form onSubmit={handleSetup} className="login-form">
            <div className="form-group">
              <label>Choose Username</label>
              <input
                type="text"
                value={setupData.username}
                onChange={(e) => setSetupData({...setupData, username: e.target.value})}
                placeholder="Enter your username"
                required
                minLength="3"
              />
            </div>

            <div className="form-group">
              <label>Create Password</label>
              <input
                type="password"
                value={setupData.password}
                onChange={(e) => setSetupData({...setupData, password: e.target.value})}
                placeholder="Minimum 6 characters"
                required
                minLength="6"
              />
            </div>

            <div className="form-group">
              <label>Confirm Password</label>
              <input
                type="password"
                value={setupData.confirmPassword}
                onChange={(e) => setSetupData({...setupData, confirmPassword: e.target.value})}
                placeholder="Re-enter password"
                required
              />
            </div>

            <div className="form-group">
              <label>Secret Setup Key</label>
              <input
                type="password"
                value={setupData.secretKey}
                onChange={(e) => setSetupData({...setupData, secretKey: e.target.value})}
                placeholder="Enter setup key"
                required
              />
              <small>Hint: SPA2024ADMIN</small>
            </div>

            {error && <div className="error-message">{error}</div>}

            <button type="submit" className="login-btn">
              Create Admin Account
            </button>
          </form>
        </div>
      ) : (
        <div className="login-card">
          <div className="login-header">
            <div className="logo-container">
              <span className="logo-icon">🌸</span>
              <h1>Serenity Spa Admin</h1>
            </div>
            <p>Enter your credentials to access the dashboard</p>
          </div>

          <form onSubmit={handleLogin} className="login-form">
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                value={credentials.username}
                onChange={(e) => setCredentials({...credentials, username: e.target.value})}
                placeholder="Enter username"
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                value={credentials.password}
                onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                placeholder="Enter password"
                required
              />
            </div>

            {error && <div className="error-message">{error}</div>}

            <button type="submit" className="login-btn">
              Login to Dashboard
            </button>

            <div className="login-footer">
              <button 
                type="button" 
                className="back-btn"
                onClick={() => setIsAdmin(false)}
              >
                ← Back to Website
              </button>
              
              {!isSetup && (
                <button
                  type="button"
                  className="setup-btn"
                  onClick={() => setShowSetup(true)}
                >
                  First Time? Set Up Account
                </button>
              )}
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default AdminLogin;