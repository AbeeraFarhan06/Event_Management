import React, { useState } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import './Register.css';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'attendee',
    companyAddress: '',
    eventType: '',
    ticketType: '',
    numTickets: 1,
  });

  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [ticketId, setTicketId] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/api/users/register', formData);
      localStorage.setItem('token', res.data.token);
      alert('Registration successful!');
      // Simulate ticketId for QR code
      setTicketId(res.data.user.id);
      setPaymentSuccess(true);
      // navigate('/dashboard'); // optionally navigate after QR
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="register-page">
      <div className="register-container">
        <h2 className="register-title">Create Your Account</h2>
        <p className="register-subtitle">Join SmartEvent and manage events easily!</p>

        <form onSubmit={handleSubmit} className="register-form">
          {/* Name / Company */}
          <div className="form-group">
            <label>Full Name / Company Name</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Your name or company"
            />
          </div>

          {/* Email */}
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="you@example.com"
            />
          </div>

          {/* Password */}
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="********"
            />
          </div>

          {/* Role */}
          <div className="form-group">
            <label>Role</label>
            <select name="role" value={formData.role} onChange={handleChange}>
              <option value="attendee">Attendee</option>
              <option value="organizer">Organizer</option>
              <option value="staff">Staff</option>
            </select>
          </div>

          {/* Conditional Organizer Fields */}
          {formData.role === 'organizer' && (
            <>
              <div className="form-group">
                <label>Company Address</label>
                <input
                  name="companyAddress"
                  value={formData.companyAddress}
                  onChange={handleChange}
                  placeholder="Your company address"
                />
              </div>
              <div className="form-group">
                <label>Event Type</label>
                <select
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                >
                  <option value="">Select type</option>
                  <option value="concert">Concert</option>
                  <option value="conference">Conference</option>
                  <option value="workshop">Workshop</option>
                </select>
              </div>
            </>
          )}

          {/* Ticket Options */}
          <div className="form-group">
            <label>Ticket Type</label>
            <select
              name="ticketType"
              value={formData.ticketType}
              onChange={handleChange}
              required
            >
              <option value="">Select ticket</option>
              <option value="earlybird">Early Bird - $50</option>
              <option value="regular">Regular - $75</option>
              <option value="vip">VIP - $150</option>
            </select>
          </div>

          <div className="form-group">
            <label>Number of Tickets</label>
            <input
              type="number"
              name="numTickets"
              value={formData.numTickets}
              onChange={handleChange}
              min="1"
            />
          </div>

          <button type="submit" className="btn-register">Register</button>
        </form>

        {/* QR Code after registration */}
        {paymentSuccess && (
          <div className="qr-section">
            <h3>Registration Successful! Your QR Code:</h3>
            <QRCodeSVG value={JSON.stringify({ email: formData.email, ticketId })} />
          </div>
        )}
      </div>
    </div>
  );
};

export default Register;
