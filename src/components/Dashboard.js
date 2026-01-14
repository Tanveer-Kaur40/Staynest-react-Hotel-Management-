
import React, { useState, useEffect } from 'react';
import './Dashboard.css';
import './Header.css';        // ensure header styles apply
import Header from './Header';
import Footer from './Footer';

const Dashboard = () => {
  const [userProfile, setUserProfile] = useState({
    fullName: '',
    username: '',
    email: '',
    phone: '',
    address: '',
    bookings: [],
    savedHotels: []
  });
  const [isEditing, setIsEditing] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [bookings, setBookings] = useState([]);
  const [savedHotels, setSavedHotels] = useState([]);

  // Load user data from localStorage on component mount
  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('currentUser'));
    if (userData) {
      setUserProfile(userData);
      setBookings(userData.bookings || []);
      setSavedHotels(userData.savedHotels || []);
    } else {
      // If no user data, redirect to login
      window.location.href = '/login';
    }
  }, []);

  // Logout handler passed to Header
  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    // optional: remove other keys if present
    // localStorage.removeItem('userLoggedIn');
    window.location.href = '/login';
  };

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };

  const handleInputChange = (e) => {
    setUserProfile({
      ...userProfile,
      [e.target.name]: e.target.value
    });
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    
    // Update localStorage
    const updatedUserData = {
      ...userProfile,
      bookings: bookings,
      savedHotels: savedHotels
    };
    localStorage.setItem('currentUser', JSON.stringify(updatedUserData));
    
    setSuccessMessage('Profile updated successfully!');
    setIsEditing(false);
    
    setTimeout(() => {
      setSuccessMessage('');
    }, 3000);
  };

  const handleCancelEdit = () => {
    // Reload original data from localStorage
    const userData = JSON.parse(localStorage.getItem('currentUser'));
    if (userData) {
      setUserProfile(userData);
    }
    setIsEditing(false);
  };

  const deleteBooking = (id) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      const updatedBookings = bookings.filter(booking => booking.id !== id);
      setBookings(updatedBookings);
      
      // Update localStorage
      const updatedUserData = {
        ...userProfile,
        bookings: updatedBookings
      };
      localStorage.setItem('currentUser', JSON.stringify(updatedUserData));
    }
  };

  const deleteSavedHotel = (id) => {
    if (window.confirm('Remove this hotel from saved list?')) {
      const updatedSavedHotels = savedHotels.filter(hotel => hotel.id !== id);
      setSavedHotels(updatedSavedHotels);
      
      // Update localStorage
      const updatedUserData = {
        ...userProfile,
        savedHotels: updatedSavedHotels
      };
      localStorage.setItem('currentUser', JSON.stringify(updatedUserData));
    }
  };

  // Sample data for demonstration (used only if no user data exists)
  const sampleBookings = [
    {
      id: 2, 
      hotel: 'Hotel Willow Banks', 
      location: 'Manali', 
      img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80', 
      checkIn: '2025-10-20', 
      checkOut: '2025-10-25', 
      guests: 3, 
      rooms: 2, 
      price: 8000
    },
    {
      id: 1, 
      hotel: 'Regenta Hotel', 
      location: 'Jaipur', 
      img: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80', 
      checkIn: '2025-09-10', 
      checkOut: '2025-09-12', 
      guests: 2, 
      rooms: 1, 
      price: 5000
    }
  ];

  const sampleSavedHotels = [
    {
      id: 1, 
      hotel: 'JW Marriott', 
      location: 'Mumbai', 
      price: 12000, 
      img: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
    },
    {
      id: 2, 
      hotel: 'ITC Grand', 
      location: 'Delhi', 
      price: 9000, 
      img: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
    }
  ];

  // Use sample data if no user data exists
  useEffect(() => {
    if (bookings.length === 0 && savedHotels.length === 0) {
      setBookings(sampleBookings);
      setSavedHotels(sampleSavedHotels);
    }
  }, [bookings.length, savedHotels.length]);

  const isLoggedIn = !!localStorage.getItem('currentUser');

  return (
    <>
      {/* Header (passes login state and logout handler) */}
      <Header isLoggedIn={isLoggedIn} onLogout={handleLogout} />

      <main>
        <div className="dashboard-container">
          <h1>🏨 My StayNest Dashboard</h1>
          
          {/* Profile Section */}
          <div className="section profile-container">
            <div className="profile-header">
              <div className="profile-avatar">
                <i className="fas fa-user"></i>
              </div>
              <div className="profile-info">
                <h2 id="profileName">{userProfile.fullName || 'User'}</h2>
                <p id="profileUsername">@{userProfile.username || 'username'}</p>
              </div>
              <button className="edit-toggle" onClick={handleEditToggle}>
                <i className="fas fa-edit"></i> {isEditing ? 'Cancel Edit' : 'Edit Profile'}
              </button>
            </div>
            
            {successMessage && (
              <div className="success-message">
                {successMessage}
              </div>
            )}
            
            <form onSubmit={handleSaveProfile}>
              <div className="profile-form">
                <div className="form-group">
                  <label htmlFor="fullName">Full Name</label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={userProfile.fullName}
                    onChange={handleInputChange}
                    readOnly={!isEditing}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="username">Username</label>
                  <input
                    type="text"
                    id="username"
                    name="username"
                    value={userProfile.username}
                    onChange={handleInputChange}
                    readOnly={!isEditing}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={userProfile.email}
                    onChange={handleInputChange}
                    readOnly={!isEditing}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={userProfile.phone}
                    onChange={handleInputChange}
                    readOnly={!isEditing}
                  />
                </div>
                <div className="form-group full-width">
                  <label htmlFor="address">Address</label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={userProfile.address}
                    onChange={handleInputChange}
                    readOnly={!isEditing}
                  />
                </div>
                
                {isEditing && (
                  <div className="form-actions">
                    <button type="button" className="cancel-btn" onClick={handleCancelEdit}>
                      Cancel
                    </button>
                    <button type="submit" className="save-btn">
                      Save Changes
                    </button>
                  </div>
                )}
              </div>
            </form>
          </div>
          
          <div className="cards">
            <div className="card">
              <i className="fas fa-bed"></i>
              <h3 id="bookingCount">{bookings.length}</h3>
              <p>Total Bookings</p>
            </div>
            <div className="card">
              <i className="fas fa-heart"></i>
              <h3 id="savedCount">{savedHotels.length}</h3>
              <p>Saved Hotels</p>
            </div>
          </div>

          <div className="section table-container">
            <h3>My Bookings</h3>
            <div className="search-container">
              <input type="text" id="searchBooking" placeholder="Search bookings by hotel name or location" />
            </div>
            <table id="bookingTable">
              <thead>
                <tr>
                  <th>Hotel</th>
                  <th>Check-In</th>
                  <th>Check-Out</th>
                  <th>Guests</th>
                  <th>Rooms</th>
                  <th>Price / Night</th>
                  <th>Total Price</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map(booking => {
                  const nights = (new Date(booking.checkOut) - new Date(booking.checkIn)) / (1000 * 60 * 60 * 24);
                  const totalPrice = booking.price * nights * booking.rooms;
                  
                  return (
                    <tr key={booking.id}>
                      <td className="hotel-cell">
                        <img src={booking.img} alt="hotel" className="hotel-img" />
                        <div>
                          <strong>{booking.hotel}</strong>
                          <br />
                          <small>{booking.location}</small>
                        </div>
                      </td>
                      <td>{booking.checkIn}</td>
                      <td>{booking.checkOut}</td>
                      <td>{booking.guests}</td>
                      <td>{booking.rooms}</td>
                      <td>₹{booking.price}</td>
                      <td>₹{totalPrice}</td>
                      <td>
                        <div className="actions">
                          <button 
                            className="view-btn" 
                            onClick={() => {
                              if (booking.hotel === 'Hotel Willow Banks') {
                                window.location.href = '/hotel/willow-banks';
                              } else {
                                // For other hotels, you can add their specific routes
                                alert(`View details for ${booking.hotel}`);
                              }
                            }}
                          >
                            View
                          </button>
                          <button 
                            className="delete-btn" 
                            onClick={() => deleteBooking(booking.id)}
                          >
                            Cancel
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="section table-container">
            <h3>Saved Hotels</h3>
            <div className="search-container">
              <input type="text" id="searchSaved" placeholder="Search saved hotels" />
              <button className="add-btn" onClick={() => window.location.href = '/hotels'}>
                + Add Hotel
              </button>
            </div>
            <table id="savedTable">
              <thead>
                <tr>
                  <th>Hotel</th>
                  <th>Location</th>
                  <th>Price / Night</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {savedHotels.map(hotel => (
                  <tr key={hotel.id}>
                    <td className="hotel-cell">
                      <img src={hotel.img} alt="hotel" className="hotel-img" />
                      <div><strong>{hotel.hotel}</strong></div>
                    </td>
                    <td>{hotel.location}</td>
                    <td>₹{hotel.price}</td>
                    <td>
                      <button 
                        className="delete-btn" 
                        onClick={() => deleteSavedHotel(hotel.id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
};

export default Dashboard;