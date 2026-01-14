// import React, { useState, useEffect } from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import './App.css';
// import Header from './components/Header';
// import Hero from './components/Hero';
// import SearchResults from './components/SearchResults';
// import Offers from './components/offers';
// import Destinations from './components/Destinations';
// import PopularDestinations from './components/PopularDestinations';
// import DomesticDestinations from './components/DomesticDestinations';
// import FAQ from './components/FAQ';
// import Footer from './components/Footer';
// import WelcomeModal from './components/WelcomeModal';
// import HotelDetails from './components/HotelDetails';
// import SignUp from './components/SignUp';
// import Login from './components/Login';
// import Dashboard from './components/Dashboard';
// import Hotels from './components/Hotels';
// import ManaliHotels from './components/ManaliHotels';
// import HotelWillowBanks from './components/HotelWillowBanks'; // Import HotelWillowBanks
// import Cart from './components/Cart'; 

// /* Protected Route Component */
// const ProtectedRoute = ({ children }) => {
//   const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
//   return isLoggedIn ? children : <Navigate to="/login" />;
// };

// /* Example hotel data (kept from your original file) */
// const hotels = [
//   {
//     name: "Taj Mahal Palace",
//     city: "Mumbai",
//     category: "Hotels",
//     img: "https://upload.wikimedia.org/wikipedia/commons/4/4d/Taj_Mahal_Palace_Hotel%2C_Mumbai%2C_India.jpg",
//     availableFrom: "2025-01-01",
//     availableTo: "2025-12-31",
//     desc: "Luxury heritage hotel with sea views."
//   },
//   {
//     name: "Regenta Hotel",
//     city: "Jaipur",
//     category: "Hotels",
//     img: "https://s7ap1.scene7.com/is/image/incredibleindia/hawa-mahal-jaipur-rajasthan-city-1-hero?qlt=82&ts=1742200253577",
//     availableFrom: "2025-02-01",
//     availableTo: "2025-12-31",
//     desc: "Elegant hotel near Hawa Mahal."
//   },
//   {
//     name: "Mountain View Retreat",
//     city: "Manali",
//     category: "Hotels",
//     img: "https://upload.wikimedia.org/wikipedia/commons/d/d8/Manali_Himachal_Pradesh.jpg",
//     availableFrom: "2025-03-01",
//     availableTo: "2025-10-30",
//     desc: "Peaceful mountain stay with scenic views."
//   },
//   {
//     name: "Beachside Resort",
//     city: "Goa",
//     category: "Hotels",
//     img: "https://upload.wikimedia.org/wikipedia/commons/5/5f/Palolem_Beach_Goa.jpg",
//     availableFrom: "2025-01-15",
//     availableTo: "2025-12-15",
//     desc: "Relaxing stay near the beach."
//   },
//   {
//     name: "The Leela Palace",
//     city: "New Delhi",
//     category: "Hotels",
//     img: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/65119080.jpg?k=aa3d3f7e25b97d0da10a6c93be68b61fe1b67e3167e9c06839150f8714598062&o=&hp=1",
//     availableFrom: "2025-04-01",
//     availableTo: "2025-12-31",
//     desc: "5-star hotel in central Delhi."
//   }
// ];

// function App() {
//   const [showWelcomeModal, setShowWelcomeModal] = useState(false);
//   const [searchResults, setSearchResults] = useState([]);
//   const [showResults, setShowResults] = useState(false);
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   // Check if we should show welcome modal and update login state
//   useEffect(() => {
//     const loggedInStatus = localStorage.getItem('isLoggedIn') === 'true';
//     setIsLoggedIn(loggedInStatus);
    
//     const hasSeenModal = localStorage.getItem('hasSeenWelcomeModal');
    
//     if (!loggedInStatus && !hasSeenModal) {
//       setShowWelcomeModal(true);
//     }
//   }, []);

//   const handleSearch = (placeInput, dateInput, categoryInput) => {
//     const filteredHotels = hotels.filter(hotel => {
//       const placeMatch = hotel.city.toLowerCase().includes(placeInput.toLowerCase()) || 
//                         hotel.name.toLowerCase().includes(placeInput.toLowerCase());
//       const categoryMatch = categoryInput === "All Categories" || hotel.category === categoryInput;
//       const dateMatch = !dateInput || (dateInput >= hotel.availableFrom && dateInput <= hotel.availableTo);
//       return placeMatch && categoryMatch && dateMatch;
//     });

//     setSearchResults(filteredHotels);
//     setShowResults(true);
    
//     // Scroll to results
//     setTimeout(() => {
//       document.getElementById('search-results')?.scrollIntoView({ behavior: 'smooth' });
//     }, 100);
//   };

