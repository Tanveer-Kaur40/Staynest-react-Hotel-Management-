// // HotelWillowBanks.js
// import React, { useState, useEffect } from 'react';
// import './HotelWillowBanks.css';

// const HotelWillowBanks = () => {
//   const [activeTab, setActiveTab] = useState('rooms');
//   const [selectedRoom, setSelectedRoom] = useState(null);
//   const [showGallery, setShowGallery] = useState(false);
//   const [showToast, setShowToast] = useState(false);
//   const [toastMessage, setToastMessage] = useState('');
//   const [bookingData, setBookingData] = useState({
//     checkIn: '',
//     checkOut: '',
//     adults: '2',
//     children: '0'
//   });
//   const [priceSummary, setPriceSummary] = useState({
//     roomPrice: 0,
//     taxes: 0,
//     total: 0
//   });

//   const roomTypes = {
//     deluxe: { name: 'Deluxe Room', price: 8499 },
//     executive: { name: 'Executive Suite', price: 12999 },
//     presidential: { name: 'Presidential Suite', price: 24999 }
//   };

//   useEffect(() => {
//     // Set default dates
//     const today = new Date();
//     const tomorrow = new Date(today);
//     tomorrow.setDate(tomorrow.getDate() + 1);
//     const nextWeek = new Date(today);
//     nextWeek.setDate(nextWeek.getDate() + 5);

//     setBookingData(prev => ({
//       ...prev,
//       checkIn: formatDate(tomorrow),
//       checkOut: formatDate(nextWeek)
//     }));
//   }, []);

//   useEffect(() => {
//     if (selectedRoom) {
//       calculatePrice();
//     }
//   }, [selectedRoom, bookingData.checkIn, bookingData.checkOut]);

//   const formatDate = (date) => {
//     const year = date.getFullYear();
//     const month = String(date.getMonth() + 1).padStart(2, '0');
//     const day = String(date.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   const changeTab = (tabName) => {
//     setActiveTab(tabName);
//   };

//   const selectRoom = (roomType) => {
//     setSelectedRoom(roomType);
//   };

//   const calculatePrice = () => {
//     if (!selectedRoom) return;

//     const checkIn = new Date(bookingData.checkIn);
//     const checkOut = new Date(bookingData.checkOut);
//     const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
    
//     if (nights <= 0) return;

//     const roomPrice = roomTypes[selectedRoom].price;
//     const totalRoomPrice = roomPrice * nights;
//     const taxes = totalRoomPrice * 0.18;
//     const total = totalRoomPrice + taxes;

//     setPriceSummary({
//       roomPrice: totalRoomPrice,
//       taxes: taxes,
//       total: total
//     });
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setBookingData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const addToCart = () => {
//     if (!selectedRoom) {
//       alert('Please select a room first');
//       return;
//     }

//     const { checkIn, checkOut, adults, children } = bookingData;
    
//     if (!checkIn || !checkOut) {
//       alert('Please select check-in and check-out dates');
//       return;
//     }

//     const roomName = roomTypes[selectedRoom].name;
//     const roomPrice = roomTypes[selectedRoom].price;
//     const checkInDate = new Date(checkIn);
//     const checkOutDate = new Date(checkOut);
//     const nights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));
//     const totalPrice = roomPrice * nights;

//     const booking = {
//       id: Date.now(),
//       hotel: 'Hotel Willow Banks',
//       room: roomName,
//       location: 'Manali',
//       img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80',
//       checkIn: checkIn,
//       checkOut: checkOut,
//       guests: parseInt(adults) + parseInt(children),
//       rooms: 1,
//       price: roomPrice,
//       totalPrice: totalPrice,
//       nights: nights
//     };

//     // Get current user or create one
//     let currentUser = JSON.parse(localStorage.getItem('currentUser'));
//     if (!currentUser) {
//       currentUser = {
//         fullName: 'Guest User',
//         username: 'guest',
//         email: 'guest@example.com',
//         cart: []
//       };
//     }

//     if (!currentUser.cart) {
//       currentUser.cart = [];
//     }

//     // Add to cart
//     currentUser.cart.push(booking);
//     localStorage.setItem('currentUser', JSON.stringify(currentUser));

//     // Show success message
//     setToastMessage(`${roomName} added to cart successfully!`);
//     setShowToast(true);
//     setTimeout(() => {
//       setShowToast(false);
//     }, 3000);
//   };

//   const openGallery = () => {
//     setShowGallery(true);
//     document.body.style.overflow = 'hidden';
//   };

//   const closeGallery = () => {
//     setShowGallery(false);
//     document.body.style.overflow = '';
//   };

//   const handleCheckInChange = (e) => {
//     const checkInDate = new Date(e.target.value);
//     const minCheckOut = new Date(checkInDate);
//     minCheckOut.setDate(minCheckOut.getDate() + 1);
    
//     setBookingData(prev => ({
//       ...prev,
//       checkIn: e.target.value,
//       checkOut: prev.checkOut < formatDate(minCheckOut) ? formatDate(minCheckOut) : prev.checkOut
//     }));
//   };

//   return (
//     <div className="hotel-willow-banks">
//       {/* Hotel Details */}
//       <div className="hotel-container">
//         {/* Hotel Header */}
//         <div className="hotel-header">
//           <div>
//             <h1 className="hotel-title">Hotel Willow Banks</h1>
//             <div className="hotel-location">
//               <i className="fas fa-map-marker-alt"></i>
//               <span>Manali, Himachal Pradesh, India</span>
//             </div>
//             <div className="hotel-rating">
//               <div className="rating-stars">
//                 <i className="fas fa-star"></i>
//                 <i className="fas fa-star"></i>
//                 <i className="fas fa-star"></i>
//                 <i className="fas fa-star"></i>
//                 <i className="fas fa-star-half-alt"></i>
//               </div>
//               <div className="rating-value">4.5</div>
//               <div className="review-count">(1,247 reviews)</div>
//             </div>
//           </div>
//           <div className="hotel-actions">
//             <button className="action-btn">
//               <i className="fas fa-share-alt"></i>
//               <span>Share</span>
//             </button>
//             <button className="action-btn save">
//               <i className="far fa-heart"></i>
//               <span>Save</span>
//             </button>
//           </div>
//         </div>

//         {/* Hotel Gallery */}
//         <div className="hotel-gallery">
//           <img 
//             src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80" 
//             alt="Hotel Willow Banks" 
//             className="main-image" 
//           />
//           <button className="view-more-btn" onClick={openGallery}>
//             <i className="fas fa-images"></i>
//             <span>View More Photos</span>
//           </button>
//         </div>

//         {/* Tabs Navigation */}
//         <div className="tabs">
//           <div 
//             className={`tab ${activeTab === 'overview' ? 'active' : ''}`} 
//             onClick={() => changeTab('overview')}
//           >
//             Overview
//           </div>
//           <div 
//             className={`tab ${activeTab === 'about' ? 'active' : ''}`} 
//             onClick={() => changeTab('about')}
//           >
//             About
//           </div>
//           <div 
//             className={`tab ${activeTab === 'rooms' ? 'active' : ''}`} 
//             onClick={() => changeTab('rooms')}
//           >
//             Rooms
//           </div>
//           <div 
//             className={`tab ${activeTab === 'accessibility' ? 'active' : ''}`} 
//             onClick={() => changeTab('accessibility')}
//           >
//             Accessibility
//           </div>
//           <div 
//             className={`tab ${activeTab === 'policies' ? 'active' : ''}`} 
//             onClick={() => changeTab('policies')}
//           >
//             Policies
//           </div>
//         </div>

//         {/* Rooms Tab Content */}
//         {activeTab === 'rooms' && (
//           <div id="rooms" className="tab-content active">
//             <div className="rooms-section">
//               <h2>Select a Room</h2>
//               <p className="rooms-subtitle">Choose from our variety of luxurious rooms and suites</p>

//               {/* Deluxe Room */}
//               <div className="room-card">
//                 <img 
//                   src="https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80" 
//                   alt="Deluxe Room" 
//                   className="room-image" 
//                 />
//                 <div className="room-details">
//                   <h3 className="room-type">Deluxe Room</h3>
//                   <p className="room-description">
//                     Spacious room with a comfortable king-sized bed and modern amenities. Perfect for couples or solo travelers.
//                   </p>
//                   <div className="room-features">
//                     <span className="room-feature"><i className="fas fa-user"></i> 2 Adults</span>
//                     <span className="room-feature"><i className="fas fa-bed"></i> 1 King Bed</span>
//                     <span className="room-feature"><i className="fas fa-wifi"></i> Free WiFi</span>
//                     <span className="room-feature"><i className="fas fa-coffee"></i> Breakfast Included</span>
//                   </div>
//                   <div className="room-price">₹8,499 per night</div>
//                   <button className="select-room-btn" onClick={() => selectRoom('deluxe')}>
//                     Select Room
//                   </button>
//                 </div>
//               </div>

//               {/* Executive Suite */}
//               <div className="room-card">
//                 <img 
//                   src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80" 
//                   alt="Executive Suite" 
//                   className="room-image" 
//                 />
//                 <div className="room-details">
//                   <h3 className="room-type">Executive Suite</h3>
//                   <p className="room-description">
//                     Luxurious suite with separate living area, premium amenities, and stunning city views. Ideal for business travelers.
//                   </p>
//                   <div className="room-features">
//                     <span className="room-feature"><i className="fas fa-user"></i> 3 Adults</span>
//                     <span className="room-feature"><i className="fas fa-bed"></i> 1 King Bed + 1 Sofa Bed</span>
//                     <span className="room-feature"><i className="fas fa-wifi"></i> Free WiFi</span>
//                     <span className="room-feature"><i className="fas fa-tv"></i> Smart TV</span>
//                   </div>
//                   <div className="room-price">₹12,999 per night</div>
//                   <button className="select-room-btn" onClick={() => selectRoom('executive')}>
//                     Select Room
//                   </button>
//                 </div>
//               </div>

//               {/* Presidential Suite */}
//               <div className="room-card">
//                 <img 
//                   src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80" 
//                   alt="Presidential Suite" 
//                   className="room-image" 
//                 />
//                 <div className="room-details">
//                   <h3 className="room-type">Presidential Suite</h3>
//                   <p className="room-description">
//                     Our most luxurious offering with expansive space, premium finishes, personalized service, and exclusive amenities.
//                   </p>
//                   <div className="room-features">
//                     <span className="room-feature"><i className="fas fa-user"></i> 4 Adults</span>
//                     <span className="room-feature"><i className="fas fa-bed"></i> 2 King Beds</span>
//                     <span className="room-feature"><i className="fas fa-hot-tub"></i> Jacuzzi</span>
//                     <span className="room-feature"><i className="fas fa-concierge-bell"></i> Butler Service</span>
//                   </div>
//                   <div className="room-price">₹24,999 per night</div>
//                   <button className="select-room-btn" onClick={() => selectRoom('presidential')}>
//                     Select Room
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Booking Form */}
//         {selectedRoom && (
//           <div id="booking-form" className="booking-form active">
//             <h3>Complete Your Booking</h3>
//             <form id="booking-details">
//               <div className="form-group date-inputs">
//                 <div>
//                   <label htmlFor="check-in">Check-In Date</label>
//                   <input 
//                     type="date" 
//                     id="check-in" 
//                     name="checkIn"
//                     value={bookingData.checkIn}
//                     onChange={handleCheckInChange}
//                     required 
//                   />
//                 </div>
//                 <div>
//                   <label htmlFor="check-out">Check-Out Date</label>
//                   <input 
//                     type="date" 
//                     id="check-out" 
//                     name="checkOut"
//                     value={bookingData.checkOut}
//                     onChange={handleInputChange}
//                     min={bookingData.checkIn ? formatDate(new Date(new Date(bookingData.checkIn).getTime() + 86400000)) : ''}
//                     required 
//                   />
//                 </div>
//               </div>

