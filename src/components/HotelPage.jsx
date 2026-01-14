// // src/components/HotelPage.jsx
// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import './HotelPage.css';

// const HotelPage = () => {
//   const [cart, setCart] = useState([]);
//   const [showGalleryModal, setShowGalleryModal] = useState(false);
//   const [showCartModal, setShowCartModal] = useState(false);
//   const [activeTab, setActiveTab] = useState('Overview');
//   const [searchData, setSearchData] = useState({
//     destination: 'Delhi, India (DEL-Indira Gandhi International Airport)',
//     checkIn: '2023-11-02',
//     checkOut: '2023-11-03',
//     travelers: '2 travellers, 1 room'
//   });

//   // Rooms data
//   const rooms = [
//     {
//       id: 1,
//       title: 'Deluxe Room',
//       description: 'Spacious room with a comfortable king-sized bed and modern amenities. Perfect for couples or solo travelers.',
//       image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
//       price: 8499,
//       features: [
//         { icon: 'fas fa-user-friends', text: '2 Adults' },
//         { icon: 'fas fa-bed', text: '1 King Bed' },
//         { icon: 'fas fa-wifi', text: 'Free WiFi' },
//         { icon: 'fas fa-utensils', text: 'Breakfast Included' }
//       ]
//     },
//     {
//       id: 2,
//       title: 'Executive Suite',
//       description: 'Luxurious suite with separate living area, premium amenities, and stunning city views. Ideal for business travelers.',
//       image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
//       price: 12999,
//       features: [
//         { icon: 'fas fa-user-friends', text: '3 Adults' },
//         { icon: 'fas fa-bed', text: '1 King Bed + 1 Sofa Bed' },
//         { icon: 'fas fa-wifi', text: 'Free WiFi' },
//         { icon: 'fas fa-tv', text: 'Smart TV' }
//       ]
//     },
//     {
//       id: 3,
//       title: 'Presidential Suite',
//       description: 'Our most luxurious offering with expansive space, premium finishes, personalized service, and exclusive amenities.',
//       image: 'https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
//       price: 24999,
//       features: [
//         { icon: 'fas fa-user-friends', text: '4 Adults' },
//         { icon: 'fas fa-bed', text: '2 King Beds' },
//         { icon: 'fas fa-hot-tub', text: 'Jacuzzi' },
//         { icon: 'fas fa-concierge-bell', text: 'Butler Service' }
//       ]
//     },
//     {
//       id: 4,
//       title: 'Family Suite',
//       description: 'Perfect for families with children, featuring interconnected rooms, kid-friendly amenities, and plenty of space.',
//       image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
//       price: 15999,
//       features: [
//         { icon: 'fas fa-user-friends', text: '5 Adults' },
//         { icon: 'fas fa-bed', text: '2 Queen Beds + 1 Single' },
//         { icon: 'fas fa-gamepad', text: 'Kids Play Area' },
//         { icon: 'fas fa-tv', text: 'Family Channels' }
//       ]
//     },
//     {
//       id: 5,
//       title: 'Business Room',
//       description: 'Designed for productivity with a dedicated workspace, high-speed internet, and business center access.',
//       image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
//       price: 10499,
//       features: [
//         { icon: 'fas fa-user-friends', text: '2 Adults' },
//         { icon: 'fas fa-bed', text: '1 King Bed' },
//         { icon: 'fas fa-wifi', text: 'High-Speed WiFi' },
//         { icon: 'fas fa-print', text: 'Printer Access' }
//       ]
//     },
//     {
//       id: 6,
//       title: 'Honeymoon Suite',
//       description: 'Romantic getaway with special amenities, champagne on arrival, and breathtaking views for newlyweds.',
//       image: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
//       price: 18999,
//       features: [
//         { icon: 'fas fa-user-friends', text: '2 Adults' },
//         { icon: 'fas fa-bed', text: '1 King Bed' },
//         { icon: 'fas fa-wine-bottle', text: 'Champagne' },
//         { icon: 'fas fa-heart', text: 'Romantic Decor' }
//       ]
//     }
//   ];

