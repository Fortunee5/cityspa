import React, { useEffect, useState } from 'react';
import Hero from './Hero';
import Services from './Services';
import Gallery from './Gallery';
import Testimonials from './Testimonials';
import BookingSection from '../Booking/BookingSection';
import Navigation from '../Common/Navigation';
import Footer from '../Common/Footer';
import './Home.css';

const Home = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    
    // Intersection Observer for scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className={`home-container ${isLoaded ? 'loaded' : ''}`}>
      <Navigation />
      <Hero />
      <Services />
      <Gallery />
      <Testimonials />
      <BookingSection />
      <Footer />
    </div>
  );
};

export default Home;