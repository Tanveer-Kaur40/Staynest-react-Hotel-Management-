import React from 'react';

function PopularDestinations() {
  return (
    <div>
      <h2 className="heading">Popular Destinations</h2>
      <p className="child">We have selected some best locations around the world for you.</p>
      <br />
      <div className="grid">
        <div className="card">
          <a href="#">
            <img src="/mumbai.jpg" alt="Mumbai" />
          </a>
          <div className="info">
            <h3>Mumbai</h3>
            <p>The City of Dreams</p>
          </div>
        </div>
        <div className="card">
          <a href="manali.html">
            <img src="/manali.jpg" alt="Manali" />
            <div className="info">
              <h3>Manali</h3>
              <p>Panoramic views of snow-laden mountains and dense deodar trees</p>
            </div>
          </a>
        </div>
        <div className="card">
          <img src="/mysore.jpg" alt="Mysore" />
          <div className="info">
            <h3>Mysore</h3>
            <p>The royal city with grand palaces and heritage sites</p>
          </div>
        </div>
        <div className="card">
          <img src="/hyderabad.jpg" alt="Maldives" />
          <div className="info">
            <h3>Hyderabad</h3>
            <p>The glorious city of Nizams known for radiant pearls</p>
          </div>
        </div>
        <div className="card">
          <img src="/bengaluru.jpg" alt="Bengaluru" />
          <div className="info">
            <h3>Bengaluru</h3>
            <p>Technology hub of India</p>
          </div>
        </div>
        <div className="card">
          <a href="udaipur.html">
            <img src="/udaipur.jpg" alt="Udaipur" />
            <div className="info">
              <h3>Udaipur</h3>
              <p>Crowned as India's most romantic city</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}

export default PopularDestinations;