//   const handleCloseWelcomeModal = () => {
//     setShowWelcomeModal(false);
//     localStorage.setItem('hasSeenWelcomeModal', 'true');
//   };

//   const handleLogout = () => {
//     localStorage.removeItem('isLoggedIn');
//     setIsLoggedIn(false);
//   };

//   return (
//     <Router>
//       <div className="App">
//         <Routes>
//           {/* Home Page Route */}
//           <Route path="/" element={
//             <>
//               {showWelcomeModal && (
//                 <WelcomeModal onClose={handleCloseWelcomeModal} />
//               )}

//               {/* Welcome Bar */}
//               <div className="welcome-bar">
//                 <div className="welcome-text">Book your perfect stay today</div>
//                 <div className="contact-info">Contact: support@staynest.com</div>
//               </div>

//               {/* Header with props */}
//               <Header isLoggedIn={isLoggedIn} onLogout={handleLogout} />
              
//               <Hero onSearch={handleSearch} />
              
//               {/* Search Results Section */}
//               {showResults && (
//                 <SearchResults results={searchResults} />
//               )}

//               <Offers />
//               <Destinations />
//               <PopularDestinations />
//               <DomesticDestinations />
//               <FAQ />
//               <Footer />
//             </>
//           } />
          
//           {/* Hotel Details Page Route */}
//           <Route path="/hotel-details" element={<HotelDetails />} />
          
//           {/* Hotels Page Route */}
//           <Route path="/hotels" element={<Hotels />} />

//           {/* Manali Hotels Page Route */}
//           <Route path="/manali-hotels" element={<ManaliHotels />} />

//           {/* Hotel Willow Banks Page Route */}
//           <Route path="/hotel/willow-banks" element={<HotelWillowBanks />} />

//           {/* Cart Page Route */}
//           <Route path="/cart" element={<Cart />} />
          
//           {/* Sign Up Page Route */}
//           <Route path="/signup" element={<SignUp setIsLoggedIn={setIsLoggedIn} />} />
          
//           {/* Login Page Route */}
//           <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
          
//           {/* Protected Dashboard Page Route */}
//           <Route 
//             path="/dashboard" 
//             element={
//               <ProtectedRoute>
//                 <Dashboard />
//               </ProtectedRoute>
//             } 
//           />
          
//           {/* Catch all route - redirect to home */}
//           <Route path="*" element={
//             <div style={{ padding: '50px', textAlign: 'center' }}>
//               <h2>Page Not Found</h2>
//               <p>The page you're looking for doesn't exist.</p>
//               <button onClick={() => window.location.href = '/'}>Go to Home</button>
//             </div>
//           } />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;







// import React, { useState, useEffect } from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import './App.css';
// import Header from './components/Header';
// import Hero from './components/Hero';
// import SearchResults from './components/SearchResults';
// import Offers from './components/offers';
// import Destinations from './components/Destinations';
// import PopularDestinations from './components/PopularDestinations';
// import DomesticDestinations from './components/DomesticDestinations';
// import FAQ from './components/FAQ';
// import Footer from './components/Footer';
// import WelcomeModal from './components/WelcomeModal';
// import HotelDetails from './components/HotelDetails';
// import SignUp from './components/SignUp';
// import Login from './components/Login';
// import Dashboard from './components/Dashboard';
// import Hotels from './components/Hotels';
// import ManaliHotels from './components/ManaliHotels';
// import HotelWillowBanks from './components/HotelWillowBanks';
// import Cart from './components/Cart';

// // NEW: import Regenta page component
// import Regenta from './components/Regenta';

// /* Protected Route Component */
// const ProtectedRoute = ({ children }) => {
//   const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
//   return isLoggedIn ? children : <Navigate to="/login" />;
// };

