



import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login = (props) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Get the stored user from localStorage
    const storedUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (storedUser && storedUser.email === formData.email && storedUser.password === formData.password) {
      // Login successful
      localStorage.setItem('isLoggedIn', 'true');
      
      // Update login state in App.js if prop is provided
      if (props.setIsLoggedIn) {
        props.setIsLoggedIn(true);
      }
      
      navigate('/dashboard'); // Redirect to dashboard after login
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="login-page">
      {/* Top Bar and Header same as SignUp */}
      <div className="top-bar">
        <div className="top-bar-content">
          <div>Welcome to StayNest - Book your perfect stay today!</div>
          <div>Contact: support@staynest.com</div>
        </div>
      </div>

      <header>
        <div className="nav-container">
          <div className="logo">Stay<span>Nest</span></div>
          <nav>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/hotels">Hotels</a></li>
              <li><a href="#">Account</a></li>
              <li><a href="/blog">Blog</a></li>
              <li><a href="#">Cart</a></li>
              <li><a href="/dashboard">Dashboard</a></li>
            </ul>
          </nav>
          <div className="auth-buttons">
            <a href="/login" className="btn btn-login">Login</a>
            <a href="/signup" className="btn btn-signup">Sign Up</a>
          </div>
        </div>
      </header>

      <main className="login-main">
        <div className="login-container">
          <div className="login-header">
            <h1>Log In</h1>
            <p>Welcome back to StayNest</p>
          </div>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email address"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-with-icon">
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn-login-submit">
              Log In
            </button>

            <div className="signup-link">
              Don't have an account? <a href="/signup">Sign Up here</a>
            </div>
          </form>
        </div>
      </main>

      <footer>
        <div className="footer-content">
          <div className="footer-logo">Stay<span>Nest</span></div>
          <h2 style={{marginBottom: '15px', color: '#a03ce7'}}>About Us</h2>
          <div className="footer-links">
            <a href="/contact">Contact</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">FAQ</a>
          </div>
          <div className="copyright">
            © 2025 StayNest. All rights reserved. | Book your perfect stay with us
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Login;