//               <div className="form-group guests-input">
//                 <div>
//                   <label htmlFor="adults">Adults</label>
//                   <select 
//                     id="adults" 
//                     name="adults"
//                     value={bookingData.adults}
//                     onChange={handleInputChange}
//                     required
//                   >
//                     <option value="1">1 Adult</option>
//                     <option value="2">2 Adults</option>
//                     <option value="3">3 Adults</option>
//                     <option value="4">4 Adults</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label htmlFor="children">Children</label>
//                   <select 
//                     id="children" 
//                     name="children"
//                     value={bookingData.children}
//                     onChange={handleInputChange}
//                   >
//                     <option value="0">0 Children</option>
//                     <option value="1">1 Child</option>
//                     <option value="2">2 Children</option>
//                     <option value="3">3 Children</option>
//                   </select>
//                 </div>
//               </div>

//               <div className="price-summary">
//                 <div className="price-row">
//                   <span>Room Price ({Math.ceil((new Date(bookingData.checkOut) - new Date(bookingData.checkIn)) / (1000 * 60 * 60 * 24))} nights)</span>
//                   <span id="summary-room-price">₹{priceSummary.roomPrice.toLocaleString()}</span>
//                 </div>
//                 <div className="price-row">
//                   <span>Taxes & Fees</span>
//                   <span id="summary-taxes">₹{priceSummary.taxes.toLocaleString()}</span>
//                 </div>
//                 <div className="price-row price-total">
//                   <span>Total</span>
//                   <span id="summary-total">₹{priceSummary.total.toLocaleString()}</span>
//                 </div>
//               </div>

//               <button type="button" className="add-to-cart-btn" onClick={addToCart}>
//                 Add to Cart
//               </button>
//             </form>
//           </div>
//         )}
//       </div>

//       {/* Toast Notification */}
//       {showToast && (
//         <div className="toast" id="toast">
//           {toastMessage}
//         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default HotelWillowBanks;





// // HotelWillowBanks.js
// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import './HotelWillowBanks.css';
// import Header from './Header';
// import Footer from './Footer';

