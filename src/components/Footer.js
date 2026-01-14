import React from 'react';

function Footer() {
  return (
    <footer>
      <div className="footer-content">
        <div className="footer-logo">StayNest</div>
        <h2 style={{marginBottom: '15px', color: '#a03ce7'}}>About Us</h2>
        <div className="footer-links">
          <a href="contactus.html">Contact Us</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">FAQ</a>
        </div>
        <div className="copyright">
          © 2025 StayNest. All rights reserved. | Book your perfect stay with us
        </div>
      </div>
    </footer>
  );
}

export default Footer;