// /* Example hotel data (kept from your original file) */
// const hotels = [
//   {
//     name: "Taj Mahal Palace",
//     city: "Mumbai",
//     category: "Hotels",
//     img: "https://upload.wikimedia.org/wikipedia/commons/4/4d/Taj_Mahal_Palace_Hotel%2C_Mumbai%2C_India.jpg",
//     availableFrom: "2025-01-01",
//     availableTo: "2025-12-31",
//     desc: "Luxury heritage hotel with sea views."
//   },
//   {
//     name: "Regenta Hotel",
//     city: "Jaipur",
//     category: "Hotels",
//     img: "https://s7ap1.scene7.com/is/image/incredibleindia/hawa-mahal-jaipur-rajasthan-city-1-hero?qlt=82&ts=1742200253577",
//     availableFrom: "2025-02-01",
//     availableTo: "2025-12-31",
//     desc: "Elegant hotel near Hawa Mahal."
//   },
//   {
//     name: "Mountain View Retreat",
//     city: "Manali",
//     category: "Hotels",
//     img: "https://upload.wikimedia.org/wikipedia/commons/d/d8/Manali_Himachal_Pradesh.jpg",
//     availableFrom: "2025-03-01",
//     availableTo: "2025-10-30",
//     desc: "Peaceful mountain stay with scenic views."
//   },
//   {
//     name: "Beachside Resort",
//     city: "Goa",
//     category: "Hotels",
//     img: "https://upload.wikimedia.org/wikipedia/commons/5/5f/Palolem_Beach_Goa.jpg",
//     availableFrom: "2025-01-15",
//     availableTo: "2025-12-15",
//     desc: "Relaxing stay near the beach."
//   },
//   {
//     name: "The Leela Palace",
//     city: "New Delhi",
//     category: "Hotels",
//     img: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/65119080.jpg?k=aa3d3f7e25b97d0da10a6c93be68b61fe1b67e3167e9c06839150f8714598062&o=&hp=1",
//     availableFrom: "2025-04-01",
//     availableTo: "2025-12-31",
//     desc: "5-star hotel in central Delhi."
//   }
// ];

// function App() {
//   const [showWelcomeModal, setShowWelcomeModal] = useState(false);
//   const [searchResults, setSearchResults] = useState([]);
//   const [showResults, setShowResults] = useState(false);
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   // Check if we should show welcome modal and update login state
//   useEffect(() => {
//     const loggedInStatus = localStorage.getItem('isLoggedIn') === 'true';
//     setIsLoggedIn(loggedInStatus);
    
//     const hasSeenModal = localStorage.getItem('hasSeenWelcomeModal');
    
//     if (!loggedInStatus && !hasSeenModal) {
//       setShowWelcomeModal(true);
//     }
//   }, []);

//   const handleSearch = (placeInput, dateInput, categoryInput) => {
//     const filteredHotels = hotels.filter(hotel => {
//       const placeMatch = hotel.city.toLowerCase().includes(placeInput.toLowerCase()) || 
//                         hotel.name.toLowerCase().includes(placeInput.toLowerCase());
//       const categoryMatch = categoryInput === "All Categories" || hotel.category === categoryInput;
//       const dateMatch = !dateInput || (dateInput >= hotel.availableFrom && dateInput <= hotel.availableTo);
//       return placeMatch && categoryMatch && dateMatch;
//     });

//     setSearchResults(filteredHotels);
//     setShowResults(true);
    
//     // Scroll to results
//     setTimeout(() => {
//       document.getElementById('search-results')?.scrollIntoView({ behavior: 'smooth' });
//     }, 100);
//   };

//   const handleCloseWelcomeModal = () => {
//     setShowWelcomeModal(false);
//     localStorage.setItem('hasSeenWelcomeModal', 'true');
//   };

//   const handleLogout = () => {
//     localStorage.removeItem('isLoggedIn');
//     setIsLoggedIn(false);
//   };

//   return (
//     <Router>
//       <div className="App">
//         <Routes>
//           {/* Home Page Route */}
//           <Route path="/" element={
//             <>
//               {showWelcomeModal && (
//                 <WelcomeModal onClose={handleCloseWelcomeModal} />
//               )}

//               {/* Welcome Bar */}
//               <div className="welcome-bar">
//                 <div className="welcome-text">Book your perfect stay today</div>
//                 <div className="contact-info">Contact: support@staynest.com</div>
//               </div>

//               {/* Header with props */}
//               <Header isLoggedIn={isLoggedIn} onLogout={handleLogout} />
              
//               <Hero onSearch={handleSearch} />
              
//               {/* Search Results Section */}
//               {showResults && (
//                 <SearchResults results={searchResults} />
//               )}

//               <Offers />
//               <Destinations />
//               <PopularDestinations />
//               <DomesticDestinations />
//               <FAQ />
//               <Footer />
//             </>
//           } />
          
//           {/* NEW: Regenta route */}
//           <Route path="/regenta" element={<Regenta />} />

//           {/* Hotel Details Page Route */}
//           <Route path="/hotel-details" element={<HotelDetails />} />
          
//           {/* Hotels Page Route */}
//           <Route path="/hotels" element={<Hotels />} />

//           {/* Manali Hotels Page Route */}
//           <Route path="/manali-hotels" element={<ManaliHotels />} />

//           {/* Hotel Willow Banks Page Route */}
//           <Route path="/hotel/willow-banks" element={<HotelWillowBanks />} />

//           {/* Cart Page Route */}
//           <Route path="/cart" element={<Cart />} />
          