// const HotelWillowBanks = () => {
//   const [activeTab, setActiveTab] = useState('rooms');
//   const [selectedRoom, setSelectedRoom] = useState(null);
//   const [showGallery, setShowGallery] = useState(false);
//   const [showToast, setShowToast] = useState(false);
//   const [toastMessage, setToastMessage] = useState('');
//   const [bookingData, setBookingData] = useState({
//     checkIn: '',
//     checkOut: '',
//     adults: '2',
//     children: '0'
//   });
//   const [priceSummary, setPriceSummary] = useState({
//     roomPrice: 0,
//     taxes: 0,
//     total: 0
//   });
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   const roomTypes = {
//     deluxe: { name: 'Deluxe Room', price: 8499 },
//     executive: { name: 'Executive Suite', price: 12999 },
//     presidential: { name: 'Presidential Suite', price: 24999 }
//   };

//   useEffect(() => {
//     // Check login status
//     const user = JSON.parse(localStorage.getItem('currentUser'));
//     setIsLoggedIn(!!user);

//     // Set default dates
//     const today = new Date();
//     const tomorrow = new Date(today);
//     tomorrow.setDate(tomorrow.getDate() + 1);
//     const nextWeek = new Date(today);
//     nextWeek.setDate(nextWeek.getDate() + 5);

//     setBookingData(prev => ({
//       ...prev,
//       checkIn: formatDate(tomorrow),
//       checkOut: formatDate(nextWeek)
//     }));
//   }, []);

//   useEffect(() => {
//     if (selectedRoom) {
//       calculatePrice();
//     }
//   }, [selectedRoom, bookingData.checkIn, bookingData.checkOut]);

//   const formatDate = (date) => {
//     const year = date.getFullYear();
//     const month = String(date.getMonth() + 1).padStart(2, '0');
//     const day = String(date.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   const changeTab = (tabName) => {
//     setActiveTab(tabName);
//   };

//   const selectRoom = (roomType) => {
//     setSelectedRoom(roomType);
//   };

//   const calculatePrice = () => {
//     if (!selectedRoom) return;

//     const checkIn = new Date(bookingData.checkIn);
//     const checkOut = new Date(bookingData.checkOut);
//     const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
    
//     if (nights <= 0) return;

//     const roomPrice = roomTypes[selectedRoom].price;
//     const totalRoomPrice = roomPrice * nights;
//     const taxes = totalRoomPrice * 0.18;
//     const total = totalRoomPrice + taxes;

//     setPriceSummary({
//       roomPrice: totalRoomPrice,
//       taxes: taxes,
//       total: total
//     });
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setBookingData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const addToCart = () => {
//     if (!selectedRoom) {
//       alert('Please select a room first');
//       return;
//     }

//     const { checkIn, checkOut, adults, children } = bookingData;
    
//     if (!checkIn || !checkOut) {
//       alert('Please select check-in and check-out dates');
//       return;
//     }

//     const roomName = roomTypes[selectedRoom].name;
//     const roomPrice = roomTypes[selectedRoom].price;
//     const checkInDate = new Date(checkIn);
//     const checkOutDate = new Date(checkOut);
//     const nights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));
//     const totalPrice = roomPrice * nights;

//     const booking = {
//       id: Date.now(),
//       hotel: 'Hotel Willow Banks',
//       room: roomName,
//       location: 'Manali',
//       img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80',
//       checkIn: checkIn,
//       checkOut: checkOut,
//       guests: parseInt(adults) + parseInt(children),
//       rooms: 1,
//       price: roomPrice,
//       totalPrice: totalPrice,
//       nights: nights
//     };

//     // Get current user or create one
//     let currentUser = JSON.parse(localStorage.getItem('currentUser'));
//     if (!currentUser) {
//       currentUser = {
//         fullName: 'Guest User',
//         username: 'guest',
//         email: 'guest@example.com',
//         cart: []
//       };
//     }

//     if (!currentUser.cart) {
//       currentUser.cart = [];
//     }

//     // Add to cart
//     currentUser.cart.push(booking);
//     localStorage.setItem('currentUser', JSON.stringify(currentUser));

//     // Show success message
//     setToastMessage(`${roomName} added to cart successfully!`);
//     setShowToast(true);
//     setTimeout(() => {
//       setShowToast(false);
//     }, 3000);
//   };

//   const openGallery = () => {
//     setShowGallery(true);
//     document.body.style.overflow = 'hidden';
//   };

//   const closeGallery = () => {
//     setShowGallery(false);
//     document.body.style.overflow = '';
//   };

//   const handleCheckInChange = (e) => {
//     const checkInDate = new Date(e.target.value);
//     const minCheckOut = new Date(checkInDate);
//     minCheckOut.setDate(minCheckOut.getDate() + 1);
    
//     setBookingData(prev => ({
//       ...prev,
//       checkIn: e.target.value,
//       checkOut: prev.checkOut < formatDate(minCheckOut) ? formatDate(minCheckOut) : prev.checkOut
//     }));
//   };

//   const handleLogout = () => {
//     localStorage.removeItem('currentUser');
//     setIsLoggedIn(false);
//     window.location.href = '/';
//   };

//   return (
//     <div className="hotel-willow-banks">
//       {/* Header */}
//       <Header isLoggedIn={isLoggedIn} onLogout={handleLogout} />

//       {/* Hotel Details */}
//       <div className="hotel-container">
//         {/* Hotel Header */}
//         <div className="hotel-header">
//           <div>
//             <h1 className="hotel-title">Hotel Willow Banks</h1>
//             <div className="hotel-location">
//               <i className="fas fa-map-marker-alt"></i>
//               <span>Manali, Himachal Pradesh, India</span>
//             </div>
//             <div className="hotel-rating">
//               <div className="rating-stars">
//                 <i className="fas fa-star"></i>
//                 <i className="fas fa-star"></i>
//                 <i className="fas fa-star"></i>
//                 <i className="fas fa-star"></i>
//                 <i className="fas fa-star-half-alt"></i>
//               </div>
//               <div className="rating-value">4.5</div>
//               <div className="review-count">(1,247 reviews)</div>
//             </div>
//           </div>
//           <div className="hotel-actions">
//             <button className="action-btn">
//               <i className="fas fa-share-alt"></i>
//               <span>Share</span>
//             </button>
//             <button className="action-btn save">
//               <i className="far fa-heart"></i>
//               <span>Save</span>
//             </button>
//           </div>
//         </div>

//         {/* Hotel Gallery */}
//         <div className="hotel-gallery">
//           <img 
//             src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80" 
//             alt="Hotel Willow Banks" 
//             className="main-image" 
//           />
//           <button className="view-more-btn" onClick={openGallery}>
//             <i className="fas fa-images"></i>
//             <span>View More Photos</span>
//           </button>
//         </div>

//         {/* Tabs Navigation */}
//         <div className="tabs">
//           <div 
//             className={`tab ${activeTab === 'overview' ? 'active' : ''}`} 
//             onClick={() => changeTab('overview')}
//           >
//             Overview
//           </div>
//           <div 
//             className={`tab ${activeTab === 'about' ? 'active' : ''}`} 
//             onClick={() => changeTab('about')}
//           >
//             About
//           </div>
//           <div 
//             className={`tab ${activeTab === 'rooms' ? 'active' : ''}`} 
//             onClick={() => changeTab('rooms')}
//           >
//             Rooms
//           </div>
//           <div 
//             className={`tab ${activeTab === 'accessibility' ? 'active' : ''}`} 
//             onClick={() => changeTab('accessibility')}
//           >
//             Accessibility
//           </div>
//           <div 
//             className={`tab ${activeTab === 'policies' ? 'active' : ''}`} 
//             onClick={() => changeTab('policies')}
//           >
//             Policies
//           </div>
//         </div>

//         {/* Rooms Tab Content */}
//         {activeTab === 'rooms' && (
//           <div id="rooms" className="tab-content active">
//             <div className="rooms-section">
//               <h2>Select a Room</h2>
//               <p className="rooms-subtitle">Choose from our variety of luxurious rooms and suites</p>

//               {/* Deluxe Room */}
//               <div className="room-card">
//                 <img 
//                   src="https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80" 
//                   alt="Deluxe Room" 
//                   className="room-image" 
//                 />
//                 <div className="room-details">
//                   <h3 className="room-type">Deluxe Room</h3>
//                   <p className="room-description">
//                     Spacious room with a comfortable king-sized bed and modern amenities. Perfect for couples or solo travelers.
//                   </p>
//                   <div className="room-features">
//                     <span className="room-feature"><i className="fas fa-user"></i> 2 Adults</span>
//                     <span className="room-feature"><i className="fas fa-bed"></i> 1 King Bed</span>
//                     <span className="room-feature"><i className="fas fa-wifi"></i> Free WiFi</span>
//                     <span className="room-feature"><i className="fas fa-coffee"></i> Breakfast Included</span>
//                   </div>
//                   <div className="room-price">₹8,499 per night</div>
//                   <button className="select-room-btn" onClick={() => selectRoom('deluxe')}>
//                     Select Room
//                   </button>
//                 </div>
//               </div>

//               {/* Executive Suite */}
//               <div className="room-card">
//                 <img 
//                   src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80" 
//                   alt="Executive Suite" 
//                   className="room-image" 
//                 />
//                 <div className="room-details">
//                   <h3 className="room-type">Executive Suite</h3>
//                   <p className="room-description">
//                     Luxurious suite with separate living area, premium amenities, and stunning city views. Ideal for business travelers.
//                   </p>
//                   <div className="room-features">
//                     <span className="room-feature"><i className="fas fa-user"></i> 3 Adults</span>
//                     <span className="room-feature"><i className="fas fa-bed"></i> 1 King Bed + 1 Sofa Bed</span>
//                     <span className="room-feature"><i className="fas fa-wifi"></i> Free WiFi</span>
//                     <span className="room-feature"><i className="fas fa-tv"></i> Smart TV</span>
//                   </div>
//                   <div className="room-price">₹12,999 per night</div>
//                   <button className="select-room-btn" onClick={() => selectRoom('executive')}>
//                     Select Room
//                   </button>
//                 </div>
//               </div>

//               {/* Presidential Suite */}
//               <div className="room-card">
//                 <img 
//                   src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80" 
//                   alt="Presidential Suite" 
//                   className="room-image" 
//                 />
//                 <div className="room-details">
//                   <h3 className="room-type">Presidential Suite</h3>
//                   <p className="room-description">
//                     Our most luxurious offering with expansive space, premium finishes, personalized service, and exclusive amenities.
//                   </p>
//                   <div className="room-features">
//                     <span className="room-feature"><i className="fas fa-user"></i> 4 Adults</span>
//                     <span className="room-feature"><i className="fas fa-bed"></i> 2 King Beds</span>
//                     <span className="room-feature"><i className="fas fa-hot-tub"></i> Jacuzzi</span>
//                     <span className="room-feature"><i className="fas fa-concierge-bell"></i> Butler Service</span>
//                   </div>
//                   <div className="room-price">₹24,999 per night</div>
//                   <button className="select-room-btn" onClick={() => selectRoom('presidential')}>
//                     Select Room
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Booking Form */}
//         {selectedRoom && (
//           <div id="booking-form" className="booking-form active">
//             <h3>Complete Your Booking</h3>
//             <form id="booking-details">
//               <div className="form-group date-inputs">
//                 <div>
//                   <label htmlFor="check-in">Check-In Date</label>
//                   <input 
//                     type="date" 
//                     id="check-in" 
//                     name="checkIn"
//                     value={bookingData.checkIn}
//                     onChange={handleCheckInChange}
//                     required 
//                   />
//                 </div>
//                 <div>
//                   <label htmlFor="check-out">Check-Out Date</label>
//                   <input 
//                     type="date" 
//                     id="check-out" 
//                     name="checkOut"
//                     value={bookingData.checkOut}
//                     onChange={handleInputChange}
//                     min={bookingData.checkIn ? formatDate(new Date(new Date(bookingData.checkIn).getTime() + 86400000)) : ''}
//                     required 
//                   />
//                 </div>
//               </div>

//               <div className="form-group guests-input">
//                 <div>
//                   <label htmlFor="adults">Adults</label>
//                   <select 
//                     id="adults" 
//                     name="adults"
//                     value={bookingData.adults}
//                     onChange={handleInputChange}
//                     required
//                   >
//                     <option value="1">1 Adult</option>
//                     <option value="2">2 Adults</option>
//                     <option value="3">3 Adults</option>
//                     <option value="4">4 Adults</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label htmlFor="children">Children</label>
//                   <select 
//                     id="children" 
//                     name="children"
//                     value={bookingData.children}
//                     onChange={handleInputChange}
//                   >
//                     <option value="0">0 Children</option>
//                     <option value="1">1 Child</option>
//                     <option value="2">2 Children</option>
//                     <option value="3">3 Children</option>
//                   </select>
//                 </div>
//               </div>

//               <div className="price-summary">
//                 <div className="price-row">
//                   <span>Room Price ({Math.ceil((new Date(bookingData.checkOut) - new Date(bookingData.checkIn)) / (1000 * 60 * 60 * 24))} nights)</span>
//                   <span id="summary-room-price">₹{priceSummary.roomPrice.toLocaleString()}</span>
//                 </div>
//                 <div className="price-row">
//                   <span>Taxes & Fees</span>
//                   <span id="summary-taxes">₹{priceSummary.taxes.toLocaleString()}</span>
//                 </div>
//                 <div className="price-row price-total">
//                   <span>Total</span>
//                   <span id="summary-total">₹{priceSummary.total.toLocaleString()}</span>
//                 </div>
//               </div>

//               <button type="button" className="add-to-cart-btn" onClick={addToCart}>
//                 Add to Cart
//               </button>
//             </form>
//           </div>
//         )}
//       </div>

//       {/* Footer */}
//       <Footer />

//       {/* Toast Notification */}
//       {showToast && (
//         <div className="toast" id="toast">
//           {toastMessage}
//         </div>
//       )}
//     </div>
//   );
// };

// export default HotelWillowBanks;










// // HotelWillowBanks.js
// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import './HotelWillowBanks.css';
// import Header from './Header';
// import Footer from './Footer';

// const HotelWillowBanks = () => {
//   const [activeTab, setActiveTab] = useState('rooms');
//   const [selectedRoom, setSelectedRoom] = useState(null);
//   const [showGallery, setShowGallery] = useState(false);
//   const [showToast, setShowToast] = useState(false);
//   const [toastMessage, setToastMessage] = useState('');
//   const [bookingData, setBookingData] = useState({
//     checkIn: '',
//     checkOut: '',
//     adults: '2',
//     children: '0'
//   });
//   const [priceSummary, setPriceSummary] = useState({
//     roomPrice: 0,
//     taxes: 0,
//     total: 0
//   });
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   const roomTypes = {
//     deluxe: { name: 'Deluxe Room', price: 8499 },
//     executive: { name: 'Executive Suite', price: 12999 },
//     presidential: { name: 'Presidential Suite', price: 24999 }
//   };

//   useEffect(() => {
//     // Check login status
//     const user = JSON.parse(localStorage.getItem('currentUser'));
//     setIsLoggedIn(!!user);

//     // Set default dates
//     const today = new Date();
//     const tomorrow = new Date(today);
//     tomorrow.setDate(tomorrow.getDate() + 1);
//     const nextWeek = new Date(today);
//     nextWeek.setDate(nextWeek.getDate() + 5);

//     setBookingData(prev => ({
//       ...prev,
//       checkIn: formatDate(tomorrow),
//       checkOut: formatDate(nextWeek)
//     }));
//   }, []);

//   useEffect(() => {
//     if (selectedRoom) {
//       calculatePrice();
//     }
//   }, [selectedRoom, bookingData.checkIn, bookingData.checkOut]);

//   const formatDate = (date) => {
//     const year = date.getFullYear();
//     const month = String(date.getMonth() + 1).padStart(2, '0');
//     const day = String(date.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   const changeTab = (tabName) => {
//     setActiveTab(tabName);
//   };

//   const selectRoom = (roomType) => {
//     setSelectedRoom(roomType);
//   };

//   const calculatePrice = () => {
//     if (!selectedRoom) return;

//     const checkIn = new Date(bookingData.checkIn);
//     const checkOut = new Date(bookingData.checkOut);
//     const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
    
//     if (nights <= 0) return;

//     const roomPrice = roomTypes[selectedRoom].price;
//     const totalRoomPrice = roomPrice * nights;
//     const taxes = totalRoomPrice * 0.18;
//     const total = totalRoomPrice + taxes;

//     setPriceSummary({
//       roomPrice: totalRoomPrice,
//       taxes: taxes,
//       total: total
//     });
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setBookingData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   // <-- REPLACED addToCart function: only change is here (writes staynest_cart + dispatches event)
//   const addToCart = () => {
//     if (!selectedRoom) {
//       alert('Please select a room first');
//       return;
//     }

//     const { checkIn, checkOut, adults, children } = bookingData;
    
//     if (!checkIn || !checkOut) {
//       alert('Please select check-in and check-out dates');
//       return;
//     }

//     const roomName = roomTypes[selectedRoom].name;
//     const roomPrice = roomTypes[selectedRoom].price;
//     const checkInDate = new Date(checkIn);
//     const checkOutDate = new Date(checkOut);
//     const nights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));
//     const totalPrice = roomPrice * nights;

//     const booking = {
//       id: Date.now(),
//       hotel: 'Hotel Willow Banks',
//       room: roomName,
//       location: 'Manali',
//       img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80',
//       checkIn: checkIn,
//       checkOut: checkOut,
//       guests: parseInt(adults) + parseInt(children),
//       rooms: 1,
//       price: roomPrice,
//       totalPrice: totalPrice,
//       nights: nights
//     };

//     // load currentUser (case-insensitive)
//     let currentUser = null;
//     try {
//       currentUser = JSON.parse(localStorage.getItem('currentUser')) || JSON.parse(localStorage.getItem('currentuser'));
//     } catch (e) {
//       currentUser = null;
//     }

//     if (!currentUser) {
//       currentUser = {
//         fullName: 'Guest User',
//         username: 'guest',
//         email: 'guest@example.com',
//         cart: []
//       };
//     }

//     if (!Array.isArray(currentUser.cart)) currentUser.cart = [];

//     // add booking and persist
//     currentUser.cart.push(booking);

//     try {
//       localStorage.setItem('currentUser', JSON.stringify(currentUser));
//       // write canonical key used by header and other components
//       localStorage.setItem('staynest_cart', JSON.stringify(currentUser.cart));
//     } catch (err) {
//       console.error('Failed saving cart', err);
//     }

//     // notify header/other components in same tab
//     window.dispatchEvent(new Event('cart-updated'));

//     // show toast exactly like your existing UI
//     setToastMessage(`${roomName} added to cart successfully!`);
//     setShowToast(true);
//     setTimeout(() => setShowToast(false), 3000);
//   };
//   // <-- end addToCart

//   const openGallery = () => {
//     setShowGallery(true);
//     document.body.style.overflow = 'hidden';
//   };

//   const closeGallery = () => {
//     setShowGallery(false);
//     document.body.style.overflow = '';
//   };

//   const handleCheckInChange = (e) => {
//     const checkInDate = new Date(e.target.value);
//     const minCheckOut = new Date(checkInDate);
//     minCheckOut.setDate(minCheckOut.getDate() + 1);
    
//     setBookingData(prev => ({
//       ...prev,
//       checkIn: e.target.value,
//       checkOut: prev.checkOut < formatDate(minCheckOut) ? formatDate(minCheckOut) : prev.checkOut
//     }));
//   };

//   const handleLogout = () => {
//     localStorage.removeItem('currentUser');
//     setIsLoggedIn(false);
//     window.location.href = '/';
//   };

//   return (
//     <div className="hotel-willow-banks">
//       {/* Header */}
//       <Header isLoggedIn={isLoggedIn} onLogout={handleLogout} />

//       {/* Hotel Details */}
//       <div className="hotel-container">
//         {/* Hotel Header */}
//         <div className="hotel-header">
//           <div>
//             <h1 className="hotel-title">Hotel Willow Banks</h1>
//             <div className="hotel-location">
//               <i className="fas fa-map-marker-alt"></i>
//               <span>Manali, Himachal Pradesh, India</span>
//             </div>
//             <div className="hotel-rating">
//               <div className="rating-stars">
//                 <i className="fas fa-star"></i>
//                 <i className="fas fa-star"></i>
//                 <i className="fas fa-star"></i>
//                 <i className="fas fa-star"></i>
//                 <i className="fas fa-star-half-alt"></i>
//               </div>
//               <div className="rating-value">4.5</div>
//               <div className="review-count">(1,247 reviews)</div>
//             </div>
//           </div>
//           <div className="hotel-actions">
//             <button className="action-btn">
//               <i className="fas fa-share-alt"></i>
//               <span>Share</span>
//             </button>
//             <button className="action-btn save">
//               <i className="far fa-heart"></i>
//               <span>Save</span>
//             </button>
//           </div>
//         </div>

//         {/* Hotel Gallery */}
//         <div className="hotel-gallery">
//           <img 
//             src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80" 
//             alt="Hotel Willow Banks" 
//             className="main-image" 
//           />
//           <button className="view-more-btn" onClick={openGallery}>
//             <i className="fas fa-images"></i>
//             <span>View More Photos</span>
//           </button>
//         </div>

//         {/* Tabs Navigation */}
//         <div className="tabs">
//           <div 
//             className={`tab ${activeTab === 'overview' ? 'active' : ''}`} 
//             onClick={() => changeTab('overview')}
//           >
//             Overview
//           </div>
//           <div 
//             className={`tab ${activeTab === 'about' ? 'active' : ''}`} 
//             onClick={() => changeTab('about')}
//           >
//             About
//           </div>
//           <div 
//             className={`tab ${activeTab === 'rooms' ? 'active' : ''}`} 
//             onClick={() => changeTab('rooms')}
//           >
//             Rooms
//           </div>
//           <div 
//             className={`tab ${activeTab === 'accessibility' ? 'active' : ''}`} 
//             onClick={() => changeTab('accessibility')}
//           >
//             Accessibility
//           </div>
//           <div 
//             className={`tab ${activeTab === 'policies' ? 'active' : ''}`} 
//             onClick={() => changeTab('policies')}
//           >
//             Policies
//           </div>
//         </div>

//         {/* Rooms Tab Content */}
//         {activeTab === 'rooms' && (
//           <div id="rooms" className="tab-content active">
//             <div className="rooms-section">
//               <h2>Select a Room</h2>
//               <p className="rooms-subtitle">Choose from our variety of luxurious rooms and suites</p>

//               {/* Deluxe Room */}
//               <div className="room-card">
//                 <img 
//                   src="https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80" 
//                   alt="Deluxe Room" 
//                   className="room-image" 
//                 />
//                 <div className="room-details">
//                   <h3 className="room-type">Deluxe Room</h3>
//                   <p className="room-description">
//                     Spacious room with a comfortable king-sized bed and modern amenities. Perfect for couples or solo travelers.
//                   </p>
//                   <div className="room-features">
//                     <span className="room-feature"><i className="fas fa-user"></i> 2 Adults</span>
//                     <span className="room-feature"><i className="fas fa-bed"></i> 1 King Bed</span>
//                     <span className="room-feature"><i className="fas fa-wifi"></i> Free WiFi</span>
//                     <span className="room-feature"><i className="fas fa-coffee"></i> Breakfast Included</span>
//                   </div>
//                   <div className="room-price">₹8,499 per night</div>
//                   <button className="select-room-btn" onClick={() => selectRoom('deluxe')}>
//                     Select Room
//                   </button>
//                 </div>
//               </div>

//               {/* Executive Suite */}
//               <div className="room-card">
//                 <img 
//                   src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80" 
//                   alt="Executive Suite" 
//                   className="room-image" 
//                 />
//                 <div className="room-details">
//                   <h3 className="room-type">Executive Suite</h3>
//                   <p className="room-description">
//                     Luxurious suite with separate living area, premium amenities, and stunning city views. Ideal for business travelers.
//                   </p>
//                   <div className="room-features">
//                     <span className="room-feature"><i className="fas fa-user"></i> 3 Adults</span>
//                     <span className="room-feature"><i className="fas fa-bed"></i> 1 King Bed + 1 Sofa Bed</span>
//                     <span className="room-feature"><i className="fas fa-wifi"></i> Free WiFi</span>
//                     <span className="room-feature"><i className="fas fa-tv"></i> Smart TV</span>
//                   </div>
//                   <div className="room-price">₹12,999 per night</div>
//                   <button className="select-room-btn" onClick={() => selectRoom('executive')}>
//                     Select Room
//                   </button>
//                 </div>
//               </div>

//               {/* Presidential Suite */}
//               <div className="room-card">
//                 <img 
//                   src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80" 
//                   alt="Presidential Suite" 
//                   className="room-image" 
//                 />
//                 <div className="room-details">
//                   <h3 className="room-type">Presidential Suite</h3>
//                   <p className="room-description">
//                     Our most luxurious offering with expansive space, premium finishes, personalized service, and exclusive amenities.
//                   </p>
//                   <div className="room-features">
//                     <span className="room-feature"><i className="fas fa-user"></i> 4 Adults</span>
//                     <span className="room-feature"><i className="fas fa-bed"></i> 2 King Beds</span>
//                     <span className="room-feature"><i className="fas fa-hot-tub"></i> Jacuzzi</span>
//                     <span className="room-feature"><i className="fas fa-concierge-bell"></i> Butler Service</span>
//                   </div>
//                   <div className="room-price">₹24,999 per night</div>
//                   <button className="select-room-btn" onClick={() => selectRoom('presidential')}>
//                     Select Room
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Booking Form */}
//         {selectedRoom && (
//           <div id="booking-form" className="booking-form active">
//             <h3>Complete Your Booking</h3>
//             <form id="booking-details">
//               <div className="form-group date-inputs">
//                 <div>
//                   <label htmlFor="check-in">Check-In Date</label>
//                   <input 
//                     type="date" 
//                     id="check-in" 
//                     name="checkIn"
//                     value={bookingData.checkIn}
//                     onChange={handleCheckInChange}
//                     required 
//                   />
//                 </div>
//                 <div>
//                   <label htmlFor="check-out">Check-Out Date</label>
//                   <input 
//                     type="date" 
//                     id="check-out" 
//                     name="checkOut"
//                     value={bookingData.checkOut}
//                     onChange={handleInputChange}
//                     min={bookingData.checkIn ? formatDate(new Date(new Date(bookingData.checkIn).getTime() + 86400000)) : ''}
//                     required 
//                   />
//                 </div>
//               </div>

//               <div className="form-group guests-input">
//                 <div>
//                   <label htmlFor="adults">Adults</label>
//                   <select 
//                     id="adults" 
//                     name="adults"
//                     value={bookingData.adults}
//                     onChange={handleInputChange}
//                     required
//                   >
//                     <option value="1">1 Adult</option>
//                     <option value="2">2 Adults</option>
//                     <option value="3">3 Adults</option>
//                     <option value="4">4 Adults</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label htmlFor="children">Children</label>
//                   <select 
//                     id="children" 
//                     name="children"
//                     value={bookingData.children}
//                     onChange={handleInputChange}
//                   >
//                     <option value="0">0 Children</option>
//                     <option value="1">1 Child</option>
//                     <option value="2">2 Children</option>
//                     <option value="3">3 Children</option>
//                   </select>
//                 </div>
//               </div>

//               <div className="price-summary">
//                 <div className="price-row">
//                   <span>Room Price ({Math.ceil((new Date(bookingData.checkOut) - new Date(bookingData.checkIn)) / (1000 * 60 * 60 * 24))} nights)</span>
//                   <span id="summary-room-price">₹{priceSummary.roomPrice.toLocaleString()}</span>
//                 </div>
//                 <div className="price-row">
//                   <span>Taxes & Fees</span>
//                   <span id="summary-taxes">₹{priceSummary.taxes.toLocaleString()}</span>
//                 </div>
//                 <div className="price-row price-total">
//                   <span>Total</span>
//                   <span id="summary-total">₹{priceSummary.total.toLocaleString()}</span>
//                 </div>
//               </div>

//               <button type="button" className="add-to-cart-btn" onClick={addToCart}>
//                 Add to Cart
//               </button>
//             </form>
//           </div>
//         )}
//       </div>

//       {/* Footer */}
//       <Footer />

//       {/* Toast Notification */}
//       {showToast && (
//         <div className="toast" id="toast">
//           {toastMessage}
//         </div>
//       )}
//     </div>
//   );
// };

// export default HotelWillowBanks;



// src/components/HotelWillowBanks.js
import React, { useState, useEffect } from 'react';
import './HotelWillowBanks.css';
import Header from './Header';
import Footer from './Footer';

const HotelWillowBanks = () => {
  const [activeTab, setActiveTab] = useState('rooms');
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [showGallery, setShowGallery] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [bookingData, setBookingData] = useState({
    checkIn: '',
    checkOut: '',
    adults: '2',
    children: '0'
  });
  const [priceSummary, setPriceSummary] = useState({
    roomPrice: 0,
    taxes: 0,
    total: 0
  });
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const roomTypes = {
    deluxe: { name: 'Deluxe Room', price: 8499 },
    executive: { name: 'Executive Suite', price: 12999 },
    presidential: { name: 'Presidential Suite', price: 24999 }
  };

  useEffect(() => {
    // Check login status
    const user = JSON.parse(localStorage.getItem('currentUser'));
    setIsLoggedIn(!!user);

    // default dates
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const nextWeek = new Date(today);
    nextWeek.setDate(nextWeek.getDate() + 5);

    setBookingData(prev => ({
      ...prev,
      checkIn: formatDateForInput(tomorrow),
      checkOut: formatDateForInput(nextWeek)
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (selectedRoom) calculatePrice();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedRoom, bookingData.checkIn, bookingData.checkOut]);

  const formatDateForInput = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const changeTab = (tabName) => setActiveTab(tabName);
  const selectRoom = (roomType) => setSelectedRoom(roomType);

  const calculatePrice = () => {
    if (!selectedRoom) return;
    const checkIn = new Date(bookingData.checkIn);
    const checkOut = new Date(bookingData.checkOut);
    const nights = Math.max(1, Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24)));
    const roomPrice = roomTypes[selectedRoom].price;
    const totalRoomPrice = roomPrice * nights;
    const taxes = +(totalRoomPrice * 0.18);
    const total = totalRoomPrice + taxes;

    setPriceSummary({
      roomPrice: totalRoomPrice,
      taxes,
      total
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // ======= Improved addToCart (the only behavior change you need) =======
  const addToCart = () => {
    if (!selectedRoom) {
      alert('Please select a room first');
      return;
    }

    const { checkIn, checkOut, adults, children } = bookingData;
    if (!checkIn || !checkOut) {
      alert('Please select check-in and check-out dates');
      return;
    }

    const roomName = roomTypes[selectedRoom].name;
    const roomPrice = roomTypes[selectedRoom].price;
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    const nights = Math.max(1, Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24)));
    const totalPrice = roomPrice * nights;

    const booking = {
      id: Date.now(),
      hotel: 'Hotel Willow Banks',
      room: roomName,
      location: 'Manali',
      img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
      checkIn,
      checkOut,
      guests: parseInt(adults, 10) + parseInt(children, 10),
      rooms: 1,
      price: roomPrice,
      totalPrice,
      nights
    };

    // Read currentUser from localStorage (handle 'currentuser' lowercase)
    let currentUser = null;
    try {
      currentUser = JSON.parse(localStorage.getItem('currentUser')) || JSON.parse(localStorage.getItem('currentuser'));
    } catch (e) {
      currentUser = null;
    }

    if (!currentUser) {
      currentUser = {
        fullName: 'Guest User',
        username: 'guest',
        email: 'guest@example.com',
        cart: []
      };
    }

    if (!Array.isArray(currentUser.cart)) currentUser.cart = [];

    // push booking
    currentUser.cart.push(booking);

    try {
      // persist canonical keys so Cart.jsx and other pages pick it up
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
      localStorage.setItem('staynest_cart', JSON.stringify(currentUser.cart));
      localStorage.setItem('cart', JSON.stringify(currentUser.cart));       // some variants
      localStorage.setItem('cartItems', JSON.stringify(currentUser.cart));  // older naming
      localStorage.setItem('lastCartUpdate', JSON.stringify({ time: Date.now() }));
    } catch (err) {
      console.error('Failed saving cart', err);
    }

    // notify other components in same tab (Header, Cart)
    window.dispatchEvent(new Event('cart-updated'));

    // show success toast (same UI you had)
    setToastMessage(`${roomName} added to cart successfully!`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };
  // ======= end addToCart =======

  const openGallery = () => {
    setShowGallery(true);
    document.body.style.overflow = 'hidden';
  };

  const closeGallery = () => {
    setShowGallery(false);
    document.body.style.overflow = '';
  };

  const handleCheckInChange = (e) => {
    const checkInDate = new Date(e.target.value);
    const minCheckOut = new Date(checkInDate);
    minCheckOut.setDate(minCheckOut.getDate() + 1);

    setBookingData(prev => ({
      ...prev,
      checkIn: e.target.value,
      checkOut: prev.checkOut < formatDateForInput(minCheckOut) ? formatDateForInput(minCheckOut) : prev.checkOut
    }));
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setIsLoggedIn(false);
    window.location.href = '/';
  };

  return (
    <div className="hotel-willow-banks">
      <Header isLoggedIn={isLoggedIn} onLogout={handleLogout} />

      <div className="hotel-container">
        <div className="hotel-header">
          <div>
            <h1 className="hotel-title">Hotel Willow Banks</h1>
            <div className="hotel-location">
              <i className="fas fa-map-marker-alt" />
              <span>Manali, Himachal Pradesh, India</span>
            </div>
            <div className="hotel-rating">
              <div className="rating-stars">
                <i className="fas fa-star" />
                <i className="fas fa-star" />
                <i className="fas fa-star" />
                <i className="fas fa-star" />
                <i className="fas fa-star-half-alt" />
              </div>
              <div className="rating-value">4.5</div>
              <div className="review-count">(1,247 reviews)</div>
            </div>
          </div>
          <div className="hotel-actions">
            <button className="action-btn">
              <i className="fas fa-share-alt" />
              <span>Share</span>
            </button>
            <button className="action-btn save">
              <i className="far fa-heart" />
              <span>Save</span>
            </button>
          </div>
        </div>

        <div className="hotel-gallery">
          <img
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80"
            alt="Hotel Willow Banks"
            className="main-image"
          />
          <button className="view-more-btn" onClick={openGallery}>
            <i className="fas fa-images" />
            <span>View More Photos</span>
          </button>
        </div>

        <div className="tabs">
          <div className={`tab ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => changeTab('overview')}>Overview</div>
          <div className={`tab ${activeTab === 'about' ? 'active' : ''}`} onClick={() => changeTab('about')}>About</div>
          <div className={`tab ${activeTab === 'rooms' ? 'active' : ''}`} onClick={() => changeTab('rooms')}>Rooms</div>
          <div className={`tab ${activeTab === 'accessibility' ? 'active' : ''}`} onClick={() => changeTab('accessibility')}>Accessibility</div>
          <div className={`tab ${activeTab === 'policies' ? 'active' : ''}`} onClick={() => changeTab('policies')}>Policies</div>
        </div>

        {activeTab === 'rooms' && (
          <div id="rooms" className="tab-content active">
            <div className="rooms-section">
              <h2>Select a Room</h2>
              <p className="rooms-subtitle">Choose from our variety of luxurious rooms and suites</p>

              {/* Deluxe Room */}
              <div className="room-card">
                <img src="https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=600&q=80" alt="Deluxe Room" className="room-image" />
                <div className="room-details">
                  <h3 className="room-type">Deluxe Room</h3>
                  <p className="room-description">Spacious room with a comfortable king-sized bed and modern amenities. Perfect for couples or solo travelers.</p>
                  <div className="room-features">
                    <span className="room-feature"><i className="fas fa-user" /> 2 Adults</span>
                    <span className="room-feature"><i className="fas fa-bed" /> 1 King Bed</span>
                    <span className="room-feature"><i className="fas fa-wifi" /> Free WiFi</span>
                    <span className="room-feature"><i className="fas fa-coffee" /> Breakfast Included</span>
                  </div>
                  <div className="room-price">₹8,499 per night</div>
                  <button className="select-room-btn" onClick={() => selectRoom('deluxe')}>Select Room</button>
                </div>
              </div>

              {/* Executive Suite */}
              <div className="room-card">
                <img src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=600&q=80" alt="Executive Suite" className="room-image" />
                <div className="room-details">
                  <h3 className="room-type">Executive Suite</h3>
                  <p className="room-description">Luxurious suite with separate living area, premium amenities, and stunning city views. Ideal for business travelers.</p>
                  <div className="room-features">
                    <span className="room-feature"><i className="fas fa-user" /> 3 Adults</span>
                    <span className="room-feature"><i className="fas fa-bed" /> 1 King Bed + 1 Sofa Bed</span>
                    <span className="room-feature"><i className="fas fa-wifi" /> Free WiFi</span>
                    <span className="room-feature"><i className="fas fa-tv" /> Smart TV</span>
                  </div>
                  <div className="room-price">₹12,999 per night</div>
                  <button className="select-room-btn" onClick={() => selectRoom('executive')}>Select Room</button>
                </div>
              </div>

              {/* Presidential Suite */}
              <div className="room-card">
                <img src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=600&q=80" alt="Presidential Suite" className="room-image" />
                <div className="room-details">
                  <h3 className="room-type">Presidential Suite</h3>
                  <p className="room-description">Our most luxurious offering with expansive space, premium finishes, personalized service, and exclusive amenities.</p>
                  <div className="room-features">
                    <span className="room-feature"><i className="fas fa-user" /> 4 Adults</span>
                    <span className="room-feature"><i className="fas fa-bed" /> 2 King Beds</span>
                    <span className="room-feature"><i className="fas fa-hot-tub" /> Jacuzzi</span>
                    <span className="room-feature"><i className="fas fa-concierge-bell" /> Butler Service</span>
                  </div>
                  <div className="room-price">₹24,999 per night</div>
                  <button className="select-room-btn" onClick={() => selectRoom('presidential')}>Select Room</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {selectedRoom && (
          <div id="booking-form" className="booking-form active">
            <h3>Complete Your Booking</h3>
            <form id="booking-details">
              <div className="form-group date-inputs">
                <div>
                  <label htmlFor="check-in">Check-In Date</label>
                  <input
                    type="date"
                    id="check-in"
                    name="checkIn"
                    value={bookingData.checkIn}
                    onChange={handleCheckInChange}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="check-out">Check-Out Date</label>
                  <input
                    type="date"
                    id="check-out"
                    name="checkOut"
                    value={bookingData.checkOut}
                    onChange={handleInputChange}
                    min={bookingData.checkIn ? formatDateForInput(new Date(new Date(bookingData.checkIn).getTime() + 86400000)) : ''}
                    required
                  />
                </div>
              </div>

              <div className="form-group guests-input">
                <div>
                  <label htmlFor="adults">Adults</label>
                  <select id="adults" name="adults" value={bookingData.adults} onChange={handleInputChange} required>
                    <option value="1">1 Adult</option>
                    <option value="2">2 Adults</option>
                    <option value="3">3 Adults</option>
                    <option value="4">4 Adults</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="children">Children</label>
                  <select id="children" name="children" value={bookingData.children} onChange={handleInputChange}>
                    <option value="0">0 Children</option>
                    <option value="1">1 Child</option>
                    <option value="2">2 Children</option>
                    <option value="3">3 Children</option>
                  </select>
                </div>
              </div>

              <div className="price-summary">
                <div className="price-row">
                  <span>Room Price ({Math.max(1, Math.ceil((new Date(bookingData.checkOut) - new Date(bookingData.checkIn)) / (1000 * 60 * 60 * 24)))} nights)</span>
                  <span id="summary-room-price">₹{priceSummary.roomPrice.toLocaleString()}</span>
                </div>
                <div className="price-row">
                  <span>Taxes & Fees</span>
                  <span id="summary-taxes">₹{priceSummary.taxes.toLocaleString()}</span>
                </div>
                <div className="price-row price-total">
                  <span>Total</span>
                  <span id="summary-total">₹{priceSummary.total.toLocaleString()}</span>
                </div>
              </div>

              <button type="button" className="add-to-cart-btn" onClick={addToCart}>Add to Cart</button>
            </form>
          </div>
        )}
      </div>

      <Footer />

      {showToast && (
        <div className="toast" id="toast">
          {toastMessage}
        </div>
      )}
    </div>
  );
};

export default HotelWillowBanks;























// // HotelWillowBanks.js
// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import './HotelWillowBanks.css';
// import Header from './Header';
// import Footer from './Footer';

// const HotelWillowBanks = () => {
//   const [activeTab, setActiveTab] = useState('rooms');
//   const [selectedRoom, setSelectedRoom] = useState(null);
//   const [showGallery, setShowGallery] = useState(false);
//   const [showToast, setShowToast] = useState(false);
//   const [toastMessage, setToastMessage] = useState('');
//   const [bookingData, setBookingData] = useState({
//     checkIn: '',
//     checkOut: '',
//     adults: '2',
//     children: '0'
//   });
//   const [priceSummary, setPriceSummary] = useState({
//     roomPrice: 0,
//     taxes: 0,
//     total: 0
//   });
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   const roomTypes = {
//     deluxe: { name: 'Deluxe Room', price: 8499 },
//     executive: { name: 'Executive Suite', price: 12999 },
//     presidential: { name: 'Presidential Suite', price: 24999 }
//   };

//   useEffect(() => {
//     // Check login status
//     const user = JSON.parse(localStorage.getItem('currentUser'));
//     setIsLoggedIn(!!user);

//     // Set default dates
//     const today = new Date();
//     const tomorrow = new Date(today);
//     tomorrow.setDate(tomorrow.getDate() + 1);
//     const nextWeek = new Date(today);
//     nextWeek.setDate(nextWeek.getDate() + 5);

//     setBookingData(prev => ({
//       ...prev,
//       checkIn: formatDate(tomorrow),
//       checkOut: formatDate(nextWeek)
//     }));
//   }, []);

//   useEffect(() => {
//     if (selectedRoom) {
//       calculatePrice();
//     }
//   }, [selectedRoom, bookingData.checkIn, bookingData.checkOut]);

//   const formatDate = (date) => {
//     const year = date.getFullYear();
//     const month = String(date.getMonth() + 1).padStart(2, '0');
//     const day = String(date.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   const changeTab = (tabName) => {
//     setActiveTab(tabName);
//   };

//   const selectRoom = (roomType) => {
//     setSelectedRoom(roomType);
//   };

//   const calculatePrice = () => {
//     if (!selectedRoom) return;

//     const checkIn = new Date(bookingData.checkIn);
//     const checkOut = new Date(bookingData.checkOut);
//     const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
    
//     if (nights <= 0) return;

//     const roomPrice = roomTypes[selectedRoom].price;
//     const totalRoomPrice = roomPrice * nights;
//     const taxes = totalRoomPrice * 0.18;
//     const total = totalRoomPrice + taxes;

//     setPriceSummary({
//       roomPrice: totalRoomPrice,
//       taxes: taxes,
//       total: total
//     });
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setBookingData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   // ======= Improved addToCart (only change you need) =======
//   const addToCart = () => {
//     if (!selectedRoom) {
//       alert('Please select a room first');
//       return;
//     }

//     const { checkIn, checkOut, adults, children } = bookingData;
//     if (!checkIn || !checkOut) {
//       alert('Please select check-in and check-out dates');
//       return;
//     }

//     const roomName = roomTypes[selectedRoom].name;
//     const roomPrice = roomTypes[selectedRoom].price;
//     const checkInDate = new Date(checkIn);
//     const checkOutDate = new Date(checkOut);
//     const nights = Math.max(1, Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24)));
//     const totalPrice = roomPrice * nights;

//     const booking = {
//       id: Date.now(),
//       hotel: 'Hotel Willow Banks',
//       room: roomName,
//       location: 'Manali',
//       img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
//       checkIn,
//       checkOut,
//       guests: parseInt(adults) + parseInt(children),
//       rooms: 1,
//       price: roomPrice,
//       totalPrice,
//       nights
//     };

//     // load currentUser (case-insensitive)
//     let currentUser = null;
//     try {
//       currentUser = JSON.parse(localStorage.getItem('currentUser')) || JSON.parse(localStorage.getItem('currentuser'));
//     } catch (e) {
//       currentUser = null;
//     }

//     if (!currentUser) {
//       currentUser = {
//         fullName: 'Guest User',
//         username: 'guest',
//         email: 'guest@example.com',
//         cart: []
//       };
//     }

//     if (!Array.isArray(currentUser.cart)) currentUser.cart = [];

//     // add booking
//     currentUser.cart.push(booking);

//     try {
//       // persist currentUser and multiple canonical cart keys
//       localStorage.setItem('currentUser', JSON.stringify(currentUser));
//       localStorage.setItem('staynest_cart', JSON.stringify(currentUser.cart));
//       localStorage.setItem('cart', JSON.stringify(currentUser.cart));
//       localStorage.setItem('cartItems', JSON.stringify(currentUser.cart));
//       // small timestamp marker for cross-tab storage listeners
//       localStorage.setItem('lastCartUpdate', JSON.stringify({ time: Date.now() }));
//     } catch (err) {
//       console.error('Failed saving cart', err);
//     }

//     // notify same-tab listeners (Header, etc.)
//     window.dispatchEvent(new Event('cart-updated'));

//     // show toast
//     setToastMessage(`${roomName} added to cart successfully!`);
//     setShowToast(true);
//     setTimeout(() => setShowToast(false), 3000);

//     // OPTIONAL: redirect to cart immediately
//     // if you want auto-redirect uncomment below:
//     // import useNavigate from react-router and call navigate('/cart')
//   };
//   // ======= end addToCart =======

//   const openGallery = () => {
//     setShowGallery(true);
//     document.body.style.overflow = 'hidden';
//   };

//   const closeGallery = () => {
//     setShowGallery(false);
//     document.body.style.overflow = '';
//   };

//   const handleCheckInChange = (e) => {
//     const checkInDate = new Date(e.target.value);
//     const minCheckOut = new Date(checkInDate);
//     minCheckOut.setDate(minCheckOut.getDate() + 1);
    
//     setBookingData(prev => ({
//       ...prev,
//       checkIn: e.target.value,
//       checkOut: prev.checkOut < formatDate(minCheckOut) ? formatDate(minCheckOut) : prev.checkOut
//     }));
//   };

//   const handleLogout = () => {
//     localStorage.removeItem('currentUser');
//     setIsLoggedIn(false);
//     window.location.href = '/';
//   };

//   return (
//     <div className="hotel-willow-banks">
//       {/* Header */}
//       <Header isLoggedIn={isLoggedIn} onLogout={handleLogout} />

//       {/* Hotel Details */}
//       <div className="hotel-container">
//         {/* Hotel Header */}
//         <div className="hotel-header">
//           <div>
//             <h1 className="hotel-title">Hotel Willow Banks</h1>
//             <div className="hotel-location">
//               <i className="fas fa-map-marker-alt"></i>
//               <span>Manali, Himachal Pradesh, India</span>
//             </div>
//             <div className="hotel-rating">
//               <div className="rating-stars">
//                 <i className="fas fa-star"></i>
//                 <i className="fas fa-star"></i>
//                 <i className="fas fa-star"></i>
//                 <i className="fas fa-star"></i>
//                 <i className="fas fa-star-half-alt"></i>
//               </div>
//               <div className="rating-value">4.5</div>
//               <div className="review-count">(1,247 reviews)</div>
//             </div>
//           </div>
//           <div className="hotel-actions">
//             <button className="action-btn">
//               <i className="fas fa-share-alt"></i>
//               <span>Share</span>
//             </button>
//             <button className="action-btn save">
//               <i className="far fa-heart"></i>
//               <span>Save</span>
//             </button>
//           </div>
//         </div>

//         {/* Hotel Gallery */}
//         <div className="hotel-gallery">
//           <img 
//             src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80" 
//             alt="Hotel Willow Banks" 
//             className="main-image" 
//           />
//           <button className="view-more-btn" onClick={openGallery}>
//             <i className="fas fa-images"></i>
//             <span>View More Photos</span>
//           </button>
//         </div>

//         {/* Tabs Navigation */}
//         <div className="tabs">
//           <div 
//             className={`tab ${activeTab === 'overview' ? 'active' : ''}`} 
//             onClick={() => changeTab('overview')}
//           >
//             Overview
//           </div>
//           <div 
//             className={`tab ${activeTab === 'about' ? 'active' : ''}`} 
//             onClick={() => changeTab('about')}
//           >
//             About
//           </div>
//           <div 
//             className={`tab ${activeTab === 'rooms' ? 'active' : ''}`} 
//             onClick={() => changeTab('rooms')}
//           >
//             Rooms
//           </div>
//           <div 
//             className={`tab ${activeTab === 'accessibility' ? 'active' : ''}`} 
//             onClick={() => changeTab('accessibility')}
//           >
//             Accessibility
//           </div>
//           <div 
//             className={`tab ${activeTab === 'policies' ? 'active' : ''}`} 
//             onClick={() => changeTab('policies')}
//           >
//             Policies
//           </div>
//         </div>

//         {/* Rooms Tab Content */}
//         {activeTab === 'rooms' && (
//           <div id="rooms" className="tab-content active">
//             <div className="rooms-section">
//               <h2>Select a Room</h2>
//               <p className="rooms-subtitle">Choose from our variety of luxurious rooms and suites</p>

//               {/* Deluxe Room */}
//               <div className="room-card">
//                 <img 
//                   src="https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80" 
//                   alt="Deluxe Room" 
//                   className="room-image" 
//                 />
//                 <div className="room-details">
//                   <h3 className="room-type">Deluxe Room</h3>
//                   <p className="room-description">
//                     Spacious room with a comfortable king-sized bed and modern amenities. Perfect for couples or solo travelers.
//                   </p>
//                   <div className="room-features">
//                     <span className="room-feature"><i className="fas fa-user"></i> 2 Adults</span>
//                     <span className="room-feature"><i className="fas fa-bed"></i> 1 King Bed</span>
//                     <span className="room-feature"><i className="fas fa-wifi"></i> Free WiFi</span>
//                     <span className="room-feature"><i className="fas fa-coffee"></i> Breakfast Included</span>
//                   </div>
//                   <div className="room-price">₹8,499 per night</div>
//                   <button className="select-room-btn" onClick={() => selectRoom('deluxe')}>
//                     Select Room
//                   </button>
//                 </div>
//               </div>

//               {/* Executive Suite */}
//               <div className="room-card">
//                 <img 
//                   src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80" 
//                   alt="Executive Suite" 
//                   className="room-image" 
//                 />
//                 <div className="room-details">
//                   <h3 className="room-type">Executive Suite</h3>
//                   <p className="room-description">
//                     Luxurious suite with separate living area, premium amenities, and stunning city views. Ideal for business travelers.
//                   </p>
//                   <div className="room-features">
//                     <span className="room-feature"><i className="fas fa-user"></i> 3 Adults</span>
//                     <span className="room-feature"><i className="fas fa-bed"></i> 1 King Bed + 1 Sofa Bed</span>
//                     <span className="room-feature"><i className="fas fa-wifi"></i> Free WiFi</span>
//                     <span className="room-feature"><i className="fas fa-tv"></i> Smart TV</span>
//                   </div>
//                   <div className="room-price">₹12,999 per night</div>
//                   <button className="select-room-btn" onClick={() => selectRoom('executive')}>
//                     Select Room
//                   </button>
//                 </div>
//               </div>

//               {/* Presidential Suite */}
//               <div className="room-card">
//                 <img 
//                   src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80" 
//                   alt="Presidential Suite" 
//                   className="room-image" 
//                 />
//                 <div className="room-details">
//                   <h3 className="room-type">Presidential Suite</h3>
//                   <p className="room-description">
//                     Our most luxurious offering with expansive space, premium finishes, personalized service, and exclusive amenities.
//                   </p>
//                   <div className="room-features">
//                     <span className="room-feature"><i className="fas fa-user"></i> 4 Adults</span>
//                     <span className="room-feature"><i className="fas fa-bed"></i> 2 King Beds</span>
//                     <span className="room-feature"><i className="fas fa-hot-tub"></i> Jacuzzi</span>
//                     <span className="room-feature"><i className="fas fa-concierge-bell"></i> Butler Service</span>
//                   </div>
//                   <div className="room-price">₹24,999 per night</div>
//                   <button className="select-room-btn" onClick={() => selectRoom('presidential')}>
//                     Select Room
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Booking Form */}
//         {selectedRoom && (
//           <div id="booking-form" className="booking-form active">
//             <h3>Complete Your Booking</h3>
//             <form id="booking-details">
//               <div className="form-group date-inputs">
//                 <div>
//                   <label htmlFor="check-in">Check-In Date</label>
//                   <input 
//                     type="date" 
//                     id="check-in" 
//                     name="checkIn"
//                     value={bookingData.checkIn}
//                     onChange={handleCheckInChange}
//                     required 
//                   />
//                 </div>
//                 <div>
//                   <label htmlFor="check-out">Check-Out Date</label>
//                   <input 
//                     type="date" 
//                     id="check-out" 
//                     name="checkOut"
//                     value={bookingData.checkOut}
//                     onChange={handleInputChange}
//                     min={bookingData.checkIn ? formatDate(new Date(new Date(bookingData.checkIn).getTime() + 86400000)) : ''}
//                     required 
//                   />
//                 </div>
//               </div>

//               <div className="form-group guests-input">
//                 <div>
//                   <label htmlFor="adults">Adults</label>
//                   <select 
//                     id="adults" 
//                     name="adults"
//                     value={bookingData.adults}
//                     onChange={handleInputChange}
//                     required
//                   >
//                     <option value="1">1 Adult</option>
//                     <option value="2">2 Adults</option>
//                     <option value="3">3 Adults</option>
//                     <option value="4">4 Adults</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label htmlFor="children">Children</label>
//                   <select 
//                     id="children" 
//                     name="children"
//                     value={bookingData.children}
//                     onChange={handleInputChange}
//                   >
//                     <option value="0">0 Children</option>
//                     <option value="1">1 Child</option>
//                     <option value="2">2 Children</option>
//                     <option value="3">3 Children</option>
//                   </select>
//                 </div>
//               </div>

//               <div className="price-summary">
//                 <div className="price-row">
//                   <span>Room Price ({Math.ceil((new Date(bookingData.checkOut) - new Date(bookingData.checkIn)) / (1000 * 60 * 60 * 24))} nights)</span>
//                   <span id="summary-room-price">₹{priceSummary.roomPrice.toLocaleString()}</span>
//                 </div>
//                 <div className="price-row">
//                   <span>Taxes & Fees</span>
//                   <span id="summary-taxes">₹{priceSummary.taxes.toLocaleString()}</span>
//                 </div>
//                 <div className="price-row price-total">
//                   <span>Total</span>
//                   <span id="summary-total">₹{priceSummary.total.toLocaleString()}</span>
//                 </div>
//               </div>

//               <button type="button" className="add-to-cart-btn" onClick={addToCart}>
//                 Add to Cart
//               </button>
//             </form>
//           </div>
//         )}
//       </div>

//       {/* Footer */}
//       <Footer />

//       {/* Toast Notification */}
//       {showToast && (
//         <div className="toast" id="toast">
//           {toastMessage}
//         </div>
//       )}
//     </div>
//   );
// };

// export default HotelWillowBanks;

