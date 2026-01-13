import React, { useEffect, useState } from 'react';
import './Hero.css';

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="hero-section">
      <div className="hero-background">
        <div className="particle-container">
          {[...Array(50)].map((_, i) => (
            <div key={i} className={`particle particle-${i}`}></div>
          ))}
        </div>
        <div 
          className="hero-image-parallax"
          style={{
            transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`
          }}
        >
          <img 
            src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1920" 
            alt="Luxury Spa"
            onLoad={() => setIsVideoLoaded(true)}
            className={isVideoLoaded ? 'loaded' : ''}
          />
        </div>
        <div className="hero-overlay"></div>
      </div>
      
      <div className="hero-content">
        <h1 className="hero-title">
          <span className="title-line-1">Serenity</span>
          <span className="title-line-2">Luxury Spa</span>
        </h1>
        <p className="hero-subtitle">Where tranquility meets transformation</p>
        <div className="hero-buttons">
          <button className="btn-primary">Book Now</button>
          <button className="btn-secondary">Explore Services</button>
        </div>
        <div className="scroll-indicator">
          <div className="mouse">
            <div className="wheel"></div>
          </div>
          <span>Scroll to explore</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;