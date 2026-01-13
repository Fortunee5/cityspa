import React, { useState, useEffect } from 'react';
import Home from './components/Home/Home';
import Admin from './components/Admin/Admin';
import AdminLogin from './components/Admin/AdminLogin';
import ScrollProgress from './components/Common/ScrollProgress';
import './styles/App.css';

function App() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Check if admin mode from URL
    const path = window.location.pathname;
    if (path === '/admin') {
      // Check if already authenticated
      const authToken = sessionStorage.getItem('adminAuth');
      if (authToken) {
        const tokenData = JSON.parse(authToken);
        if (tokenData.expiry > Date.now()) {
          setIsAuthenticated(true);
          setIsAdmin(true);
        } else {
          sessionStorage.removeItem('adminAuth');
          setIsAdmin(true);
        }
      } else {
        setIsAdmin(true);
      }
    }
  }, []);

  const handleLogin = () => {
    const authToken = {
      authenticated: true,
      expiry: Date.now() + (3600000 * 2) // 2 hours
    };
    sessionStorage.setItem('adminAuth', JSON.stringify(authToken));
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('adminAuth');
    setIsAuthenticated(false);
    setIsAdmin(false);
    window.location.pathname = '/';
  };

  return (
    <div className="app">
      {isAdmin ? (
        isAuthenticated ? (
          <Admin setIsAdmin={setIsAdmin} handleLogout={handleLogout} />
        ) : (
          <AdminLogin onLogin={handleLogin} setIsAdmin={setIsAdmin} />
        )
      ) : (
        <Home />
      )}
      {!isAdmin && <ScrollProgress progress={scrollProgress} />}
    </div>
  );
}

export default App;