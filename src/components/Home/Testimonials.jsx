import React, { useState, useEffect } from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const defaultTestimonials = [
    {
      id: 1,
      name: 'Sarah Mitchell',
      rating: 5,
      text: 'An absolute sanctuary in the heart of the city. The moment I stepped through the doors, I was transported to a world of pure tranquility. The staff\'s attention to detail is unmatched.',
      image: 'https://i.pravatar.cc/150?img=1',
      service: 'Diamond Facial Package'
    },
    {
      id: 2,
      name: 'James Chen',
      rating: 5,
      text: 'I\'ve visited spas around the world, but Serenity stands in a class of its own. The therapeutic massages have genuinely improved my chronic back pain. This is healthcare disguised as luxury.',
      image: 'https://i.pravatar.cc/150?img=3',
      service: 'Deep Tissue Therapy'
    },
    {
      id: 3,
      name: 'Emma Thompson',
      rating: 5,
      text: 'The holistic approach here goes beyond skin deep. My therapist crafted a personalized treatment plan that addressed both my physical and emotional well-being. I leave feeling reborn every time.',
      image: 'https://i.pravatar.cc/150?img=5',
      service: 'Holistic Wellness Journey'
    },
    {
      id: 4,
      name: 'Michael Rodriguez',
      rating: 5,
      text: 'As someone who struggles with stress and anxiety, the meditation sessions combined with aromatherapy have been life-changing. This isn\'t just a spa; it\'s a wellness revolution.',
      image: 'https://i.pravatar.cc/150?img=8',
      service: 'Mindfulness & Aromatherapy'
    },
    {
      id: 5,
      name: 'Victoria Lane',
      rating: 5,
      text: 'The attention to hygiene and safety protocols is exceptional. Every treatment room feels like a private oasis. The organic products they use have transformed my skin completely.',
      image: 'https://i.pravatar.cc/150?img=9',
      service: 'Organic Skin Revival'
    }
  ];

  useEffect(() => {
    // Load testimonials from localStorage or use default
    const savedTestimonials = JSON.parse(localStorage.getItem('spaTestimonials') || '[]');
    if (savedTestimonials.length > 0) {
      setTestimonials(savedTestimonials);
    } else {
      setTestimonials(defaultTestimonials);
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="testimonials-section animate-on-scroll">
      <div className="testimonials-container">
        <div className="section-header">
          <span className="section-label">Client Stories</span>
          <h2 className="section-title">Voices of Transformation</h2>
          <p className="section-description">
            Real experiences from our cherished clients who've discovered their path to wellness with us
          </p>
        </div>

        <div className="testimonials-carousel">
          <button className="carousel-btn prev" onClick={prevSlide}>‹</button>
          
          <div className="testimonials-wrapper">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`testimonial-slide ${index === currentIndex ? 'active' : ''}`}
              >
                <div className="testimonial-content">
                  <div className="quote-icon">"</div>
                  <p className="testimonial-text">{testimonial.text}</p>
                  <div className="testimonial-author">
                    <img src={testimonial.image} alt={testimonial.name} />
                    <div className="author-info">
                      <h4>{testimonial.name}</h4>
                      <p>{testimonial.service}</p>
                      <div className="rating">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <span key={i}>⭐</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <button className="carousel-btn next" onClick={nextSlide}>›</button>
        </div>

        <div className="carousel-dots">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>

        <div className="testimonials-stats">
          <div className="stat">
            <span className="stat-number">15,000+</span>
            <span className="stat-label">Happy Clients</span>
          </div>
          <div className="stat">
            <span className="stat-number">4.9★</span>
            <span className="stat-label">Average Rating</span>
          </div>
          <div className="stat">
            <span className="stat-number">10+</span>
            <span className="stat-label">Years of Excellence</span>
          </div>
          <div className="stat">
            <span className="stat-number">98%</span>
            <span className="stat-label">Client Retention</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;