//           {/* Sign Up Page Route */}
//           <Route path="/signup" element={<SignUp setIsLoggedIn={setIsLoggedIn} />} />
          
//           {/* Login Page Route */}
//           <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
          
//           {/* Protected Dashboard Page Route */}
//           <Route 
//             path="/dashboard" 
//             element={
//               <ProtectedRoute>
//                 <Dashboard />
//               </ProtectedRoute>
//             } 
//           />
          
//           {/* Catch all route - redirect to home */}
//           <Route path="*" element={
//             <div style={{ padding: '50px', textAlign: 'center' }}>
//               <h2>Page Not Found</h2>
//               <p>The page you're looking for doesn't exist.</p>
//               <button onClick={() => window.location.href = '/'}>Go to Home</button>
//             </div>
//           } />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;



































// // src/App.js
// import React, { useState, useEffect } from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import './App.css';
// import Header from './components/Header';
// import Hero from './components/Hero';
// import SearchResults from './components/SearchResults';
// import Offers from './components/offers';
// import Destinations from './components/Destinations';
// import PopularDestinations from './components/PopularDestinations';
// import DomesticDestinations from './components/DomesticDestinations';
// import FAQ from './components/FAQ';
// import Footer from './components/Footer';
// import WelcomeModal from './components/WelcomeModal';
// import HotelDetails from './components/HotelDetails';
// import SignUp from './components/SignUp';
// import Login from './components/Login';
// import Dashboard from './components/Dashboard';
// import Hotels from './components/Hotels';
// import ManaliHotels from './components/ManaliHotels';
// import HotelWillowBanks from './components/HotelWillowBanks';
// import Cart from './components/Cart';

// // NEW: import Regenta page component
// import Regenta from './components/Regenta';

// // NEW: import Blog page component
// import Blog from './components/Blog';

// /* Protected Route Component */
// const ProtectedRoute = ({ children }) => {
//   const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
//   return isLoggedIn ? children : <Navigate to="/login" />;
// };

// /* Example hotel data (kept from your original file) */
// const hotels = [
//   {
//     name: "Taj Mahal Palace",
//     city: "Mumbai",
//     category: "Hotels",
//     img: "https://upload.wikimedia.org/wikipedia/commons/4/4d/Taj_Mahal_Palace_Hotel%2C_Mumbai%2C_India.jpg",
//     availableFrom: "2025-01-01",
//     availableTo: "2025-12-31",
//     desc: "Luxury heritage hotel with sea views."
//   },
//   {
//     name: "Regenta Hotel",
//     city: "Jaipur",
//     category: "Hotels",
//     img: "https://s7ap1.scene7.com/is/image/incredibleindia/hawa-mahal-jaipur-rajasthan-city-1-hero?qlt=82&ts=1742200253577",
//     availableFrom: "2025-02-01",
//     availableTo: "2025-12-31",
//     desc: "Elegant hotel near Hawa Mahal."
//   },
//   {
//     name: "Mountain View Retreat",
//     city: "Manali",
//     category: "Hotels",
//     img: "https://upload.wikimedia.org/wikipedia/commons/d/d8/Manali_Himachal_Pradesh.jpg",
//     availableFrom: "2025-03-01",
//     availableTo: "2025-10-30",
//     desc: "Peaceful mountain stay with scenic views."
//   },
//   {
//     name: "Beachside Resort",
//     city: "Goa",
//     category: "Hotels",
//     img: "https://upload.wikimedia.org/wikipedia/commons/5/5f/Palolem_Beach_Goa.jpg",
//     availableFrom: "2025-01-15",
//     availableTo: "2025-12-15",
//     desc: "Relaxing stay near the beach."
//   },
//   {
//     name: "The Leela Palace",
//     city: "New Delhi",
//     category: "Hotels",
//     img: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/65119080.jpg?k=aa3d3f7e25b97d0da10a6c93be68b61fe1b67e3167e9c06839150f8714598062&o=&hp=1",
//     availableFrom: "2025-04-01",
//     availableTo: "2025-12-31",
//     desc: "5-star hotel in central Delhi."
//   }
// ];

// function App() {
//   const [showWelcomeModal, setShowWelcomeModal] = useState(false);
//   const [searchResults, setSearchResults] = useState([]);
//   const [showResults, setShowResults] = useState(false);
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   // Check if we should show welcome modal and update login state
//   useEffect(() => {
//     const loggedInStatus = localStorage.getItem('isLoggedIn') === 'true';
//     setIsLoggedIn(loggedInStatus);
    
//     const hasSeenModal = localStorage.getItem('hasSeenWelcomeModal');
    
