import React, { useState, useEffect } from 'react';
import './ScrollProgress.css';

const ScrollProgress = ({ progress }) => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className={`scroll-progress-container ${showScrollTop ? 'visible' : ''}`}>
      <svg className="progress-ring" width="60" height="60">
        <circle
          className="progress-ring-circle"
          stroke="rgba(255, 255, 255, 0.2)"
          strokeWidth="3"
          fill="transparent"
          r="26"
          cx="30"
          cy="30"
        />
        <circle
          className="progress-ring-circle-progress"
          stroke="url(#gradient)"
          strokeWidth="3"
          fill="transparent"
          r="26"
          cx="30"
          cy="30"
          style={{
            strokeDasharray: `${2 * Math.PI * 26}`,
            strokeDashoffset: `${2 * Math.PI * 26 * (1 - progress / 100)}`,
          }}
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#667eea" />
            <stop offset="100%" stopColor="#764ba2" />
          </linearGradient>
        </defs>
      </svg>
      <button className="scroll-to-top" onClick={scrollToTop}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M7 14L12 9L17 14"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
};

export default ScrollProgress;