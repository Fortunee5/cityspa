import React, { useState, useEffect } from 'react';
import './Admin.css';

const Admin = ({ setIsAdmin, handleLogout }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [gallery, setGallery] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [services, setServices] = useState([]);
  const [uploadPreview, setUploadPreview] = useState(null);
  const [stats, setStats] = useState({
    totalBookings: 0,
    pendingBookings: 0,
    completedBookings: 0,
    totalRevenue: 0
  });

  // Default services
  const defaultServices = [
    {
      id: 1,
      title: 'Swedish Massage',
      description: 'Relaxing full-body massage with essential oils',
      price: 120,
      duration: '60 min',
      category: 'Massage',
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=500'
    },
    {
      id: 2,
      title: 'Diamond Facial',
      description: 'Luxury facial treatment with diamond-infused products',
      price: 150,
      duration: '90 min',
      category: 'Facial',
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=500'
    },
    {
      id: 3,
      title: 'Hot Stone Therapy',
      description: 'Therapeutic massage using heated volcanic stones',
      price: 140,
      duration: '75 min',
      category: 'Massage',
      image: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=500'
    },
    {
      id: 4,
      title: 'Body Detox Wrap',
      description: 'Full-body detoxification and skin rejuvenation treatment',
      price: 180,
      duration: '120 min',
      category: 'Body Treatment',
      image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=500'
    }
  ];

  useEffect(() => {
    // Load data from localStorage
    loadData();
  }, []);

  const loadData = () => {
    const savedGallery = JSON.parse(localStorage.getItem('spaGallery') || '[]');
    const savedTestimonials = JSON.parse(localStorage.getItem('spaTestimonials') || '[]');
    const savedBookings = JSON.parse(localStorage.getItem('spaBookings') || '[]');
    const savedServices = JSON.parse(localStorage.getItem('spaServices') || '[]');
    
    setGallery(savedGallery);
    setTestimonials(savedTestimonials);
    setBookings(savedBookings);
    setServices(savedServices.length > 0 ? savedServices : defaultServices);

    // Calculate stats
    calculateStats(savedBookings);
  };

  const calculateStats = (bookingData) => {
    const total = bookingData.length;
    const pending = bookingData.filter(b => b.status === 'pending').length;
    const completed = bookingData.filter(b => b.status === 'completed').length;
    const revenue = bookingData
      .filter(b => b.status === 'completed')
      .reduce((sum, b) => sum + (b.price || 120), 0);

    setStats({
      totalBookings: total,
      pendingBookings: pending,
      completedBookings: completed,
      totalRevenue: revenue
    });
  };

  const handleFileUpload = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newItem = {
          id: Date.now(),
          type: file.type.startsWith('video') ? 'video' : 'image',
          url: reader.result,
          name: file.name,
          date: new Date().toISOString(),
          size: (file.size / 1024).toFixed(2) + ' KB',
          category: type
        };
        
        if (type === 'gallery') {
          const updatedGallery = [...gallery, newItem];
          setGallery(updatedGallery);
          localStorage.setItem('spaGallery', JSON.stringify(updatedGallery));
        }
        
        setUploadPreview(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTestimonialSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newTestimonial = {
      id: Date.now(),
      name: formData.get('name'),
      rating: parseInt(formData.get('rating')),
      text: formData.get('text'),
      service: formData.get('service'),
      date: new Date().toISOString(),
      image: 'https://i.pravatar.cc/150?img=' + Math.floor(Math.random() * 70)
    };
    
    const updatedTestimonials = [...testimonials, newTestimonial];
    setTestimonials(updatedTestimonials);
    localStorage.setItem('spaTestimonials', JSON.stringify(updatedTestimonials));
    e.target.reset();
    alert('Testimonial added successfully!');
  };

  const handleServiceSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newService = {
      id: Date.now(),
      title: formData.get('title'),
      description: formData.get('description'),
      price: parseInt(formData.get('price')),
      duration: formData.get('duration'),
      category: formData.get('category'),
      image: formData.get('image') || 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=500'
    };
    
    const updatedServices = [...services, newService];
    setServices(updatedServices);
    localStorage.setItem('spaServices', JSON.stringify(updatedServices));
    e.target.reset();
    alert('Service added successfully!');
  };

  const deleteItem = (id, type) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;

    if (type === 'gallery') {
      const updated = gallery.filter(item => item.id !== id);
      setGallery(updated);
      localStorage.setItem('spaGallery', JSON.stringify(updated));
    } else if (type === 'testimonial') {
      const updated = testimonials.filter(item => item.id !== id);
      setTestimonials(updated);
      localStorage.setItem('spaTestimonials', JSON.stringify(updated));
    } else if (type === 'service') {
      const updated = services.filter(item => item.id !== id);
      setServices(updated);
      localStorage.setItem('spaServices', JSON.stringify(updated));
    } else if (type === 'booking') {
      const updated = bookings.filter(item => item.id !== id);
      setBookings(updated);
      localStorage.setItem('spaBookings', JSON.stringify(updated));
      calculateStats(updated);
    }
  };

  const updateBookingStatus = (id, status) => {
    const updated = bookings.map(booking => 
      booking.id === id ? { ...booking, status } : booking
    );
    setBookings(updated);
    localStorage.setItem('spaBookings', JSON.stringify(updated));
    calculateStats(updated);
  };

  const exportData = (type) => {
    let data, filename;
    
    switch(type) {
      case 'bookings':
        data = bookings;
        filename = 'bookings.json';
        break;
      case 'testimonials':
        data = testimonials;
        filename = 'testimonials.json';
        break;
      default:
        return;
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
  };

  const clearAllData = () => {
    if (window.confirm('WARNING: This will delete all data. Are you absolutely sure?')) {
      if (window.confirm('This action cannot be undone. Please confirm again.')) {
        localStorage.clear();
        loadData();
        alert('All data has been cleared.');
      }
    }
  };

  return (
    <div className="admin-container">
      <div className="admin-sidebar">
        <div className="admin-logo">
          <h2>🌸 Admin Panel</h2>
          <span className="welcome-text">Welcome, Administrator</span>
        </div>
        
        <nav className="admin-nav">
          <button
            className={`admin-nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            📊 Dashboard
          </button>
          <button
            className={`admin-nav-btn ${activeTab === 'bookings' ? 'active' : ''}`}
            onClick={() => setActiveTab('bookings')}
          >
            📅 Bookings
            {stats.pendingBookings > 0 && (
              <span className="badge">{stats.pendingBookings}</span>
            )}
          </button>
          <button
            className={`admin-nav-btn ${activeTab === 'services' ? 'active' : ''}`}
            onClick={() => setActiveTab('services')}
          >
            💆‍♀️ Services
          </button>
          <button
            className={`admin-nav-btn ${activeTab === 'gallery' ? 'active' : ''}`}
            onClick={() => setActiveTab('gallery')}
          >
            🖼️ Gallery
          </button>
          <button
            className={`admin-nav-btn ${activeTab === 'testimonials' ? 'active' : ''}`}
            onClick={() => setActiveTab('testimonials')}
          >
            💬 Testimonials
          </button>
          <button
            className={`admin-nav-btn ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            ⚙️ Settings
          </button>
        </nav>
        
        <div className="admin-footer-btns">
          <button className="admin-exit-btn" onClick={() => setIsAdmin(false)}>
            ← Back to Site
          </button>
          <button className="admin-logout-btn" onClick={handleLogout}>
            🔓 Logout
          </button>
        </div>
      </div>

      <div className="admin-main">
        {activeTab === 'dashboard' && (
          <div className="dashboard-content">
            <div className="admin-header">
              <h1>Dashboard Overview</h1>
              <p className="date">Today is {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</p>
            </div>

            <div className="stats-grid">
              <div className="stat-card primary">
                <div className="stat-icon">📅</div>
                <div className="stat-info">
                  <span className="stat-number">{stats.totalBookings}</span>
                  <span className="stat-label">Total Bookings</span>
                </div>
              </div>
              
              <div className="stat-card warning">
                <div className="stat-icon">⏰</div>
                <div className="stat-info">
                  <span className="stat-number">{stats.pendingBookings}</span>
                  <span className="stat-label">Pending</span>
                </div>
              </div>
              
              <div className="stat-card success">
                <div className="stat-icon">✅</div>
                <div className="stat-info">
                  <span className="stat-number">{stats.completedBookings}</span>
                  <span className="stat-label">Completed</span>
                </div>
              </div>
              
              <div className="stat-card info">
                <div className="stat-icon">💰</div>
                <div className="stat-info">
                  <span className="stat-number">${stats.totalRevenue}</span>
                  <span className="stat-label">Revenue</span>
                </div>
              </div>
            </div>

            <div className="quick-actions">
              <h2>Quick Actions</h2>
              <div className="action-buttons">
                <button onClick={() => setActiveTab('bookings')} className="action-btn">
                  View Bookings
                </button>
                <button onClick={() => setActiveTab('services')} className="action-btn">
                  Manage Services
                </button>
                <button onClick={() => exportData('bookings')} className="action-btn">
                  Export Data
                </button>
              </div>
            </div>

            <div className="recent-activity">
              <h2>Recent Bookings</h2>
              <div className="activity-list">
                {bookings.slice(0, 5).map(booking => (
                  <div key={booking.id} className="activity-item">
                    <div className="activity-info">
                      <strong>{booking.name}</strong>
                      <span>{booking.service}</span>
                    </div>
                    <div className="activity-meta">
                      <span className={`status status-${booking.status}`}>
                        {booking.status}
                      </span>
                      <span className="time">{booking.date}</span>
                    </div>
                  </div>
                ))}
                {bookings.length === 0 && (
                  <p className="no-data">No bookings yet</p>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'bookings' && (
          <div className="bookings-admin">
            <div className="admin-header">
              <h1>Booking Management</h1>
              <button onClick={() => exportData('bookings')} className="export-btn">
                📥 Export Bookings
              </button>
            </div>
            
            <div className="bookings-table">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Customer</th>
                    <th>Contact</th>
                    <th>Service</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((booking) => (
                    <tr key={booking.id}>
                      <td>#{booking.id}</td>
                      <td>
                        <div className="customer-info">
                          <strong>{booking.name}</strong>
                          <small>{booking.email}</small>
                        </div>
                      </td>
                      <td>{booking.phone}</td>
                      <td>{booking.service}</td>
                      <td>{booking.date}</td>
                      <td>{booking.time}</td>
                      <td>
                        <span className={`status status-${booking.status || 'pending'}`}>
                          {booking.status || 'pending'}
                        </span>
                      </td>
                      <td>
                        <div className="table-actions">
                          <select
                            onChange={(e) => updateBookingStatus(booking.id, e.target.value)}
                            value={booking.status || 'pending'}
                            className="status-select"
                          >
                            <option value="pending">Pending</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                          <button
                            className="delete-btn-small"
                            onClick={() => deleteItem(booking.id, 'booking')}
                          >
                            🗑️
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {bookings.length === 0 && (
                <div className="no-data">
                  <p>No bookings yet. Bookings made on the website will appear here.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'services' && (
          <div className="services-admin">
            <div className="admin-header">
              <h1>Services Management</h1>
            </div>

            <div className="service-form-container">
              <h2>Add New Service</h2>
              <form onSubmit={handleServiceSubmit} className="service-form">
                <div className="form-row">
                  <input
                    type="text"
                    name="title"
                    placeholder="Service Name"
                    required
                    className="form-input"
                  />
                  <select name="category" required className="form-input">
                    <option value="">Select Category</option>
                    <option value="Massage">Massage</option>
                    <option value="Facial">Facial</option>
                    <option value="Body Treatment">Body Treatment</option>
                    <option value="Aromatherapy">Aromatherapy</option>
                    <option value="Hair">Hair Treatment</option>
                    <option value="Nails">Nails</option>
                  </select>
                </div>
                <div className="form-row">
                  <input
                    type="number"
                    name="price"
                    placeholder="Price ($)"
                    required
                    min="0"
                    className="form-input"
                  />
                  <input
                    type="text"
                    name="duration"
                    placeholder="Duration (e.g., 60 min)"
                    required
                    className="form-input"
                  />
                </div>
                <textarea
                  name="description"
                  placeholder="Service Description"
                  required
                  className="form-input"
                  rows="3"
                />
                <input
                  type="url"
                  name="image"
                  placeholder="Image URL (optional)"
                  className="form-input"
                />
                <button type="submit" className="submit-btn">Add Service</button>
              </form>
            </div>

            <div className="services-list">
              <h2>Current Services</h2>
              <div className="services-grid">
                {services.map(service => (
                  <div key={service.id} className="service-card-admin">
                    <img src={service.image} alt={service.title} />
                    <div className="service-details">
                      <h3>{service.title}</h3>
                      <span className="service-category">{service.category}</span>
                      <p>{service.description}</p>
                      <div className="service-meta">
                        <span className="price">${service.price}</span>
                        <span className="duration">{service.duration}</span>
                      </div>
                      <button
                        className="delete-btn"
                        onClick={() => deleteItem(service.id, 'service')}
                      >
                        Delete Service
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'gallery' && (
          <div className="gallery-admin">
            <div className="admin-header">
              <h1>Gallery Management</h1>
            </div>

            <div className="upload-section">
              <h2>Upload Media</h2>
              <div className="upload-area">
                <label htmlFor="gallery-upload" className="upload-label">
                  <div className="upload-icon">📸</div>
                  <span>Click to upload images or videos</span>
                  <small>Supported formats: JPG, PNG, MP4 (Max 10MB)</small>
                  <input
                    type="file"
                    id="gallery-upload"
                    accept="image/*,video/*"
                    onChange={(e) => handleFileUpload(e, 'gallery')}
                    hidden
                  />
                </label>
              </div>
            </div>

            <div className="gallery-grid">
              <h2>Current Gallery ({gallery.length} items)</h2>
              <div className="gallery-items">
                {gallery.map((item) => (
                  <div key={item.id} className="gallery-item-admin">
                    {item.type === 'video' ? (
                      <video src={item.url} className="gallery-media" controls />
                    ) : (
                      <img src={item.url} alt={item.name} className="gallery-media" />
                    )}
                    <div className="gallery-item-overlay">
                      <div className="item-info">
                        <span className="item-name">{item.name}</span>
                        <span className="item-size">{item.size}</span>
                      </div>
                      <button
                        className="delete-btn"
                        onClick={() => deleteItem(item.id, 'gallery')}
                      >
                        ❌ Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              {gallery.length === 0 && (
                <div className="no-data">
                  <p>No gallery items yet. Upload images or videos to showcase your spa.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'testimonials' && (
          <div className="testimonials-admin">
            <div className="admin-header">
              <h1>Testimonials Management</h1>
            </div>

            <div className="testimonial-form-container">
              <h2>Add New Testimonial</h2>
              <form onSubmit={handleTestimonialSubmit} className="testimonial-form">
                <div className="form-row">
                  <input
                    type="text"
                    name="name"
                    placeholder="Customer Name"
                    required
                    className="form-input"
                  />
                  <input
                    type="text"
                    name="service"
                    placeholder="Service Used"
                    required
                    className="form-input"
                  />
                </div>
                <select name="rating" required className="form-input">
                  <option value="">Select Rating</option>
                  <option value="5">⭐⭐⭐⭐⭐ 5 Stars - Excellent</option>
                  <option value="4">⭐⭐⭐⭐ 4 Stars - Good</option>
                  <option value="3">⭐⭐⭐ 3 Stars - Average</option>
                  <option value="2">⭐⭐ 2 Stars - Poor</option>
                  <option value="1">⭐ 1 Star - Very Poor</option>
                </select>
                <textarea
                  name="text"
                  placeholder="Customer Review"
                  required
                  className="form-input"
                  rows="4"
                />
                <button type="submit" className="submit-btn">Add Testimonial</button>
              </form>
            </div>

            <div className="testimonials-list">
              <h2>Current Testimonials ({testimonials.length})</h2>
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="testimonial-card-admin">
                  <img src={testimonial.image} alt={testimonial.name} />
                  <div className="testimonial-content">
                    <div className="testimonial-header">
                      <div>
                        <h4>{testimonial.name}</h4>
                        <span className="service-name">{testimonial.service}</span>
                      </div>
                      <div className="stars">
                        {'⭐'.repeat(testimonial.rating)}
                      </div>
                    </div>
                    <p>{testimonial.text}</p>
                    <div className="testimonial-footer">
                      <span className="date">
                        {new Date(testimonial.date).toLocaleDateString()}
                      </span>
                      <button
                        className="delete-btn-small"
                        onClick={() => deleteItem(testimonial.id, 'testimonial')}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {testimonials.length === 0 && (
                <div className="no-data">
                  <p>No testimonials yet. Add customer reviews to build trust.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="settings-admin">
            <div className="admin-header">
              <h1>Settings</h1>
            </div>

            <div className="settings-sections">
              <div className="settings-section">
                <h2>Business Information</h2>
                <div className="info-display">
                  <div className="info-row">
                    <label>Business Name:</label>
                    <span>Serenity Spa</span>
                  </div>
                  <div className="info-row">
                    <label>Address:</label>
                    <span>123 Serenity Lane, Wellness City, WC 12345</span>
                  </div>
                  <div className="info-row">
                    <label>Phone:</label>
                    <span>(555) 123-4567</span>
                  </div>
                  <div className="info-row">
                    <label>Email:</label>
                    <span>info@serenityspa.com</span>
                  </div>
                </div>
              </div>

              <div className="settings-section">
                <h2>Data Management</h2>
                <div className="data-actions">
                  <button 
                    onClick={() => exportData('bookings')} 
                    className="settings-btn export"
                  >
                    📥 Export All Bookings
                  </button>
                  <button 
                    onClick={() => exportData('testimonials')} 
                    className="settings-btn export"
                  >
                    📥 Export All Testimonials
                  </button>
                  <button 
                    onClick={clearAllData} 
                    className="settings-btn danger"
                  >
                    ⚠️ Clear All Data
                  </button>
                </div>
              </div>

              <div className="settings-section">
                <h2>System Information</h2>
                <div className="system-info">
                  <div className="info-row">
                    <label>Version:</label>
                    <span>1.0.0</span>
                  </div>
                  <div className="info-row">
                    <label>Last Login:</label>
                    <span>{new Date().toLocaleString()}</span>
                  </div>
                  <div className="info-row">
                    <label>Storage Used:</label>
                    <span>{(JSON.stringify(localStorage).length / 1024).toFixed(2)} KB</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;