//     if (!loggedInStatus && !hasSeenModal) {
//       setShowWelcomeModal(true);
//     }
//   }, []);

//   const handleSearch = (placeInput, dateInput, categoryInput) => {
//     const filteredHotels = hotels.filter(hotel => {
//       const placeMatch = hotel.city.toLowerCase().includes(placeInput.toLowerCase()) || 
//                         hotel.name.toLowerCase().includes(placeInput.toLowerCase());
//       const categoryMatch = categoryInput === "All Categories" || hotel.category === categoryInput;
//       const dateMatch = !dateInput || (dateInput >= hotel.availableFrom && dateInput <= hotel.availableTo);
//       return placeMatch && categoryMatch && dateMatch;
//     });

//     setSearchResults(filteredHotels);
//     setShowResults(true);
    
//     // Scroll to results
//     setTimeout(() => {
//       document.getElementById('search-results')?.scrollIntoView({ behavior: 'smooth' });
//     }, 100);
//   };

//   const handleCloseWelcomeModal = () => {
//     setShowWelcomeModal(false);
//     localStorage.setItem('hasSeenWelcomeModal', 'true');
//   };

//   const handleLogout = () => {
//     localStorage.removeItem('isLoggedIn');
//     setIsLoggedIn(false);
//   };

//   return (
//     <Router>
//       <div className="App">
//         <Routes>
//           {/* Home Page Route */}
//           <Route path="/" element={
//             <>
//               {showWelcomeModal && (
//                 <WelcomeModal onClose={handleCloseWelcomeModal} />
//               )}

//               {/* Welcome Bar */}
//               <div className="welcome-bar">
//                 <div className="welcome-text">Book your perfect stay today</div>
//                 <div className="contact-info">Contact: support@staynest.com</div>
//               </div>

//               {/* Header with props */}
//               <Header isLoggedIn={isLoggedIn} onLogout={handleLogout} />
              
//               <Hero onSearch={handleSearch} />
              
//               {/* Search Results Section */}
//               {showResults && (
//                 <SearchResults results={searchResults} />
//               )}

//               <Offers />
//               <Destinations />
//               <PopularDestinations />
//               <DomesticDestinations />
//               <FAQ />
//               <Footer />
//             </>
//           } />
          
//           {/* NEW: Regenta route */}
//           <Route path="/regenta" element={<Regenta />} />

//           {/* NEW: Blog route */}
//           <Route path="/blog" element={<Blog />} />

//           {/* Hotel Details Page Route */}
//           <Route path="/hotel-details" element={<HotelDetails />} />
          
//           {/* Hotels Page Route */}
//           <Route path="/hotels" element={<Hotels />} />

//           {/* Manali Hotels Page Route */}
//           <Route path="/manali-hotels" element={<ManaliHotels />} />

//           {/* Hotel Willow Banks Page Route */}
//           <Route path="/hotel/willow-banks" element={<HotelWillowBanks />} />

//           {/* Cart Page Route */}
//           <Route path="/cart" element={<Cart />} />
          
//           {/* Sign Up Page Route */}
//           <Route path="/signup" element={<SignUp setIsLoggedIn={setIsLoggedIn} />} />
          
//           {/* Login Page Route */}
//           <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
          
//           {/* Protected Dashboard Page Route */}
//           <Route 
//             path="/dashboard" 
//             element={
//               <ProtectedRoute>
//                 <Dashboard />
//               </ProtectedRoute>
//             } 
//           />
          
//           {/* Catch all route - redirect to home */}
//           <Route path="*" element={
//             <div style={{ padding: '50px', textAlign: 'center' }}>
//               <h2>Page Not Found</h2>
//               <p>The page you're looking for doesn't exist.</p>
//               <button onClick={() => window.location.href = '/'}>Go to Home</button>
//             </div>
//           } />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;









// // src/App.js
// import React, { useState, useEffect } from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import './App.css';
// import Header from './components/Header';
// import Hero from './components/Hero';
// import SearchResults from './components/SearchResults';
// import Offers from './components/offers';
// import Destinations from './components/Destinations';
// import PopularDestinations from './components/PopularDestinations';
// import DomesticDestinations from './components/DomesticDestinations';
// import FAQ from './components/FAQ';
// import Footer from './components/Footer';
// import WelcomeModal from './components/WelcomeModal';
// import HotelDetails from './components/HotelDetails';
// import SignUp from './components/SignUp';
// import Login from './components/Login';
// import Dashboard from './components/Dashboard';
// import Hotels from './components/Hotels';
// import ManaliHotels from './components/ManaliHotels';
// import HotelWillowBanks from './components/HotelWillowBanks';
// import Cart from './components/Cart';
// import Regenta from './components/Regenta';
// import Blog from './components/Blog';