//   // Gallery images
//   const galleryImages = [
//     'https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
//     'https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
//     'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
//     'https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
//     'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
//     'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
//     'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
//     'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
//     'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
//     'https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
//     'https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
//     'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
//   ];

//   // Add room to cart
//   const addToCart = (room) => {
//     const roomWithId = { ...room, cartId: Date.now() };
//     setCart(prevCart => [...prevCart, roomWithId]);
//   };

//   // Remove item from cart
//   const removeFromCart = (cartId) => {
//     setCart(prevCart => prevCart.filter(item => item.cartId !== cartId));
//   };

//   // Calculate cart total
//   const cartTotal = cart.reduce((total, item) => total + item.price, 0);

//   // Handle search
//   const handleSearch = () => {
//     alert(`Searching for hotels in ${searchData.destination} from ${searchData.checkIn} to ${searchData.checkOut} for ${searchData.travelers}`);
//   };

//   // Handle input changes
//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setSearchData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   // Tabs
//   const tabs = ['Overview', 'About', 'Rooms', 'Accessibility', 'Policies'];

//   return (
//     <>
//       {/* Top Bar */}
//       <div className="top-bar">
//         <div className="top-bar-content">
//           <span>Welcome to StayNest - Book your perfect stay today!</span>
//           <span>Contact: support@staynest.com</span>
//         </div>
//       </div>

//       {/* Header Navigation */}
//       <header>
//         <div className="nav-container">
//           <Link to="/" className="logo">Stay<span>Nest</span></Link>
//           <nav>
//             <ul>
//               <li><Link to="/">Home</Link></li>
//               <li><Link to="/hotels">Hotels</Link></li>
//               <li><Link to="/account">Account</Link></li>
//               <li><Link to="/blog">Blog</Link></li>
//               <li className="cart-icon" onClick={() => setShowCartModal(true)}>
//                 <a href="#cart">Cart <span className="cart-count">{cart.length}</span></a>
//               </li>
//               <li><Link to="/dashboard">Dashboard</Link></li>
//             </ul>
//           </nav>
//           <div className="auth-buttons">
//             <Link to="/login" className="btn btn-login">Login</Link>
//             <Link to="/signup" className="btn btn-signup">Sign Up</Link>
//           </div>
//         </div>
//       </header>

//       {/* Search Section */}
//       <section className="search-section">
//         <div className="search-container">
//           <h2 className="search-title">Where to?</h2>
//           <div className="search-form">
//             <div className="form-group">
//               <label htmlFor="destination">Destination</label>
//               <input 
//                 type="text" 
//                 id="destination" 
//                 name="destination"
//                 value={searchData.destination}
//                 onChange={handleInputChange}
//                 readOnly 
//               />
//             </div>
//             <div className="form-group">
//               <label htmlFor="check-in">Check-in</label>
//               <input 
//                 type="date" 
//                 id="check-in" 
//                 name="checkIn"
//                 value={searchData.checkIn}
//                 onChange={handleInputChange}
//               />
//             </div>
//             <div className="form-group">
//               <label htmlFor="check-out">Check-out</label>
//               <input 
//                 type="date" 
//                 id="check-out" 
//                 name="checkOut"
//                 value={searchData.checkOut}
//                 onChange={handleInputChange}
//               />
//             </div>
//             <div className="form-group">
//               <label htmlFor="travelers">Travellers & Rooms</label>
//               <select 
//                 id="travelers" 
//                 name="travelers"
//                 value={searchData.travelers}
//                 onChange={handleInputChange}
//               >
//                 <option>2 travellers, 1 room</option>
//                 <option>1 traveller, 1 room</option>
//                 <option>2 travellers, 2 rooms</option>
//                 <option>3 travellers, 1 room</option>
//                 <option>3 travellers, 2 rooms</option>
//               </select>
//             </div>
//             <button className="search-btn" onClick={handleSearch}>Search Hotels</button>
//           </div>
//         </div>
//       </section>

