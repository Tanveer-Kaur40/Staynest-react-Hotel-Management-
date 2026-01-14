import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Hotels.css';

const Hotels = () => {
  const navigate = useNavigate();
  const [selectedCity, setSelectedCity] = useState('');
  const [hotels, setHotels] = useState([]);
  const [filteredHotels, setFilteredHotels] = useState([]);
  
  // Sample hotel data
  const hotelData = [
    {
      id: 1,
      name: "Taj Mahal Palace",
      city: "Mumbai",
      price: 15000,
      rating: 4.8,
      image: "https://upload.wikimedia.org/wikipedia/commons/4/4d/Taj_Mahal_Palace_Hotel%2C_Mumbai%2C_India.jpg",
      description: "Luxury heritage hotel with sea views and premium amenities",
      amenities: ["Free WiFi", "Swimming Pool", "Spa", "Restaurant", "Air Conditioning"],
      roomTypes: [
        { type: "Deluxe Room", price: 15000, capacity: 2 },
        { type: "Executive Suite", price: 25000, capacity: 3 },
        { type: "Presidential Suite", price: 50000, capacity: 4 }
      ]
    },
    {
      id: 2,
      name: "Regenta Hotel",
      city: "Jaipur",
      price: 5000,
      rating: 4.2,
      image: "https://s7ap1.scene7.com/is/image/incredibleindia/hawa-mahal-jaipur-rajasthan-city-1-hero?qlt=82&ts=1742200253577",
      description: "Elegant hotel near Hawa Mahal with traditional Rajasthani architecture",
      amenities: ["Free WiFi", "Restaurant", "Room Service", "Parking"],
      roomTypes: [
        { type: "Standard Room", price: 5000, capacity: 2 },
        { type: "Deluxe Room", price: 7000, capacity: 2 },
        { type: "Family Suite", price: 12000, capacity: 4 }
      ]
    },
    {
      id: 3,
      name: "Hotel Willow Banks",
      city: "Manali",
      price: 8000,
      rating: 4.5,
      image: "https://tse3.mm.bing.net/th/id/OIP.J8rZYXFyA4zXNJ91yA9CWQHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
      description: "Peaceful mountain stay with scenic views and adventure activities",
      amenities: ["Free WiFi", "Mountain View", "Hot Tub", "Restaurant", "Adventure Tours"],
      roomTypes: [
        { type: "Mountain View Room", price: 8000, capacity: 2 },
        { type: "Cottage", price: 12000, capacity: 3 },
        { type: "Luxury Suite", price: 18000, capacity: 4 }
      ]
    },
    {
      id: 4,
      name: "JW Marriott",
      city: "Mumbai",
      price: 12000,
      rating: 4.7,
      image: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/65119080.jpg?k=aa3d3f7e25b97d0da10a6c93be68b61fe1b67e3167e9c06839150f8714598062&o=&hp=1",
      description: "5-star luxury hotel with world-class amenities and service",
      amenities: ["Free WiFi", "Swimming Pool", "Spa", "Gym", "Multiple Restaurants", "Bar"],
      roomTypes: [
        { type: "Superior Room", price: 12000, capacity: 2 },
        { type: "Executive Room", price: 18000, capacity: 2 },
        { type: "Marriott Suite", price: 30000, capacity: 3 }
      ]
    },
    {
      id: 5,
      name: "ITC Grand",
      city: "Delhi",
      price: 9000,
      rating: 4.6,
      image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0d/4f/ce/82/itc-grand-bharat-a.jpg?w=1200&h=-1&s=1",
      description: "Luxury business hotel with modern amenities and central location",
      amenities: ["Free WiFi", "Business Center", "Swimming Pool", "Spa", "Fitness Center"],
      roomTypes: [
        { type: "Executive Room", price: 9000, capacity: 2 },
        { type: "Deluxe Suite", price: 15000, capacity: 3 },
        { type: "Presidential Suite", price: 35000, capacity: 4 }
      ]
    },
    {
      id: 6,
      name: "Leela Palace",
      city: "Delhi",
      price: 6000,
      rating: 4.4,
      image: "https://www.oyorooms.com/travel-guide/wp-content/uploads/2019/03/The-Leela-Palace-New-Delhi-1.jpg",
      description: "5-star hotel in central Delhi with luxurious accommodations",
      amenities: ["Free WiFi", "Swimming Pool", "Spa", "Fine Dining", "Concierge"],
      roomTypes: [
        { type: "Luxury Room", price: 6000, capacity: 2 },
        { type: "Royal Suite", price: 12000, capacity: 3 },
        { type: "Grand Suite", price: 20000, capacity: 4 }
      ]
    }
  ];

  const cities = ["Mumbai", "Jaipur", "Manali", "Delhi", "Goa", "Bangalore"];

  useEffect(() => {
    setHotels(hotelData);
    setFilteredHotels(hotelData);
  }, []);

  useEffect(() => {
    if (selectedCity) {
      const filtered = hotels.filter(hotel => 
        hotel.city.toLowerCase() === selectedCity.toLowerCase()
      );
      setFilteredHotels(filtered);
    } else {
      setFilteredHotels(hotels);
    }
  }, [selectedCity, hotels]);

  const handleCitySelect = (city) => {
    setSelectedCity(city);
  };

  const handleBookNow = (hotel, roomType) => {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
      alert('Please login to book a hotel');
      navigate('/login');
      return;
    }

    // Create booking
    const booking = {
      id: Date.now(),
      hotel: hotel.name,
      location: hotel.city,
      img: hotel.image,
      checkIn: new Date().toISOString().split('T')[0],
      checkOut: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      guests: roomType.capacity,
      rooms: 1,
      price: roomType.price,
      roomType: roomType.type
    };

    // Update user bookings
    const updatedUser = {
      ...user,
      bookings: [...(user.bookings || []), booking]
    };

    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    alert(`Successfully booked ${roomType.type} at ${hotel.name}`);
  };

  const handleSaveHotel = (hotel) => {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
      alert('Please login to save hotels');
      navigate('/login');
      return;
    }

    const savedHotel = {
      id: hotel.id,
      hotel: hotel.name,
      location: hotel.city,
      price: hotel.price,
      img: hotel.image
    };

    // Check if already saved
    const alreadySaved = user.savedHotels?.some(h => h.id === hotel.id);
    if (alreadySaved) {
      alert('Hotel already in saved list');
      return;
    }

    // Update user saved hotels
    const updatedUser = {
      ...user,
      savedHotels: [...(user.savedHotels || []), savedHotel]
    };

    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    alert('Hotel saved to your list!');
  };

  return (
    <div className="hotels-page">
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
              <li><a href="/hotels" className="active">Hotels</a></li>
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

      <main className="hotels-main">
        <div className="hotels-container">
          <div className="hotels-header">
            <h1>Find Your Perfect Stay</h1>
            <p>Discover amazing hotels across India</p>
          </div>

          {/* City Selection */}
          <div className="city-selection">
            <h3>Choose Your Destination</h3>
            <div className="city-buttons">
              <button 
                className={!selectedCity ? 'city-btn active' : 'city-btn'}
                onClick={() => setSelectedCity('')}
              >
                All Cities
              </button>
              {cities.map(city => (
                <button
                  key={city}
                  className={selectedCity === city ? 'city-btn active' : 'city-btn'}
                  onClick={() => handleCitySelect(city)}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>

          {/* Hotels Grid */}
          <div className="hotels-grid">
            {filteredHotels.map(hotel => (
              <div key={hotel.id} className="hotel-card">
                <div className="hotel-image">
                  <img src={hotel.image} alt={hotel.name} />
                  <div className="hotel-rating">
                    <span className="rating-star">⭐</span>
                    {hotel.rating}
                  </div>
                  <button 
                    className="save-hotel-btn"
                    onClick={() => handleSaveHotel(hotel)}
                  >
                    ♡
                  </button>
                </div>
                
                <div className="hotel-info">
                  <h3>{hotel.name}</h3>
                  <p className="hotel-location">📍 {hotel.city}</p>
                  <p className="hotel-description">{hotel.description}</p>
                  
                  <div className="hotel-amenities">
                    {hotel.amenities.slice(0, 3).map((amenity, index) => (
                      <span key={index} className="amenity-tag">{amenity}</span>
                    ))}
                    {hotel.amenities.length > 3 && (
                      <span className="amenity-tag">+{hotel.amenities.length - 3} more</span>
                    )}
                  </div>

                  <div className="room-types">
                    <h4>Room Types:</h4>
                    {hotel.roomTypes.map((room, index) => (
                      <div key={index} className="room-option">
                        <div className="room-info">
                          <span className="room-type">{room.type}</span>
                          <span className="room-capacity">👤 {room.capacity}</span>
                        </div>
                        <div className="room-action">
                          <span className="room-price">₹{room.price}/night</span>
                          <button 
                            className="book-now-btn"
                            onClick={() => handleBookNow(hotel, room)}
                          >
                            Book Now
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="hotel-footer">
                    <div className="price-section">
                      <span className="starting-from">Starting from</span>
                      <span className="hotel-price">₹{hotel.price}/night</span>
                    </div>
                    <button 
                      className="view-details-btn"
                      onClick={() => navigate(`/hotel-details/${hotel.id}`)}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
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

export default Hotels;