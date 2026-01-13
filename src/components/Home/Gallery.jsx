import React, { useState, useEffect } from 'react';
import './Gallery.css';

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [galleryItems, setGalleryItems] = useState([]);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(null);

  // Default gallery items with professional descriptions
  const defaultGalleryItems = [
    {
      id: 1,
      type: 'spa',
      url: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800',
      title: 'Tranquil Treatment Rooms',
      description: 'Experience pure bliss in our soundproof sanctuaries'
    },
    {
      id: 2,
      type: 'facility',
      url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800',
      title: 'Infinity Relaxation Pool',
      description: 'Immerse yourself in our heated mineral waters'
    },
    {
      id: 3,
      type: 'treatment',
      url: 'https://images.unsplash.com/photo-1552693673-1bf958298935?w=800',
      title: 'Hot Stone Therapy',
      description: 'Ancient healing meets modern luxury'
    },
    {
      id: 4,
      type: 'spa',
      url: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=800',
      title: 'Aromatherapy Haven',
      description: 'Breathe in serenity with our custom essential oil blends'
    },
    {
      id: 5,
      type: 'facility',
      url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800',
      title: 'Zen Garden Meditation Space',
      description: 'Find your center in our Japanese-inspired garden'
    },
    {
      id: 6,
      type: 'treatment',
      url: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=800',
      title: 'Luxury Facial Suite',
      description: 'Revolutionary skincare in an opulent setting'
    }
  ];

  useEffect(() => {
    // Load gallery from localStorage or use default
    const savedGallery = JSON.parse(localStorage.getItem('spaGallery') || '[]');
    if (savedGallery.length > 0) {
      setGalleryItems(savedGallery);
    } else {
      setGalleryItems(defaultGalleryItems);
    }
  }, []);

  const filteredItems = activeFilter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.type === activeFilter);

  const openLightbox = (item) => {
    setCurrentImage(item);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = 'auto';
  };

  return (
    <section className="gallery-section animate-on-scroll">
      <div className="gallery-container">
        <div className="section-header">
          <span className="section-label">Visual Journey</span>
          <h2 className="section-title">Step Into Our World of Wellness</h2>
          <p className="section-description">
            Where ancient healing traditions blend seamlessly with contemporary elegance. 
            Every corner tells a story of tranquility and transformation.
          </p>
        </div>

        <div className="gallery-filters">
          {['all', 'spa', 'facility', 'treatment'].map(filter => (
            <button
              key={filter}
              className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {filteredItems.map((item, index) => (
            <div 
              key={item.id} 
              className="gallery-item"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => openLightbox(item)}
            >
              <div className="gallery-item-inner">
                <img src={item.url} alt={item.title} />
                <div className="gallery-overlay">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="view-icon">🔍</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {lightboxOpen && (
          <div className="lightbox" onClick={closeLightbox}>
            <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
              <button className="lightbox-close" onClick={closeLightbox}>×</button>
              <img src={currentImage?.url} alt={currentImage?.title} />
              <div className="lightbox-info">
                <h3>{currentImage?.title}</h3>
                <p>{currentImage?.description}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;