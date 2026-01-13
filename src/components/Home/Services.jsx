import React, { useEffect, useRef } from 'react';
import './Services.css';

const Services = () => {
  const services = [
    {
      id: 1,
      title: 'Massage Therapy',
      description: 'Deep tissue, Swedish, and hot stone massages',
      icon: '💆‍♀️',
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=500',
      price: 'From $120'
    },
    {
      id: 2,
      title: 'Facial Treatments',
      description: 'Rejuvenating facials with premium products',
      icon: '✨',
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=500',
      price: 'From $90'
    },
    {
      id: 3,
      title: 'Body Wraps',
      description: 'Detoxifying and nourishing body treatments',
      icon: '🌿',
      image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=500',
      price: 'From $150'
    },
    {
      id: 4,
      title: 'Aromatherapy',
      description: 'Essential oil treatments for mind and body',
      icon: '🌸',
      image: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=500',
      price: 'From $80'
    }
  ];

  const servicesRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('service-animate-in');
            }, index * 100);
          }
        });
      },
      { threshold: 0.2 }
    );

    const cards = servicesRef.current?.querySelectorAll('.service-card');
    cards?.forEach(card => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="services-section animate-on-scroll" ref={servicesRef}>
      <div className="services-container">
        <div className="section-header">
          <span className="section-label">Our Services</span>
          <h2 className="section-title">Indulge in Luxury</h2>
          <p className="section-description">
            Experience our carefully curated treatments designed to rejuvenate your body and soul
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={service.id} className="service-card" style={{ '--delay': `${index * 0.1}s` }}>
              <div className="service-image-container">
                <img src={service.image} alt={service.title} className="service-image" />
                <div className="service-overlay">
                  <span className="service-icon">{service.icon}</span>
                </div>
              </div>
              <div className="service-content">
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <div className="service-footer">
                  <span className="service-price">{service.price}</span>
                  <button className="service-book-btn">Book Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;