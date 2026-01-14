import React, { useState } from 'react';
import './HotelDetails.css';

function HotelDetails() {
  const [cart, setCart] = useState([]);
  const [showGalleryModal, setShowGalleryModal] = useState(false);
  const [showCartModal, setShowCartModal] = useState(false);

  const rooms = [
    {
      id: 1,
      name: "Deluxe Room",
      price: 8499,
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      description: "Spacious room with a comfortable king-sized bed and modern amenities. Perfect for couples or solo travelers.",
      features: ["2 Adults", "1 King Bed", "Free WiFi", "Breakfast Included"]
    },
    {
      id: 2,
      name: "Executive Suite",
      price: 12999,
      image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      description: "Luxurious suite with separate living area, premium amenities, and stunning city views. Ideal for business travelers.",
      features: ["3 Adults", "1 King Bed + 1 Sofa Bed", "Free WiFi", "Smart TV"]
    },
    {
      id: 3,
      name: "Presidential Suite", 
      price: 24999,
      image: "https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      description: "Our most luxurious offering with expansive space, premium finishes, personalized service, and exclusive amenities.",
      features: ["4 Adults", "2 King Beds", "Jacuzzi", "Butler Service"]
    }
  ];

  const addToCart = (room) => {
    setCart([...cart, room]);
    alert(`${room.name} added to cart!`);
  };

  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  return (
    <div className="hotel-details-page">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="top-bar-content">
          <div>Welcome to StayNest - Book your perfect stay today!</div>
          <div>Contact: support@staynest.com</div>
        </div>
      </div>

      {/* Header */}
      <header>
        <div className="nav-container">
          <div className="logo">Stay<span>Nest</span></div>
          <nav>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="#hotels">Hotels</a></li>
              <li><a href="#account">Account</a></li>
              <li><a href="#blog">Blog</a></li>
              <li className="cart-icon" onClick={() => setShowCartModal(true)}>
                <a href="#cart">Cart <span className="cart-count">{cart.length}</span></a>
              </li>
              <li><a href="#dashboard">Dashboard</a></li>
            </ul>
          </nav>
          <div className="auth-buttons">
            <a href="#login" className="btn btn-login">Login</a>
            <a href="#signup" className="btn btn-signup">Sign Up</a>
          </div>
        </div>
      </header>

      {/* Search Section */}
      <section className="search-section">
        <div className="search-container">
          <h2 className="search-title">Where to?</h2>
          <div className="search-form">
            <div className="form-group">
              <label htmlFor="destination">Destination</label>
              <input type="text" id="destination" defaultValue="Delhi, India (DEL-Indira Gandhi International Airport)" readOnly />
            </div>
            <div className="form-group">
              <label htmlFor="check-in">Check-in</label>
              <input type="date" id="check-in" defaultValue="2023-11-02" />
            </div>
            <div className="form-group">
              <label htmlFor="check-out">Check-out</label>
              <input type="date" id="check-out" defaultValue="2023-11-03" />
            </div>
            <div className="form-group">
              <label htmlFor="travelers">Travellers & Rooms</label>
              <select id="travelers">
                <option>2 travellers, 1 room</option>
                <option>1 traveller, 1 room</option>
                <option>2 travellers, 2 rooms</option>
                <option>3 travellers, 1 room</option>
                <option>3 travellers, 2 rooms</option>
              </select>
            </div>
            <button className="search-btn">Search Hotels</button>
          </div>
        </div>
      </section>

      {/* Hotel Details */}
      <section className="hotel-details">
        <div className="hotel-header">
          <div>
            <h1 className="hotel-title">Luxury Grand Hotel</h1>
            <div className="hotel-location">
              <i className="fas fa-map-marker-alt"></i>
              <span>The Leela Palace New Delhi</span>
            </div>
            <div className="hotel-rating">
              <i className="fas fa-star"></i>
              <span>4.8 (2,417 reviews)</span>
            </div>
          </div>
          <div className="hotel-actions">
            <button className="action-btn">
              <i className="fas fa-share-alt"></i>
              <span>Share</span>
            </button>
            <button className="action-btn">
              <i className="fas fa-heart"></i>
              <span>Save</span>
            </button>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="image-gallery">
          <div className="gallery-main">
            <div className="gallery-img main-img"></div>
            <div className="gallery-img"></div>
            <div className="gallery-img"></div>
            <div className="gallery-img"></div>
            <div className="gallery-img"></div>
          </div>
          <button className="view-more-btn" onClick={() => setShowGalleryModal(true)}>
            <i className="fas fa-images"></i>
            <span>View More Photos</span>
          </button>
        </div>

        {/* Rooms Section */}
        <div className="tab-content">
          <h2>Select a Room</h2>
          <p style={{margin: "1rem 0", color: "#666"}}>Choose from our variety of luxurious rooms and suites</p>

          {rooms.map(room => (
            <div key={room.id} className="room-card">
              <div className="room-img">
                <img src={room.image} alt={room.name} />
              </div>
              <div className="room-details">
                <h3 className="room-title">{room.name}</h3>
                <p>{room.description}</p>
                <div className="room-features">
                  {room.features.map((feature, index) => (
                    <div key={index} className="room-feature">
                      <i className="fas fa-check"></i>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
                <div className="room-price">
                  <div className="price">₹{room.price}</div>
                  <div className="price-period">per night</div>
                  <button 
                    className="select-room-btn" 
                    onClick={() => addToCart(room)}
                  >
                    Select Room
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery Modal */}
      {showGalleryModal && (
        <div className="modal" onClick={() => setShowGalleryModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="close-modal" onClick={() => setShowGalleryModal(false)}>&times;</span>
            <h2 className="modal-title">Hotel Gallery</h2>
            <div className="gallery-grid">
              {/* Add gallery images here if needed */}
              <p>Gallery images would go here...</p>
            </div>
          </div>
        </div>
      )}

      {/* Cart Modal */}
      {showCartModal && (
        <div className="cart-modal">
          <div className="cart-header">
            <h2 className="cart-title">Your Cart</h2>
            <span className="close-cart" onClick={() => setShowCartModal(false)}>&times;</span>
          </div>
          <div className="cart-items">
            {cart.length === 0 ? (
              <div className="empty-cart">
                <i className="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
              </div>
            ) : (
              cart.map((item, index) => (
                <div key={index} className="cart-item">
                  <div className="cart-item-img">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="cart-item-details">
                    <div className="cart-item-title">{item.name}</div>
                    <div className="cart-item-price">₹{item.price}</div>
                  </div>
                  <div className="remove-item" onClick={() => removeFromCart(index)}>
                    <i className="fas fa-times"></i>
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="cart-footer">
            <div className="cart-total">
              <span>Total:</span>
              <span>₹{cart.reduce((total, item) => total + item.price, 0)}</span>
            </div>
            <button className="checkout-btn">Proceed to Checkout</button>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer>
        <div className="footer-container">
          <div className="footer-col">
            <h3>StayNest</h3>
            <p>Book your perfect stay with us. We offer the best hotels and accommodations worldwide.</p>
            <div className="social-links">
              <a href="#facebook"><i className="fab fa-facebook-f"></i></a>
              <a href="#twitter"><i className="fab fa-twitter"></i></a>
              <a href="#instagram"><i className="fab fa-instagram"></i></a>
              <a href="#linkedin"><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>
          <div className="footer-col">
            <h3>Quick Links</h3>
            <a href="/">Home</a>
            <a href="#hotels">Hotels</a>
            <a href="#destinations">Destinations</a>
            <a href="#deals">Deals & Offers</a>
            <a href="#blog">Blog</a>
          </div>
          <div className="footer-col">
            <h3>Support</h3>
            <a href="#about">About Us</a>
            <a href="#contact">Contact Us</a>
            <a href="#faq">FAQs</a>
            <a href="#terms">Terms of Service</a>
            <a href="#privacy">Privacy Policy</a>
          </div>
          <div className="footer-col">
            <h3>Contact Info</h3>
            <p><i className="fas fa-envelope"></i> support@staynest.com</p>
            <p><i className="fas fa-phone"></i> +1 (555) 123-4567</p>
            <p><i className="fas fa-map-marker-alt"></i> 123 Hotel Street, Tourism City</p>
          </div>
        </div>
        <div className="copyright">
          &copy; 2023 StayNest. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default HotelDetails;