//       {/* Hotel Details */}
//       <section className="hotel-details">
//         <div className="hotel-header">
//           <div>
//             <h1 className="hotel-title">Luxury Grand Hotel</h1>
//             <div className="hotel-location">
//               <i className="fas fa-map-marker-alt"></i>
//               <span>The Leela Palace New Delhi</span>
//             </div>
//             <div className="hotel-rating">
//               <i className="fas fa-star"></i>
//               <span>4.8 (2,417 reviews)</span>
//             </div>
//           </div>
//           <div className="hotel-actions">
//             <button className="action-btn">
//               <i className="fas fa-share-alt"></i>
//               <span>Share</span>
//             </button>
//             <button className="action-btn">
//               <i className="fas fa-heart"></i>
//               <span>Save</span>
//             </button>
//           </div>
//         </div>

//         {/* Image Gallery */}
//         <div className="image-gallery">
//           <div className="gallery-main">
//             <div className="gallery-img main-img"></div>
//             <div className="gallery-img"></div>
//             <div className="gallery-img"></div>
//             <div className="gallery-img"></div>
//             <div className="gallery-img"></div>
//           </div>
//           <button className="view-more-btn" onClick={() => setShowGalleryModal(true)}>
//             <i className="fas fa-images"></i>
//             <span>View More Photos</span>
//           </button>
//         </div>

//         {/* Tabs */}
//         <div className="tabs">
//           {tabs.map(tab => (
//             <div 
//               key={tab}
//               className={`tab ${activeTab === tab ? 'active' : ''}`}
//               onClick={() => setActiveTab(tab)}
//             >
//               {tab}
//             </div>
//           ))}
//         </div>

//         {/* Tab Content */}
//         <div className="tab-content">
//           <h2>Select a Room</h2>
//           <p style={{ margin: '1rem 0', color: '#666' }}>Choose from our variety of luxurious rooms and suites</p>

//           {/* Room Cards */}
//           {rooms.map(room => (
//             <RoomCard 
//               key={room.id}
//               room={room}
//               onAddToCart={addToCart}
//             />
//           ))}
//         </div>
//       </section>

//       {/* Image Gallery Modal */}
//       {showGalleryModal && (
//         <div className="modal" onClick={() => setShowGalleryModal(false)}>
//           <div className="modal-content" onClick={(e) => e.stopPropagation()}>
//             <span className="close-modal" onClick={() => setShowGalleryModal(false)}>&times;</span>
//             <h2 className="modal-title">Hotel Gallery</h2>
//             <div className="gallery-grid">
//               {galleryImages.map((image, index) => (
//                 <div key={index} className="gallery-item">
//                   <img src={image} alt={`Hotel ${index + 1}`} />
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Cart Modal */}
//       {showCartModal && (
//         <div className="cart-modal">
//           <div className="cart-header">
//             <h2 className="cart-title">Your Cart</h2>
//             <span className="close-cart" onClick={() => setShowCartModal(false)}>&times;</span>
//           </div>
//           <div className="cart-items">
//             {cart.length === 0 ? (
//               <div className="empty-cart">
//                 <i className="fas fa-shopping-cart"></i>
//                 <p>Your cart is empty</p>
//               </div>
//             ) : (
//               cart.map(item => (
//                 <div key={item.cartId} className="cart-item">
//                   <div className="cart-item-img">
//                     <img src={item.image} alt={item.title} />
//                   </div>
//                   <div className="cart-item-details">
//                     <div className="cart-item-title">{item.title}</div>
//                     <div className="cart-item-price">₹{item.price}</div>
//                   </div>
//                   <div className="remove-item" onClick={() => removeFromCart(item.cartId)}>
//                     <i className="fas fa-times"></i>
//                   </div>
//                 </div>
//               ))
//             )}
//           </div>
//           <div className="cart-footer">
//             <div className="cart-total">
//               <span>Total:</span>
//               <span>₹{cartTotal}</span>
//             </div>
//             <button className="checkout-btn">Proceed to Checkout</button>
//           </div>
//         </div>
//       )}