// /* Protected Route Component */
// const ProtectedRoute = ({ children }) => {
//   const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
//   return isLoggedIn ? children : <Navigate to="/login" />;
// };

// /* Example hotel data */
// const hotels = [
//   {
//     name: "Taj Mahal Palace",
//     city: "Mumbai",
//     category: "Hotels",
//     img: "https://upload.wikimedia.org/wikipedia/commons/4/4d/Taj_Mahal_Palace_Hotel%2C_Mumbai%2C_India.jpg",
//     availableFrom: "2025-01-01",
//     availableTo: "2025-12-31",
//     desc: "Luxury heritage hotel with sea views."
//   },
//   {
//     name: "Regenta Hotel",
//     city: "Jaipur",
//     category: "Hotels",
//     img: "https://s7ap1.scene7.com/is/image/incredibleindia/hawa-mahal-jaipur-rajasthan-city-1-hero?qlt=82&ts=1742200253577",
//     availableFrom: "2025-02-01",
//     availableTo: "2025-12-31",
//     desc: "Elegant hotel near Hawa Mahal."
//   },
//   {
//     name: "Mountain View Retreat",
//     city: "Manali",
//     category: "Hotels",
//     img: "https://upload.wikimedia.org/wikipedia/commons/d/d8/Manali_Himachal_Pradesh.jpg",
//     availableFrom: "2025-03-01",
//     availableTo: "2025-10-30",
//     desc: "Peaceful mountain stay with scenic views."
//   },
//   {
//     name: "Beachside Resort",
//     city: "Goa",
//     category: "Hotels",
//     img: "https://upload.wikimedia.org/wikipedia/commons/5/5f/Palolem_Beach_Goa.jpg",
//     availableFrom: "2025-01-15",
//     availableTo: "2025-12-15",
//     desc: "Relaxing stay near the beach."
//   },
//   {
//     name: "The Leela Palace",
//     city: "New Delhi",
//     category: "Hotels",
//     img: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/65119080.jpg?k=aa3d3f7e25b97d0da10a6c93be68b61fe1b67e3167e9c06839150f8714598062&o=&hp=1",
//     availableFrom: "2025-04-01",
//     availableTo: "2025-12-31",
//     desc: "5-star hotel in central Delhi."
//   }
// ];

// function App() {
//   const [showWelcomeModal, setShowWelcomeModal] = useState(false);
//   const [searchResults, setSearchResults] = useState([]);
//   const [showResults, setShowResults] = useState(false);
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   // Check if we should show welcome modal and update login state
//   useEffect(() => {
//     const loggedInStatus = localStorage.getItem('isLoggedIn') === 'true';
//     setIsLoggedIn(loggedInStatus);
    
//     const hasSeenModal = localStorage.getItem('hasSeenWelcomeModal');
    
//     if (!loggedInStatus && !hasSeenModal) {
//       setShowWelcomeModal(true);
//     }
//   }, []);

//   const handleSearch = (placeInput, dateInput, categoryInput) => {
//     const filteredHotels = hotels.filter(hotel => {
//       const placeMatch = hotel.city.toLowerCase().includes(placeInput.toLowerCase()) || 
//                         hotel.name.toLowerCase().includes(placeInput.toLowerCase());
//       const categoryMatch = categoryInput === "All Categories" || hotel.category === categoryInput;
//       const dateMatch = !dateInput || (dateInput >= hotel.availableFrom && dateInput <= hotel.availableTo);
//       return placeMatch && categoryMatch && dateMatch;
//     });

//     setSearchResults(filteredHotels);
//     setShowResults(true);
    
//     // Scroll to results
//     setTimeout(() => {
//       document.getElementById('search-results')?.scrollIntoView({ behavior: 'smooth' });
//     }, 100);
//   };

//   const handleCloseWelcomeModal = () => {
//     setShowWelcomeModal(false);
//     localStorage.setItem('hasSeenWelcomeModal', 'true');
//   };

//   const handleLogout = () => {
//     localStorage.removeItem('isLoggedIn');
//     setIsLoggedIn(false);
//   };

//   return (
//     <Router>
//       <div className="App">
//         <Routes>
//           {/* Home Page Route */}
//           <Route path="/" element={
//             <>
//               {showWelcomeModal && (
//                 <WelcomeModal onClose={handleCloseWelcomeModal} />
//               )}

//               {/* Welcome Bar */}
//               <div className="welcome-bar">
//                 <div className="welcome-text">Book your perfect stay today</div>
//                 <div className="contact-info">Contact: support@staynest.com</div>
//               </div>

