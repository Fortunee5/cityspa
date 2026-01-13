import React, { useState } from 'react';
import './BookingSection.css';

const BookingSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    message: ''
  });

  const [showConfirmation, setShowConfirmation] = useState(false);

  const services = [
    'Massage Therapy',
    'Facial Treatment',
    'Body Wrap',
    'Aromatherapy',
    'Manicure & Pedicure',
    'Hair Treatment'
  ];

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM'
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Save booking to localStorage
    const booking = {
      ...formData,
      id: Date.now(),
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    
    const existingBookings = JSON.parse(localStorage.getItem('spaBookings') || '[]');
    localStorage.setItem('spaBookings', JSON.stringify([...existingBookings, booking]));
    
    setShowConfirmation(true);
    setTimeout(() => setShowConfirmation(false), 5000);
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      date: '',
      time: '',
      message: ''
    });
  };

  return (
    <section className="booking-section animate-on-scroll">
      <div className="booking-container">
        <div className="booking-header">
          <h2 className="booking-title">Book Your Experience</h2>
          <p className="booking-subtitle">Reserve your moment of tranquility</p>
        </div>

        <div className="booking-content">
          <div className="booking-form-container">
            <form onSubmit={handleSubmit} className="booking-form">
              <div className="form-row">
                <div className="form-group">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    required
                    className="form-control"
                  />
                </div>
                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email Address"
                    required
                    className="form-control"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Phone Number"
                    required
                    className="form-control"
                  />
                </div>
                <div className="form-group">
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="form-control"
                  >
                    <option value="">Select Service</option>
                    {services.map(service => (
                      <option key={service} value={service}>{service}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="form-control"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div className="form-group">
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    className="form-control"
                  >
                    <option value="">Select Time</option>
                    {timeSlots.map(time => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Special requests or notes (optional)"
                  rows="4"
                  className="form-control"
                />
              </div>

              <button type="submit" className="booking-submit-btn">
                Confirm Booking
              </button>
            </form>
          </div>

          <div className="booking-info">
            <div className="info-card">
              <h3>Contact Information</h3>
              <div className="info-item">
                <span className="info-icon">📍</span>
                <div>
                  <strong>Address</strong>
                  <p>123 Serenity Lane, Wellness City, WC 12345</p>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">📞</span>
                <div>
                  <strong>Phone</strong>
                  <p>(555) 123-4567</p>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">✉️</span>
                <div>
                  <strong>Email</strong>
                  <p>info@serenityspa.com</p>
                </div>
              </div>
            </div>

            <div className="info-card">
              <h3>Business Hours</h3>
              <div className="hours-list">
                <div className="hours-item">
                  <span>Monday - Friday</span>
                  <span>9:00 AM - 7:00 PM</span>
                </div>
                <div className="hours-item">
                  <span>Saturday</span>
                  <span>9:00 AM - 6:00 PM</span>
                </div>
                <div className="hours-item">
                  <span>Sunday</span>
                  <span>10:00 AM - 5:00 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {showConfirmation && (
          <div className="confirmation-popup">
            <div className="confirmation-content">
              <span className="confirmation-icon">✅</span>
              <h3>Booking Confirmed!</h3>
              <p>We'll send you a confirmation email shortly.</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default BookingSection;