//       {/* Footer */}
//       <footer>
//         <div className="footer-container">
//           <div className="footer-col">
//             <h3>StayNest</h3>
//             <p>Book your perfect stay with us. We offer the best hotels and accommodations worldwide.</p>
//             <div className="social-links">
//               <a href="#"><i className="fab fa-facebook-f"></i></a>
//               <a href="#"><i className="fab fa-twitter"></i></a>
//               <a href="#"><i className="fab fa-instagram"></i></a>
//               <a href="#"><i className="fab fa-linkedin-in"></i></a>
//             </div>
//           </div>
//           <div className="footer-col">
//             <h3>Quick Links</h3>
//             <Link to="/">Home</Link>
//             <Link to="/hotels">Hotels</Link>
//             <Link to="/destinations">Destinations</Link>
//             <Link to="/deals">Deals & Offers</Link>
//             <Link to="/blog">Blog</Link>
//           </div>
//           <div className="footer-col">
//             <h3>Support</h3>
//             <Link to="/about">About Us</Link>
//             <Link to="/contact">Contact Us</Link>
//             <Link to="/faq">FAQs</Link>
//             <Link to="/terms">Terms of Service</Link>
//             <Link to="/privacy">Privacy Policy</Link>
//           </div>
//           <div className="footer-col">
//             <h3>Contact Info</h3>
//             <p><i className="fas fa-envelope"></i> support@staynest.com</p>
//             <p><i className="fas fa-phone"></i> +1 (555) 123-4567</p>
//             <p><i className="fas fa-map-marker-alt"></i> 123 Hotel Street, Tourism City</p>
//           </div>
//         </div>
//         <div className="copyright">
//           &copy; 2023 StayNest. All rights reserved.
//         </div>
//       </footer>
//     </>
//   );
// };

// // Room Card Component
// const RoomCard = ({ room, onAddToCart }) => {
//   const [buttonText, setButtonText] = useState('Select Room');
//   const [buttonColor, setButtonColor] = useState('#a03ce7');

//   const handleAddToCart = () => {
//     onAddToCart(room);
//     setButtonText('Added to Cart!');
//     setButtonColor('#10b981');
    
//     setTimeout(() => {
//       setButtonText('Select Room');
//       setButtonColor('#a03ce7');
//     }, 2000);
//   };

//   return (
//     <div className="room-card">
//       <div className="room-img">
//         <img src={room.image} alt={room.title} />
//       </div>
//       <div className="room-details">
//         <h3 className="room-title">{room.title}</h3>
//         <p>{room.description}</p>
//         <div className="room-features">
//           {room.features.map((feature, index) => (
//             <div key={index} className="room-feature">
//               <i className={feature.icon}></i>
//               <span>{feature.text}</span>
//             </div>
//           ))}
//         </div>
//         <div className="room-price">
//           <div className="price">₹{room.price}</div>
//           <div className="price-period">per night</div>
//           <button 
//             className="select-room-btn" 
//             onClick={handleAddToCart}
//             style={{ background: buttonColor }}
//           >
//             {buttonText}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HotelPage;








// src/components/HotelPage.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './HotelPage.css';