//               {/* Header with props */}
//               <Header isLoggedIn={isLoggedIn} onLogout={handleLogout} />
              
//               <Hero onSearch={handleSearch} />
              
//               {/* Search Results Section */}
//               {showResults && (
//                 <SearchResults results={searchResults} />
//               )}

//               <Offers />
//               <Destinations />
//               <PopularDestinations />
//               <DomesticDestinations />
//               <FAQ />
//               <Footer />
//             </>
//           } />
          
//           {/* Blog Page Route */}
//           <Route path="/blog" element={
//             <>
//               {/* Welcome Bar for Blog Page */}
//               <div className="welcome-bar">
//                 <div className="welcome-text">Book your perfect stay today</div>
//                 <div className="contact-info">Contact: support@staynest.com</div>
//               </div>

//               {/* Header for Blog Page */}
//               <Header isLoggedIn={isLoggedIn} onLogout={handleLogout} />
              
//               <Blog />
//             </>
//           } />

//           {/* Regenta route */}
//           <Route path="/regenta" element={<Regenta />} />

//           {/* Hotel Details Page Route */}
//           <Route path="/hotel-details" element={<HotelDetails />} />
          
//           {/* Hotels Page Route */}
//           <Route path="/hotels" element={<Hotels />} />

//           {/* Manali Hotels Page Route */}
//           <Route path="/manali-hotels" element={<ManaliHotels />} />

//           {/* Hotel Willow Banks Page Route */}
//           <Route path="/hotel/willow-banks" element={<HotelWillowBanks />} />

//           {/* Cart Page Route */}
//           <Route path="/cart" element={<Cart />} />
          
//           {/* Sign Up Page Route */}
//           <Route path="/signup" element={<SignUp setIsLoggedIn={setIsLoggedIn} />} />
          
//           {/* Login Page Route */}
//           <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
          
//           {/* Protected Dashboard Page Route */}
//           <Route 
//             path="/dashboard" 
//             element={
//               <ProtectedRoute>
//                 <Dashboard />
//               </ProtectedRoute>
//             } 
//           />
          
//           {/* Catch all route - redirect to home */}
//           <Route path="*" element={
//             <div style={{ padding: '50px', textAlign: 'center' }}>
//               <h2>Page Not Found</h2>
//               <p>The page you're looking for doesn't exist.</p>
//               <button onClick={() => window.location.href = '/'}>Go to Home</button>
//             </div>
//           } />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;





// src/App.js
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import SearchResults from './components/SearchResults';
import Offers from './components/offers';
import Destinations from './components/Destinations';
import PopularDestinations from './components/PopularDestinations';
import DomesticDestinations from './components/DomesticDestinations';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import WelcomeModal from './components/WelcomeModal';
import HotelDetails from './components/HotelDetails';
import SignUp from './components/SignUp';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Hotels from './components/Hotels';
import ManaliHotels from './components/ManaliHotels';
import HotelWillowBanks from './components/HotelWillowBanks';
import Cart from './components/Cart';
import Regenta from './components/Regenta';
import Blog from './components/Blog';
import HotelPage from './components/HotelPage'; // Add this import

/* Protected Route Component */
const ProtectedRoute = ({ children }) => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  return isLoggedIn ? children : <Navigate to="/login" />;
};

/* Example hotel data */
const hotels = [
  {
    id: 1,
    name: "Taj Mahal Palace",
    city: "Mumbai",
    category: "Hotels",
    img: "https://upload.wikimedia.org/wikipedia/commons/4/4d/Taj_Mahal_Palace_Hotel%2C_Mumbai%2C_India.jpg",
    availableFrom: "2025-01-01",
    availableTo: "2025-12-31",
    desc: "Luxury heritage hotel with sea views."
  },
  {
    id: 2,
    name: "Regenta Hotel",
    city: "Jaipur",
    category: "Hotels",
    img: "https://s7ap1.scene7.com/is/image/incredibleindia/hawa-mahal-jaipur-rajasthan-city-1-hero?qlt=82&ts=1742200253577",
    availableFrom: "2025-02-01",
    availableTo: "2025-12-31",
    desc: "Elegant hotel near Hawa Mahal."
  },
  {
    id: 3,
    name: "Mountain View Retreat",
    city: "Manali",
    category: "Hotels",
    img: "https://upload.wikimedia.org/wikipedia/commons/d/d8/Manali_Himachal_Pradesh.jpg",
    availableFrom: "2025-03-01",
    availableTo: "2025-10-30",
    desc: "Peaceful mountain stay with scenic views."
  },
  {
    id: 4,
    name: "Beachside Resort",
    city: "Goa",
    category: "Hotels",
    img: "https://upload.wikimedia.org/wikipedia/commons/5/5f/Palolem_Beach_Goa.jpg",
    availableFrom: "2025-01-15",
    availableTo: "2025-12-15",
    desc: "Relaxing stay near the beach."
  },
  {
    id: 5,
    name: "The Leela Palace",
    city: "New Delhi",
    category: "Hotels",
    img: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/65119080.jpg?k=aa3d3f7e25b97d0da10a6c93be68b61fe1b67e3167e9c06839150f8714598062&o=&hp=1",
    availableFrom: "2025-04-01",
    availableTo: "2025-12-31",
    desc: "5-star hotel in central Delhi."
  }
];