const HotelPage = () => {
  const [cart, setCart] = useState([]);
  const [showGalleryModal, setShowGalleryModal] = useState(false);
  const [showCartModal, setShowCartModal] = useState(false);
  const [activeTab, setActiveTab] = useState('Overview');

  // Cart functionality
  const addToCart = (room, price, image) => {
    const newItem = { room, price, image, id: Date.now() };
    setCart(prevCart => [...prevCart, newItem]);
  };

  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const cartTotal = cart.reduce((total, item) => total + item.price, 0);

  // Search form functionality
  const handleSearch = () => {
    const destination = document.getElementById('destination')?.value;
    const checkIn = document.getElementById('check-in')?.value;
    const checkOut = document.getElementById('check-out')?.value;
    const travelers = document.getElementById('travelers')?.value;
    
    alert(`Searching for hotels in ${destination} from ${checkIn} to ${checkOut} for ${travelers}`);
  };

  // Tab functionality
  const tabs = ['Overview', 'About', 'Rooms', 'Accessibility', 'Policies'];

  // Initialize cart from localStorage on component mount
  useEffect(() => {
    const savedCart = localStorage.getItem('staynest_cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('staynest_cart', JSON.stringify(cart));
  }, [cart]);

  return (
    <>
      {/* Top Bar */}
      <div className="top-bar">
        <div className="top-bar-content">
          <span>Welcome to StayNest - Book your perfect stay today!</span>
          <span>Contact: support@staynest.com</span>
        </div>
      </div>

      {/* Header Navigation */}
      <header>
        <div className="nav-container">
          <div className="logo">Stay<span>Nest</span></div>
          <nav>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><a href="#">Hotels</a></li>
              <li><a href="#">Account</a></li>
              <li><Link to="/blog">Blog</Link></li>
              <li className="cart-icon" onClick={() => setShowCartModal(true)}>
                <a href="#cart">Cart <span className="cart-count">{cart.length}</span></a>
              </li>
              <li><Link to="/dashboard">Dashboard</Link></li>
            </ul>
          </nav>
          <div className="auth-buttons">
            <a href="#" className="btn btn-login">Login</a>
            <a href="#" className="btn btn-signup">Sign Up</a>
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
              <input 
                type="text" 
                id="destination" 
                defaultValue="Delhi, India (DEL-Indira Gandhi International Airport)" 
                readOnly 
              />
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
              <select id="travelers" defaultValue="2 travellers, 1 room">
                <option>2 travellers, 1 room</option>
                <option>1 traveller, 1 room</option>
                <option>2 travellers, 2 rooms</option>
                <option>3 travellers, 1 room</option>
                <option>3 travellers, 2 rooms</option>
              </select>
            </div>
            <button className="search-btn" onClick={handleSearch}>Search Hotels</button>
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

        {/* Tabs */}
        <div className="tabs">
          {tabs.map(tab => (
            <div 
              key={tab}
              className={`tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </div>
          ))}
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          <h2>Select a Room</h2>
          <p style={{ margin: '1rem 0', color: '#666' }}>Choose from our variety of luxurious rooms and suites</p>

          {/* Room Cards */}
          <div className="room-card">
            <div className="room-img">
              <img src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Deluxe Room" />
            </div>
            <div className="room-details">
              <h3 className="room-title">Deluxe Room</h3>
              <p>Spacious room with a comfortable king-sized bed and modern amenities. Perfect for couples or solo travelers.</p>
              <div className="room-features">
                <div className="room-feature">
                  <i className="fas fa-user-friends"></i>
                  <span>2 Adults</span>
                </div>
                <div className="room-feature">
                  <i className="fas fa-bed"></i>
                  <span>1 King Bed</span>
                </div>
                <div className="room-feature">
                  <i className="fas fa-wifi"></i>
                  <span>Free WiFi</span>
                </div>
                <div className="room-feature">
                  <i className="fas fa-utensils"></i>
                  <span>Breakfast Included</span>
                </div>
              </div>
              <div className="room-price">
                <div className="price">₹8,499</div>
                <div className="price-period">per night</div>
                <button 
                  className="select-room-btn" 
                  onClick={() => addToCart('Deluxe Room', 8499, 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80')}
                >
                  Select Room
                </button>
              </div>
            </div>
          </div>

          <div className="room-card">
            <div className="room-img">
              <img src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Executive Suite" />
            </div>
            <div className="room-details">
              <h3 className="room-title">Executive Suite</h3>
              <p>Luxurious suite with separate living area, premium amenities, and stunning city views. Ideal for business travelers.</p>
              <div className="room-features">
                <div className="room-feature">
                  <i className="fas fa-user-friends"></i>
                  <span>3 Adults</span>
                </div>
                <div className="room-feature">
                  <i className="fas fa-bed"></i>
                  <span>1 King Bed + 1 Sofa Bed</span>
                </div>
                <div className="room-feature">
                  <i className="fas fa-wifi"></i>
                  <span>Free WiFi</span>
                </div>
                <div className="room-feature">
                  <i className="fas fa-tv"></i>
                  <span>Smart TV</span>
                </div>
              </div>
              <div className="room-price">
                <div className="price">₹12,999</div>
                <div className="price-period">per night</div>
                <button 
                  className="select-room-btn" 
                  onClick={() => addToCart('Executive Suite', 12999, 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80')}
                >
                  Select Room
                </button>
              </div>
            </div>
          </div>

          <div className="room-card">
            <div className="room-img">
              <img src="https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Presidential Suite" />
            </div>
            <div className="room-details">
              <h3 className="room-title">Presidential Suite</h3>
              <p>Our most luxurious offering with expansive space, premium finishes, personalized service, and exclusive amenities.</p>
              <div className="room-features">
                <div className="room-feature">
                  <i className="fas fa-user-friends"></i>
                  <span>4 Adults</span>
                </div>
                <div className="room-feature">
                  <i className="fas fa-bed"></i>
                  <span>2 King Beds</span>
                </div>
                <div className="room-feature">
                  <i className="fas fa-hot-tub"></i>
                  <span>Jacuzzi</span>
                </div>
                <div className="room-feature">
                  <i className="fas fa-concierge-bell"></i>
                  <span>Butler Service</span>
                </div>
              </div>
              <div className="room-price">
                <div className="price">₹24,999</div>
                <div className="price-period">per night</div>
                <button 
                  className="select-room-btn" 
                  onClick={() => addToCart('Presidential Suite', 24999, 'https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80')}
                >
                  Select Room
                </button>
              </div>
            </div>
          </div>

          {/* Additional Room Types */}
          <div className="room-card">
            <div className="room-img">
              <img src="https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Family Suite" />
            </div>
            <div className="room-details">
              <h3 className="room-title">Family Suite</h3>
              <p>Perfect for families with children, featuring interconnected rooms, kid-friendly amenities, and plenty of space.</p>
              <div className="room-features">
                <div className="room-feature">
                  <i className="fas fa-user-friends"></i>
                  <span>5 Adults</span>
                </div>
                <div className="room-feature">
                  <i className="fas fa-bed"></i>
                  <span>2 Queen Beds + 1 Single</span>
                </div>
                <div className="room-feature">
                  <i className="fas fa-gamepad"></i>
                  <span>Kids Play Area</span>
                </div>
                <div className="room-feature">
                  <i className="fas fa-tv"></i>
                  <span>Family Channels</span>
                </div>
              </div>
              <div className="room-price">
                <div className="price">₹15,999</div>
                <div className="price-period">per night</div>
                <button 
                  className="select-room-btn" 
                  onClick={() => addToCart('Family Suite', 15999, 'https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80')}
                >
                  Select Room
                </button>
              </div>
            </div>
          </div>

          <div className="room-card">
            <div className="room-img">
              <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Business Room" />
            </div>
            <div className="room-details">
              <h3 className="room-title">Business Room</h3>
              <p>Designed for productivity with a dedicated workspace, high-speed internet, and business center access.</p>
              <div className="room-features">
                <div className="room-feature">
                  <i className="fas fa-user-friends"></i>
                  <span>2 Adults</span>
                </div>
                <div className="room-feature">
                  <i className="fas fa-bed"></i>
                  <span>1 King Bed</span>
                </div>
                <div className="room-feature">
                  <i className="fas fa-wifi"></i>
                  <span>High-Speed WiFi</span>
                </div>
                <div className="room-feature">
                  <i className="fas fa-print"></i>
                  <span>Printer Access</span>
                </div>
              </div>
              <div className="room-price">
                <div className="price">₹10,499</div>
                <div className="price-period">per night</div>
                <button 
                  className="select-room-btn" 
                  onClick={() => addToCart('Business Room', 10499, 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80')}
                >
                  Select Room
                </button>
              </div>
            </div>
          </div>

          <div className="room-card">
            <div className="room-img">
              <img src="https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Honeymoon Suite" />
            </div>
            <div className="room-details">
              <h3 className="room-title">Honeymoon Suite</h3>
              <p>Romantic getaway with special amenities, champagne on arrival, and breathtaking views for newlyweds.</p>
              <div className="room-features">
                <div className="room-feature">
                  <i className="fas fa-user-friends"></i>
                  <span>2 Adults</span>
                </div>
                <div className="room-feature">
                  <i className="fas fa-bed"></i>
                  <span>1 King Bed</span>
                </div>
                <div className="room-feature">
                  <i className="fas fa-wine-bottle"></i>
                  <span>Champagne</span>
                </div>
                <div className="room-feature">
                  <i className="fas fa-heart"></i>
                  <span>Romantic Decor</span>
                </div>
              </div>
              <div className="room-price">
                <div className="price">₹18,999</div>
                <div className="price-period">per night</div>
                <button 
                  className="select-room-btn" 
                  onClick={() => addToCart('Honeymoon Suite', 18999, 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80')}
                >
                  Select Room
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Gallery Modal */}
      {showGalleryModal && (
        <div className="modal" style={{display: 'block'}} onClick={() => setShowGalleryModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="close-modal" onClick={() => setShowGalleryModal(false)}>&times;</span>
            <h2 className="modal-title">Hotel Gallery</h2>
            <div className="gallery-grid">
              <div className="gallery-item">
                <img src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Hotel Room" />
              </div>
              <div className="gallery-item">
                <img src="https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Hotel Bathroom" />
              </div>
              <div className="gallery-item">
                <img src="https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Hotel Lobby" />
              </div>
              <div className="gallery-item">
                <img src="https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Hotel Pool" />
              </div>
              <div className="gallery-item">
                <img src="https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Hotel Restaurant" />
              </div>
              <div className="gallery-item">
                <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Hotel Exterior" />
              </div>
              <div className="gallery-item">
                <img src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Hotel Suite" />
              </div>
              <div className="gallery-item">
                <img src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Hotel Gym" />
              </div>
              <div className="gallery-item">
                <img src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Hotel Bar" />
              </div>
              <div className="gallery-item">
                <img src="https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Hotel Spa" />
              </div>
              <div className="gallery-item">
                <img src="https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Hotel Conference Room" />
              </div>
              <div className="gallery-item">
                <img src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Hotel Balcony" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cart Modal */}
      {showCartModal && (
        <div className="cart-modal" style={{display: 'block'}}>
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
                    <img src={item.image} alt={item.room} />
                  </div>
                  <div className="cart-item-details">
                    <div className="cart-item-title">{item.room}</div>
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
              <span>₹{cartTotal}</span>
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
              <a href="#"><i className="fab fa-facebook-f"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>
          <div className="footer-col">
            <h3>Quick Links</h3>
            <a href="#">Home</a>
            <a href="#">Hotels</a>
            <a href="#">Destinations</a>
            <a href="#">Deals & Offers</a>
            <a href="#">Blog</a>
          </div>
          <div className="footer-col">
            <h3>Support</h3>
            <a href="#">About Us</a>
            <a href="#">Contact Us</a>
            <a href="#">FAQs</a>
            <a href="#">Terms of Service</a>
            <a href="#">Privacy Policy</a>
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
    </>
  );
};

export default HotelPage;


