function App() {
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check if we should show welcome modal and update login state
  useEffect(() => {
    const loggedInStatus = localStorage.getItem('isLoggedIn') === 'true';
    setIsLoggedIn(loggedInStatus);
    
    const hasSeenModal = localStorage.getItem('hasSeenWelcomeModal');
    
    if (!loggedInStatus && !hasSeenModal) {
      setShowWelcomeModal(true);
    }
  }, []);

  const handleSearch = (placeInput, dateInput, categoryInput) => {
    const filteredHotels = hotels.filter(hotel => {
      const placeMatch = hotel.city.toLowerCase().includes(placeInput.toLowerCase()) || 
                        hotel.name.toLowerCase().includes(placeInput.toLowerCase());
      const categoryMatch = categoryInput === "All Categories" || hotel.category === categoryInput;
      const dateMatch = !dateInput || (dateInput >= hotel.availableFrom && dateInput <= hotel.availableTo);
      return placeMatch && categoryMatch && dateMatch;
    });

    setSearchResults(filteredHotels);
    setShowResults(true);
    
    // Scroll to results
    setTimeout(() => {
      document.getElementById('search-results')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleCloseWelcomeModal = () => {
    setShowWelcomeModal(false);
    localStorage.setItem('hasSeenWelcomeModal', 'true');
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    setIsLoggedIn(false);
  };

  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Home Page Route */}
          <Route path="/" element={
            <>
              {showWelcomeModal && (
                <WelcomeModal onClose={handleCloseWelcomeModal} />
              )}

              {/* Welcome Bar */}
              <div className="welcome-bar">
                <div className="welcome-text">Book your perfect stay today</div>
                <div className="contact-info">Contact: support@staynest.com</div>
              </div>

              {/* Header with props */}
              <Header isLoggedIn={isLoggedIn} onLogout={handleLogout} />
              
              <Hero onSearch={handleSearch} />
              
              {/* Search Results Section */}
              {showResults && (
                <SearchResults results={searchResults} />
              )}

              <Offers />
              <Destinations />
              <PopularDestinations />
              <DomesticDestinations />
              <FAQ />
              <Footer />
            </>
          } />
          
          {/* NEW: HotelPage route for The Leela Palace */}
          <Route path="/hotel/leela-palace" element={<HotelPage />} />

          {/* Blog Page Route */}
          <Route path="/blog" element={
            <>
              {/* Welcome Bar for Blog Page */}
              <div className="welcome-bar">
                <div className="welcome-text">Book your perfect stay today</div>
                <div className="contact-info">Contact: support@staynest.com</div>
              </div>

              {/* Header for Blog Page */}
              <Header isLoggedIn={isLoggedIn} onLogout={handleLogout} />
              
              <Blog />
            </>
          } />

          {/* Regenta route */}
          <Route path="/regenta" element={<Regenta />} />

          {/* Hotel Details Page Route */}
          <Route path="/hotel-details" element={<HotelDetails />} />
          
          {/* Hotels Page Route */}
          <Route path="/hotels" element={<Hotels />} />

          {/* Manali Hotels Page Route */}
          <Route path="/manali-hotels" element={<ManaliHotels />} />

          {/* Hotel Willow Banks Page Route */}
          <Route path="/hotel/willow-banks" element={<HotelWillowBanks />} />

          {/* Cart Page Route */}
          <Route path="/cart" element={<Cart />} />
          
          {/* Sign Up Page Route */}
          <Route path="/signup" element={<SignUp setIsLoggedIn={setIsLoggedIn} />} />
          
          {/* Login Page Route */}
          <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
          
          {/* Protected Dashboard Page Route */}
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
          
          {/* Catch all route - redirect to home */}
          <Route path="*" element={
            <div style={{ padding: '50px', textAlign: 'center' }}>
              <h2>Page Not Found</h2>
              <p>The page you're looking for doesn't exist.</p>
              <button onClick={() => window.location.href = '/'}>Go to Home</button>
            </div>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;