// // src/components/Cart.jsx
// import React, { useEffect, useState } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import { readJSON, writeJSON } from '../utils/storage';
// import './Cart.css'; // create this file (CSS from your cart.html)

// /*
//   This component:
//   - Loads cart from currentUser.cart if present, else from staynest_cart.
//   - Persists updates back to currentUser and staynest_cart.
//   - Dispatches 'cart-updated' event on change so Header updates.
// */

// const PROMO_CODE = 'STAYNEST10';

// function formatDate(dateString) {
//   if (!dateString) return '';
//   const date = new Date(dateString);
//   const day = String(date.getDate()).padStart(2, '0');
//   const month = String(date.getMonth() + 1).padStart(2, '0');
//   const year = date.getFullYear();
//   return `${day}-${month}-${year}`;
// }

// export default function Cart() {
//   const nav = useNavigate();
//   const [cart, setCart] = useState([]);
//   const [discountFrac, setDiscountFrac] = useState(0);
//   const [toast, setToast] = useState({ show: false, text: '', color: '#4CAF50' });
//   const [promoInput, setPromoInput] = useState('');

//   useEffect(() => {
//     const cu = readJSON('currentUser', null) || readJSON('currentuser', null);
//     if (cu && Array.isArray(cu.cart)) {
//       setCart(cu.cart);
//       writeJSON('staynest_cart', cu.cart);
//     } else {
//       const c = readJSON('staynest_cart', []);
//       setCart(Array.isArray(c) ? c : []);
//     }
//   }, []);

//   useEffect(() => {
//     // persist into currentUser if present
//     const cu = readJSON('currentUser', null) || readJSON('currentuser', null);
//     if (cu) {
//       cu.cart = cart;
//       writeJSON('currentUser', cu);
//     }
//     writeJSON('staynest_cart', cart);
//     // notify header and other listeners
//     window.dispatchEvent(new Event('cart-updated'));
//   }, [cart]);

//   const showToast = (text, color = '#4CAF50') => {
//     setToast({ show: true, text, color });
//     setTimeout(() => setToast({ show: false, text: '', color }), 2200);
//   };

//   const removeFromCart = (index) => {
//     if (!window.confirm('Are you sure you want to remove this item from your cart?')) return;
//     const copy = [...cart];
//     copy.splice(index, 1);
//     setCart(copy);
//     showToast('Item removed from cart', '#4CAF50');
//   };

//   const applyPromoCode = () => {
//     const code = promoInput.trim().toUpperCase();
//     if (code === PROMO_CODE) {
//       setDiscountFrac(0.10);
//       setPromoInput('');
//       showToast('Promo code applied successfully!', '#4CAF50');
//     } else {
//       showToast('Invalid promo code', '#e74c3c');
//     }
//   };

//   const computeTotals = () => {
//     const subtotal = cart.reduce((s, item) => s + Number(item.totalPrice || 0), 0);
//     const taxes = Math.round(subtotal * 0.18);
//     const discountAmount = Math.round(subtotal * discountFrac);
//     const total = subtotal + taxes - discountAmount;
//     return { subtotal, taxes, discountAmount, total };
//   };

//   const proceedToCheckout = () => {
//     if (cart.length === 0) {
//       alert('Your cart is empty');
//       return;
//     }
//     const orders = readJSON('staynest_orders', []) || [];
//     const order = {
//       id: Date.now(),
//       createdAt: new Date().toISOString(),
//       items: cart,
//       totals: computeTotals()
//     };
//     orders.unshift(order);
//     writeJSON('staynest_orders', orders);
//     setCart([]);
//     showToast('Order placed successfully!', '#4CAF50');
//     nav('/dashboard');
//   };

//   const { subtotal, taxes, discountAmount, total } = computeTotals();

//   return (
//     <>
//       <div className="top-bar">
//         <div className="top-bar-content">
//           <span>Welcome to StayNest - Book your perfect stay today!</span>
//           <span>Contact: support@staynest.co</span>
//         </div>
//       </div>

//       <header>
//         <div className="nav-container">
//           <Link to="/" className="logo">Stay<span>Nest</span></Link>
//           <nav>
//             <ul>
//               <li><Link to="/">Home</Link></li>
//               <li><Link to="/hotels">Hotels</Link></li>
//               <li><Link to="/account">Account</Link></li>
//               <li><Link to="/blog">Blog</Link></li>
//               <li><Link to="/cart" style={{ color: '#a03ce7' }}>Cart</Link></li>
//               <li><Link to="/dashboard">Dashboard</Link></li>
//             </ul>
//           </nav>
//           <div className="auth-buttons">
//             <Link to="/login" className="btn btn-login">Login</Link>
//             <Link to="/signup" className="btn btn-signup">Sign Up</Link>
//           </div>
//         </div>
//       </header>

//       <div className="cart-container">
//         <div className="cart-header">
//           <h1 className="cart-title">Your Cart</h1>
//           <div className="cart-count" id="cart-count">{cart.length} item{cart.length !== 1 ? 's' : ''}</div>
//         </div>

//         <div className="cart-content">
//           <div className="cart-items" id="cart-items">
//             {cart.length === 0 ? (
//               <div className="empty-cart">
//                 <div className="empty-cart-icon"><i className="fas fa-shopping-cart"></i></div>
//                 <h2>Your cart is empty</h2>
//                 <p>Looks like you haven't added any rooms to your cart yet.</p>
//                 <Link to="/hotels" className="browse-hotels-btn">Browse Hotels</Link>
//               </div>
//             ) : (
//               cart.map((item, idx) => (
//                 <div className="cart-item" key={item.id ?? idx}>
//                   <img src={item.img || item.image || item.photo || ''} alt={item.hotel || item.name} className="cart-item-image" />
//                   <div className="cart-item-details">
//                     <div className="cart-item-header">
//                       <div>
//                         <h3 className="cart-item-hotel">{item.hotel || item.name}</h3>
//                         <div className="cart-item-room">{item.room || ''}</div>
//                         <div className="cart-item-location"><i className="fas fa-map-marker-alt"></i> <span>{item.location || ''}</span></div>
//                       </div>
//                     </div>

//                     <div className="cart-item-dates">
//                       <div className="date-group">
//                         <span className="date-label">Check-In</span>
//                         <span className="date-value">{formatDate(item.checkIn)}</span>
//                       </div>
//                       <div className="date-group">
//                         <span className="date-label">Check-Out</span>
//                         <span className="date-value">{formatDate(item.checkOut)}</span>
//                       </div>
//                     </div>

//                     <div className="cart-item-guests">
//                       {item.guests} Guests • {item.rooms} Room{item.rooms > 1 ? 's' : ''} • {item.nights} Night{item.nights > 1 ? 's' : ''}
//                     </div>

//                     <div className="cart-item-price">₹{Number(item.totalPrice || 0).toLocaleString()}</div>
//                   </div>

//                   <div className="cart-item-actions">
//                     <button className="remove-item" onClick={() => removeFromCart(idx)} title="Remove">
//                       <i className="fas fa-trash"></i>
//                     </button>
//                   </div>
//                 </div>
//               ))
//             )}
//           </div>

//           <div className="cart-summary">
//             <h2 className="summary-title">Order Summary</h2>
//             <div className="summary-row"><span>Subtotal</span><span id="subtotal">₹{subtotal.toLocaleString()}</span></div>
//             <div className="summary-row"><span>Taxes & Fees</span><span id="taxes">₹{taxes.toLocaleString()}</span></div>
//             <div className="summary-row"><span>Discount</span><span id="discount">-₹{discountAmount.toLocaleString()}</span></div>
//             <div className="summary-row summary-total"><span>Total</span><span id="total">₹{total.toLocaleString()}</span></div>

//             <div className="promo-code">
//               <div className="promo-input">
//                 <input type="text" value={promoInput} onChange={(e) => setPromoInput(e.target.value)} placeholder="Enter promo code" />
//                 <button className="apply-btn" onClick={applyPromoCode}>Apply</button>
//               </div>
//             </div>

//             <button className="checkout-btn" id="checkout-btn" onClick={proceedToCheckout} disabled={cart.length === 0}>Proceed to Checkout</button>
//           </div>
//         </div>

//         <div className="continue-shopping">
//           <h3>Continue Exploring</h3>
//           <p>Discover more amazing hotels for your next trip</p>
//           <div className="hotel-suggestions">
//             <Link to="/hotel/willow-banks" className="hotel-suggestion">
//               <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80" alt="Hotel Willow Banks" className="suggestion-image" />
//               <div className="suggestion-info"><div className="suggestion-name">Hotel Willow Banks</div><div className="suggestion-price">From ₹8,499/night</div></div>
//             </Link>
//             <Link to="#" className="hotel-suggestion">
//               <img src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80" alt="Regenta Hotel" className="suggestion-image" />
//               <div className="suggestion-info"><div className="suggestion-name">Regenta Hotel</div><div className="suggestion-price">From ₹5,000/night</div></div>
//             </Link>
//             <Link to="#" className="hotel-suggestion">
//               <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1170&q=80" alt="JW Marriott" className="suggestion-image" />
//               <div className="suggestion-info"><div className="suggestion-name">JW Marriott</div><div className="suggestion-price">From ₹12,000/night</div></div>
//             </Link>
//             <Link to="#" className="hotel-suggestion">
//               <img src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1170&q=80" alt="ITC Grand" className="suggestion-image" />
//               <div className="suggestion-info"><div className="suggestion-name">ITC Grand</div><div className="suggestion-price">From ₹9,000/night</div></div>
//             </Link>
//           </div>
//           <Link to="/hotels" className="browse-hotels-btn" style={{ marginTop: 20 }}>Browse All Hotels</Link>
//         </div>
//       </div>

//       <div className="toast" id="toast" style={{ display: toast.show ? 'block' : 'none', background: toast.color }}>{toast.text}</div>

//       <footer>
//         <div className="footer-content">
//           <div className="footer-about">
//             <div className="footer-logo">Stay<span>Nest</span></div>
//             <p className="footer-description">Book your perfect stay with us. We offer the best hotels and accommodations worldwide.</p>
//           </div>

//           <div className="footer-links">
//             <h3>Quick Links</h3>
//             <ul>
//               <li><Link to="/">Home</Link></li>
//               <li><Link to="/hotels">Hotels</Link></li>
//               <li><Link to="/destinations">Destinations</Link></li>
//               <li><Link to="/deals">Deals & Offers</Link></li>
//               <li><Link to="/blog">Blog</Link></li>
//             </ul>
//           </div>

//           <div className="footer-support">
//             <h3>Support</h3>
//             <ul>
//               <li><Link to="/about">About Us</Link></li>
//               <li><Link to="/contact">Contact Us</Link></li>
//               <li><Link to="/faq">FAQs</Link></li>
//               <li><Link to="/terms">Terms of Service</Link></li>
//               <li><Link to="/privacy">Privacy Policy</Link></li>
//             </ul>
//           </div>

//           <div className="footer-contact">
//             <h3>Contact Info</h3>
//             <div className="contact-info"><i className="fas fa-envelope"></i><span>support@staynest.com</span></div>
//             <div className="contact-info"><i className="fas fa-phone"></i><span>+1 (555) 123-4567</span></div>
//             <div className="contact-info"><i className="fas fa-map-marker-alt"></i><span>123 Hotel Street, Tourism City</span></div>
//           </div>

//           <div className="copyright">© 2025 StayNest. All rights reserved.</div>
//         </div>
//       </footer>
//     </>
//   );
// }






// // src/components/Cart.jsx
// import React, { useEffect, useState } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import { readJSON, writeJSON } from '../utils/storage';
// import './Cart.css'; // create this file (CSS from your cart.html)

// /*
//   This component:
//   - Loads cart from currentUser.cart if present, else from staynest_cart.
//   - Persists updates back to currentUser and staynest_cart.
//   - Dispatches 'cart-updated' event on change so Header updates.
// */

// const PROMO_CODE = 'STAYNEST10';

// function formatDate(dateString) {
//   if (!dateString) return '';
//   const date = new Date(dateString);
//   const day = String(date.getDate()).padStart(2, '0');
//   const month = String(date.getMonth() + 1).padStart(2, '0');
//   const year = date.getFullYear();
//   return `${day}-${month}-${year}`;
// }

// export default function Cart() {
//   const nav = useNavigate();
//   const [cart, setCart] = useState([]);
//   const [discountFrac, setDiscountFrac] = useState(0);
//   const [toast, setToast] = useState({ show: false, text: '', color: '#4CAF50' });
//   const [promoInput, setPromoInput] = useState('');

//   useEffect(() => {
//     const loadCart = () => {
//       // Try multiple possible storage locations
//       let cartData = null;
      
//       // First try: currentUser.cart
//       const cu = readJSON('currentUser', null) || readJSON('currentuser', null);
//       if (cu && Array.isArray(cu.cart)) {
//         cartData = cu.cart;
//       } 
//       // Second try: staynest_cart
//       else {
//         const c = readJSON('staynest_cart', []);
//         cartData = Array.isArray(c) ? c : [];
//       }
      
//       // Third try: cart (fallback)
//       if (!cartData || cartData.length === 0) {
//         const fallbackCart = readJSON('cart', []);
//         cartData = Array.isArray(fallbackCart) ? fallbackCart : [];
//       }
      
//       setCart(cartData);
      
//       // Sync all storage locations
//       if (cu) {
//         cu.cart = cartData;
//         writeJSON('currentUser', cu);
//       }
//       writeJSON('staynest_cart', cartData);
//       writeJSON('cart', cartData);
//     };

//     // Load cart initially
//     loadCart();

//     // Listen for cart updates from other components
//     window.addEventListener('cart-updated', loadCart);
//     window.addEventListener('storage', loadCart); // Cross-tab updates

//     return () => {
//       window.removeEventListener('cart-updated', loadCart);
//       window.removeEventListener('storage', loadCart);
//     };
//   }, []);

//   useEffect(() => {
//     // Persist to all possible storage locations
//     const cu = readJSON('currentUser', null) || readJSON('currentuser', null);
//     if (cu) {
//       cu.cart = cart;
//       writeJSON('currentUser', cu);
//     }
    
//     writeJSON('staynest_cart', cart);
//     writeJSON('cart', cart);
    
//     // Notify all listeners
//     window.dispatchEvent(new Event('cart-updated'));
    
//     // Force storage event for cross-tab sync
//     localStorage.setItem('lastCartUpdate', Date.now().toString());
//   }, [cart]);

//   const showToast = (text, color = '#4CAF50') => {
//     setToast({ show: true, text, color });
//     setTimeout(() => setToast({ show: false, text: '', color }), 2200);
//   };

//   const removeFromCart = (index) => {
//     if (!window.confirm('Are you sure you want to remove this item from your cart?')) return;
//     const copy = [...cart];
//     copy.splice(index, 1);
//     setCart(copy);
//     showToast('Item removed from cart', '#4CAF50');
//   };

//   const applyPromoCode = () => {
//     const code = promoInput.trim().toUpperCase();
//     if (code === PROMO_CODE) {
//       setDiscountFrac(0.10);
//       setPromoInput('');
//       showToast('Promo code applied successfully!', '#4CAF50');
//     } else {
//       showToast('Invalid promo code', '#e74c3c');
//     }
//   };

//   const computeTotals = () => {
//     const subtotal = cart.reduce((s, item) => s + Number(item.totalPrice || 0), 0);
//     const taxes = Math.round(subtotal * 0.18);
//     const discountAmount = Math.round(subtotal * discountFrac);
//     const total = subtotal + taxes - discountAmount;
//     return { subtotal, taxes, discountAmount, total };
//   };

//   const proceedToCheckout = () => {
//     if (cart.length === 0) {
//       alert('Your cart is empty');
//       return;
//     }
//     const orders = readJSON('staynest_orders', []) || [];
//     const order = {
//       id: Date.now(),
//       createdAt: new Date().toISOString(),
//       items: cart,
//       totals: computeTotals()
//     };
//     orders.unshift(order);
//     writeJSON('staynest_orders', orders);
//     setCart([]);
//     showToast('Order placed successfully!', '#4CAF50');
//     nav('/dashboard');
//   };

//   const { subtotal, taxes, discountAmount, total } = computeTotals();

//   return (
//     <>
//       <div className="top-bar">
//         <div className="top-bar-content">
//           <span>Welcome to StayNest - Book your perfect stay today!</span>
//           <span>Contact: support@staynest.co</span>
//         </div>
//       </div>

//       <header>
//         <div className="nav-container">
//           <Link to="/" className="logo">Stay<span>Nest</span></Link>
//           <nav>
//             <ul>
//               <li><Link to="/">Home</Link></li>
//               <li><Link to="/hotels">Hotels</Link></li>
//               <li><Link to="/account">Account</Link></li>
//               <li><Link to="/blog">Blog</Link></li>
//               <li><Link to="/cart" style={{ color: '#a03ce7' }}>Cart</Link></li>
//               <li><Link to="/dashboard">Dashboard</Link></li>
//             </ul>
//           </nav>
//           <div className="auth-buttons">
//             <Link to="/login" className="btn btn-login">Login</Link>
//             <Link to="/signup" className="btn btn-signup">Sign Up</Link>
//           </div>
//         </div>
//       </header>

//       <div className="cart-container">
//         <div className="cart-header">
//           <h1 className="cart-title">Your Cart</h1>
//           <div className="cart-count" id="cart-count">{cart.length} item{cart.length !== 1 ? 's' : ''}</div>
//         </div>

//         <div className="cart-content">
//           <div className="cart-items" id="cart-items">
//             {cart.length === 0 ? (
//               <div className="empty-cart">
//                 <div className="empty-cart-icon"><i className="fas fa-shopping-cart"></i></div>
//                 <h2>Your cart is empty</h2>
//                 <p>Looks like you haven't added any rooms to your cart yet.</p>
//                 <Link to="/hotels" className="browse-hotels-btn">Browse Hotels</Link>
                
//                 {/* Debug button - remove after testing */}
//                 <button 
//                   onClick={() => {
//                     console.log('currentUser cart:', readJSON('currentUser')?.cart);
//                     console.log('staynest_cart:', readJSON('staynest_cart'));
//                     console.log('cart:', readJSON('cart'));
//                     alert('Check console for cart data');
//                   }}
//                   style={{
//                     margin: '10px', 
//                     padding: '5px 10px',
//                     background: '#f0f0f0',
//                     border: '1px solid #ccc',
//                     borderRadius: '4px'
//                   }}
//                 >
//                   Debug Cart Storage
//                 </button>
//               </div>
//             ) : (
//               cart.map((item, idx) => (
//                 <div className="cart-item" key={item.id ?? idx}>
//                   <img src={item.img || item.image || item.photo || ''} alt={item.hotel || item.name} className="cart-item-image" />
//                   <div className="cart-item-details">
//                     <div className="cart-item-header">
//                       <div>
//                         <h3 className="cart-item-hotel">{item.hotel || item.name}</h3>
//                         <div className="cart-item-room">{item.room || ''}</div>
//                         <div className="cart-item-location"><i className="fas fa-map-marker-alt"></i> <span>{item.location || ''}</span></div>
//                       </div>
//                     </div>

//                     <div className="cart-item-dates">
//                       <div className="date-group">
//                         <span className="date-label">Check-In</span>
//                         <span className="date-value">{formatDate(item.checkIn)}</span>
//                       </div>
//                       <div className="date-group">
//                         <span className="date-label">Check-Out</span>
//                         <span className="date-value">{formatDate(item.checkOut)}</span>
//                       </div>
//                     </div>

//                     <div className="cart-item-guests">
//                       {item.guests} Guests • {item.rooms} Room{item.rooms > 1 ? 's' : ''} • {item.nights} Night{item.nights > 1 ? 's' : ''}
//                     </div>

//                     <div className="cart-item-price">₹{Number(item.totalPrice || 0).toLocaleString()}</div>
//                   </div>

//                   <div className="cart-item-actions">
//                     <button className="remove-item" onClick={() => removeFromCart(idx)} title="Remove">
//                       <i className="fas fa-trash"></i>
//                     </button>
//                   </div>
//                 </div>
//               ))
//             )}
//           </div>

//           <div className="cart-summary">
//             <h2 className="summary-title">Order Summary</h2>
//             <div className="summary-row"><span>Subtotal</span><span id="subtotal">₹{subtotal.toLocaleString()}</span></div>
//             <div className="summary-row"><span>Taxes & Fees</span><span id="taxes">₹{taxes.toLocaleString()}</span></div>
//             <div className="summary-row"><span>Discount</span><span id="discount">-₹{discountAmount.toLocaleString()}</span></div>
//             <div className="summary-row summary-total"><span>Total</span><span id="total">₹{total.toLocaleString()}</span></div>

//             <div className="promo-code">
//               <div className="promo-input">
//                 <input type="text" value={promoInput} onChange={(e) => setPromoInput(e.target.value)} placeholder="Enter promo code" />
//                 <button className="apply-btn" onClick={applyPromoCode}>Apply</button>
//               </div>
//             </div>

//             <button className="checkout-btn" id="checkout-btn" onClick={proceedToCheckout} disabled={cart.length === 0}>Proceed to Checkout</button>
//           </div>
//         </div>

//         <div className="continue-shopping">
//           <h3>Continue Exploring</h3>
//           <p>Discover more amazing hotels for your next trip</p>
//           <div className="hotel-suggestions">
//             <Link to="/hotel/willow-banks" className="hotel-suggestion">
//               <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80" alt="Hotel Willow Banks" className="suggestion-image" />
//               <div className="suggestion-info"><div className="suggestion-name">Hotel Willow Banks</div><div className="suggestion-price">From ₹8,499/night</div></div>
//             </Link>
//             <Link to="#" className="hotel-suggestion">
//               <img src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80" alt="Regenta Hotel" className="suggestion-image" />
//               <div className="suggestion-info"><div className="suggestion-name">Regenta Hotel</div><div className="suggestion-price">From ₹5,000/night</div></div>
//             </Link>
//             <Link to="#" className="hotel-suggestion">
//               <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1170&q=80" alt="JW Marriott" className="suggestion-image" />
//               <div className="suggestion-info"><div className="suggestion-name">JW Marriott</div><div className="suggestion-price">From ₹12,000/night</div></div>
//             </Link>
//             <Link to="#" className="hotel-suggestion">
//               <img src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1170&q=80" alt="ITC Grand" className="suggestion-image" />
//               <div className="suggestion-info"><div className="suggestion-name">ITC Grand</div><div className="suggestion-price">From ₹9,000/night</div></div>
//             </Link>
//           </div>
//           <Link to="/hotels" className="browse-hotels-btn" style={{ marginTop: 20 }}>Browse All Hotels</Link>
//         </div>
//       </div>

//       <div className="toast" id="toast" style={{ display: toast.show ? 'block' : 'none', background: toast.color }}>{toast.text}</div>

//       <footer>
//         <div className="footer-content">
//           <div className="footer-about">
//             <div className="footer-logo">Stay<span>Nest</span></div>
//             <p className="footer-description">Book your perfect stay with us. We offer the best hotels and accommodations worldwide.</p>
//           </div>

//           <div className="footer-links">
//             <h3>Quick Links</h3>
//             <ul>
//               <li><Link to="/">Home</Link></li>
//               <li><Link to="/hotels">Hotels</Link></li>
//               <li><Link to="/destinations">Destinations</Link></li>
//               <li><Link to="/deals">Deals & Offers</Link></li>
//               <li><Link to="/blog">Blog</Link></li>
//             </ul>
//           </div>

//           <div className="footer-support">
//             <h3>Support</h3>
//             <ul>
//               <li><Link to="/about">About Us</Link></li>
//               <li><Link to="/contact">Contact Us</Link></li>
//               <li><Link to="/faq">FAQs</Link></li>
//               <li><Link to="/terms">Terms of Service</Link></li>
//               <li><Link to="/privacy">Privacy Policy</Link></li>
//             </ul>
//           </div>

//           <div className="footer-contact">
//             <h3>Contact Info</h3>
//             <div className="contact-info"><i className="fas fa-envelope"></i><span>support@staynest.com</span></div>
//             <div className="contact-info"><i className="fas fa-phone"></i><span>+1 (555) 123-4567</span></div>
//             <div className="contact-info"><i className="fas fa-map-marker-alt"></i><span>123 Hotel Street, Tourism City</span></div>
//           </div>

//           <div className="copyright">© 2025 StayNest. All rights reserved.</div>
//         </div>
//       </footer>
//     </>
//   );
// }












// // src/components/Cart.jsx
// import React, { useEffect, useState } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import { readJSON, writeJSON } from '../utils/storage';
// import './Cart.css';

// const PROMO_CODE = 'STAYNEST10';

// function formatDate(dateString) {
//   if (!dateString) return '';
//   const date = new Date(dateString);
//   const day = String(date.getDate()).padStart(2, '0');
//   const month = String(date.getMonth() + 1).padStart(2, '0');
//   const year = date.getFullYear();
//   return `${day}-${month}-${year}`;
// }

// export default function Cart() {
//   const nav = useNavigate();
//   const [cart, setCart] = useState([]);
//   const [discountFrac, setDiscountFrac] = useState(0);
//   const [toast, setToast] = useState({ show: false, text: '', color: '#4CAF50' });
//   const [promoInput, setPromoInput] = useState('');

//   // Improved cart loading with multiple fallbacks
//   const loadCartFromStorage = () => {
//     console.log('Loading cart from storage...');
    
//     // Try all possible storage locations
//     const storageChecks = [
//       () => {
//         const cu = readJSON('currentUser', null) || readJSON('currentuser', null);
//         return cu?.cart;
//       },
//       () => readJSON('staynest_cart', null),
//       () => readJSON('cart', null),
//       () => readJSON('cartItems', null)
//     ];

//     let cartData = [];
    
//     for (const check of storageChecks) {
//       try {
//         const result = check();
//         if (result && Array.isArray(result) && result.length > 0) {
//           console.log('Found cart data:', result);
//           cartData = result;
//           break;
//         }
//       } catch (error) {
//         console.warn('Error reading from storage:', error);
//       }
//     }

//     console.log('Final cart data to set:', cartData);
//     setCart(cartData);
    
//     // Sync all storage locations
//     syncCartToAllStorages(cartData);
//   };

//   const syncCartToAllStorages = (cartData) => {
//     const cu = readJSON('currentUser', null) || readJSON('currentuser', null);
//     if (cu) {
//       cu.cart = cartData;
//       writeJSON('currentUser', cu);
//     }
//     writeJSON('staynest_cart', cartData);
//     writeJSON('cart', cartData);
//     writeJSON('cartItems', cartData);
//   };

//   useEffect(() => {
//     // Load cart on component mount
//     loadCartFromStorage();

//     // Listen for cart update events
//     const handleCartUpdate = () => {
//       console.log('Cart update event received');
//       loadCartFromStorage();
//     };

//     // Listen for storage events (cross-tab)
//     const handleStorageChange = (e) => {
//       if (e.key === 'staynest_cart' || e.key === 'cart' || e.key === 'currentUser' || e.key === 'cartItems') {
//         console.log('Storage change detected:', e.key);
//         loadCartFromStorage();
//       }
//     };

//     window.addEventListener('cart-updated', handleCartUpdate);
//     window.addEventListener('storage', handleStorageChange);

//     // Also check for cart updates periodically (fallback)
//     const interval = setInterval(loadCartFromStorage, 1000);

//     return () => {
//       window.removeEventListener('cart-updated', handleCartUpdate);
//       window.removeEventListener('storage', handleStorageChange);
//       clearInterval(interval);
//     };
//   }, []);

//   useEffect(() => {
//     // Persist cart changes to all storage locations
//     if (cart.length > 0) {
//       syncCartToAllStorages(cart);
//     }
    
//     // Notify other components
//     window.dispatchEvent(new Event('cart-updated'));
    
//     // Force storage event for cross-tab sync
//     localStorage.setItem('cart_last_updated', Date.now().toString());
//   }, [cart]);

//   const showToast = (text, color = '#4CAF50') => {
//     setToast({ show: true, text, color });
//     setTimeout(() => setToast({ show: false, text: '', color }), 2200);
//   };

//   const removeFromCart = (index) => {
//     if (!window.confirm('Are you sure you want to remove this item from your cart?')) return;
//     const copy = [...cart];
//     copy.splice(index, 1);
//     setCart(copy);
//     showToast('Item removed from cart', '#4CAF50');
//   };

//   const applyPromoCode = () => {
//     const code = promoInput.trim().toUpperCase();
//     if (code === PROMO_CODE) {
//       setDiscountFrac(0.10);
//       setPromoInput('');
//       showToast('Promo code applied successfully!', '#4CAF50');
//     } else {
//       showToast('Invalid promo code', '#e74c3c');
//     }
//   };

//   const computeTotals = () => {
//     const subtotal = cart.reduce((s, item) => s + Number(item.totalPrice || 0), 0);
//     const taxes = Math.round(subtotal * 0.18);
//     const discountAmount = Math.round(subtotal * discountFrac);
//     const total = subtotal + taxes - discountAmount;
//     return { subtotal, taxes, discountAmount, total };
//   };

//   const proceedToCheckout = () => {
//     if (cart.length === 0) {
//       alert('Your cart is empty');
//       return;
//     }
//     const orders = readJSON('staynest_orders', []) || [];
//     const order = {
//       id: Date.now(),
//       createdAt: new Date().toISOString(),
//       items: cart,
//       totals: computeTotals()
//     };
//     orders.unshift(order);
//     writeJSON('staynest_orders', orders);
//     setCart([]);
//     showToast('Order placed successfully!', '#4CAF50');
//     nav('/dashboard');
//   };

//   const { subtotal, taxes, discountAmount, total } = computeTotals();

//   // Debug function to check all storage locations
//   const debugStorage = () => {
//     const storageData = {
//       'currentUser': readJSON('currentUser'),
//       'currentuser': readJSON('currentuser'),
//       'staynest_cart': readJSON('staynest_cart'),
//       'cart': readJSON('cart'),
//       'cartItems': readJSON('cartItems')
//     };
    
//     console.log('=== STORAGE DEBUG ===', storageData);
//     alert(`Storage Debug - Check console for details\n\nCart length in state: ${cart.length}`);
//   };

//   return (
//     <>
//       <div className="top-bar">
//         <div className="top-bar-content">
//           <span>Welcome to StayNest - Book your perfect stay today!</span>
//           <span>Contact: support@staynest.co</span>
//         </div>
//       </div>

//       <header>
//         <div className="nav-container">
//           <Link to="/" className="logo">Stay<span>Nest</span></Link>
//           <nav>
//             <ul>
//               <li><Link to="/">Home</Link></li>
//               <li><Link to="/hotels">Hotels</Link></li>
//               <li><Link to="/account">Account</Link></li>
//               <li><Link to="/blog">Blog</Link></li>
//               <li><Link to="/cart" style={{ color: '#a03ce7' }}>Cart</Link></li>
//               <li><Link to="/dashboard">Dashboard</Link></li>
//             </ul>
//           </nav>
//           <div className="auth-buttons">
//             <Link to="/login" className="btn btn-login">Login</Link>
//             <Link to="/signup" className="btn btn-signup">Sign Up</Link>
//           </div>
//         </div>
//       </header>

//       <div className="cart-container">
//         <div className="cart-header">
//           <h1 className="cart-title">Your Cart</h1>
//           <div className="cart-count" id="cart-count">{cart.length} item{cart.length !== 1 ? 's' : ''}</div>
//         </div>

//         <div className="cart-content">
//           <div className="cart-items" id="cart-items">
//             {cart.length === 0 ? (
//               <div className="empty-cart">
//                 <div className="empty-cart-icon"><i className="fas fa-shopping-cart"></i></div>
//                 <h2>Your cart is empty</h2>
//                 <p>Looks like you haven't added any rooms to your cart yet.</p>
//                 <Link to="/hotels" className="browse-hotels-btn">Browse Hotels</Link>
                
//                 {/* Enhanced debug section */}
//                 <div style={{ marginTop: '20px', padding: '10px', background: '#f8f9fa', borderRadius: '5px' }}>
//                   <h4>Debug Information</h4>
//                   <p>Cart items in state: {cart.length}</p>
//                   <button 
//                     onClick={debugStorage}
//                     style={{
//                       margin: '5px',
//                       padding: '8px 15px',
//                       background: '#6a0dad',
//                       color: 'white',
//                       border: 'none',
//                       borderRadius: '4px',
//                       cursor: 'pointer'
//                     }}
//                   >
//                     Check Storage
//                   </button>
//                   <button 
//                     onClick={loadCartFromStorage}
//                     style={{
//                       margin: '5px',
//                       padding: '8px 15px',
//                       background: '#28a745',
//                       color: 'white',
//                       border: 'none',
//                       borderRadius: '4px',
//                       cursor: 'pointer'
//                     }}
//                   >
//                     Reload Cart
//                   </button>
//                   <button 
//                     onClick={() => {
//                       localStorage.removeItem('staynest_cart');
//                       localStorage.removeItem('cart');
//                       localStorage.removeItem('cartItems');
//                       const cu = readJSON('currentUser') || readJSON('currentuser');
//                       if (cu) {
//                         cu.cart = [];
//                         writeJSON('currentUser', cu);
//                       }
//                       setCart([]);
//                       alert('Storage cleared');
//                     }}
//                     style={{
//                       margin: '5px',
//                       padding: '8px 15px',
//                       background: '#dc3545',
//                       color: 'white',
//                       border: 'none',
//                       borderRadius: '4px',
//                       cursor: 'pointer'
//                     }}
//                   >
//                     Clear Storage
//                   </button>
//                 </div>
//               </div>
//             ) : (
//               cart.map((item, idx) => (
//                 <div className="cart-item" key={item.id ?? idx}>
//                   <img src={item.img || item.image || item.photo || ''} alt={item.hotel || item.name} className="cart-item-image" />
//                   <div className="cart-item-details">
//                     <div className="cart-item-header">
//                       <div>
//                         <h3 className="cart-item-hotel">{item.hotel || item.name}</h3>
//                         <div className="cart-item-room">{item.room || ''}</div>
//                         <div className="cart-item-location"><i className="fas fa-map-marker-alt"></i> <span>{item.location || ''}</span></div>
//                       </div>
//                     </div>

//                     <div className="cart-item-dates">
//                       <div className="date-group">
//                         <span className="date-label">Check-In</span>
//                         <span className="date-value">{formatDate(item.checkIn)}</span>
//                       </div>
//                       <div className="date-group">
//                         <span className="date-label">Check-Out</span>
//                         <span className="date-value">{formatDate(item.checkOut)}</span>
//                       </div>
//                     </div>

//                     <div className="cart-item-guests">
//                       {item.guests} Guests • {item.rooms} Room{item.rooms > 1 ? 's' : ''} • {item.nights} Night{item.nights > 1 ? 's' : ''}
//                     </div>

//                     <div className="cart-item-price">₹{Number(item.totalPrice || 0).toLocaleString()}</div>
//                   </div>

//                   <div className="cart-item-actions">
//                     <button className="remove-item" onClick={() => removeFromCart(idx)} title="Remove">
//                       <i className="fas fa-trash"></i>
//                     </button>
//                   </div>
//                 </div>
//               ))
//             )}
//           </div>

//           <div className="cart-summary">
//             <h2 className="summary-title">Order Summary</h2>
//             <div className="summary-row"><span>Subtotal</span><span id="subtotal">₹{subtotal.toLocaleString()}</span></div>
//             <div className="summary-row"><span>Taxes & Fees</span><span id="taxes">₹{taxes.toLocaleString()}</span></div>
//             <div className="summary-row"><span>Discount</span><span id="discount">-₹{discountAmount.toLocaleString()}</span></div>
//             <div className="summary-row summary-total"><span>Total</span><span id="total">₹{total.toLocaleString()}</span></div>

//             <div className="promo-code">
//               <div className="promo-input">
//                 <input type="text" value={promoInput} onChange={(e) => setPromoInput(e.target.value)} placeholder="Enter promo code" />
//                 <button className="apply-btn" onClick={applyPromoCode}>Apply</button>
//               </div>
//             </div>

//             <button className="checkout-btn" id="checkout-btn" onClick={proceedToCheckout} disabled={cart.length === 0}>Proceed to Checkout</button>
//           </div>
//         </div>

//         <div className="continue-shopping">
//           <h3>Continue Exploring</h3>
//           <p>Discover more amazing hotels for your next trip</p>
//           <div className="hotel-suggestions">
//             <Link to="/hotel/willow-banks" className="hotel-suggestion">
//               <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80" alt="Hotel Willow Banks" className="suggestion-image" />
//               <div className="suggestion-info"><div className="suggestion-name">Hotel Willow Banks</div><div className="suggestion-price">From ₹8,499/night</div></div>
//             </Link>
//             <Link to="#" className="hotel-suggestion">
//               <img src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80" alt="Regenta Hotel" className="suggestion-image" />
//               <div className="suggestion-info"><div className="suggestion-name">Regenta Hotel</div><div className="suggestion-price">From ₹5,000/night</div></div>
//             </Link>
//             <Link to="#" className="hotel-suggestion">
//               <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1170&q=80" alt="JW Marriott" className="suggestion-image" />
//               <div className="suggestion-info"><div className="suggestion-name">JW Marriott</div><div className="suggestion-price">From ₹12,000/night</div></div>
//             </Link>
//             <Link to="#" className="hotel-suggestion">
//               <img src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1170&q=80" alt="ITC Grand" className="suggestion-image" />
//               <div className="suggestion-info"><div className="suggestion-name">ITC Grand</div><div className="suggestion-price">From ₹9,000/night</div></div>
//             </Link>
//           </div>
//           <Link to="/hotels" className="browse-hotels-btn" style={{ marginTop: 20 }}>Browse All Hotels</Link>
//         </div>
//       </div>

//       <div className="toast" id="toast" style={{ display: toast.show ? 'block' : 'none', background: toast.color }}>{toast.text}</div>

//       <footer>
//         <div className="footer-content">
//           <div className="footer-about">
//             <div className="footer-logo">Stay<span>Nest</span></div>
//             <p className="footer-description">Book your perfect stay with us. We offer the best hotels and accommodations worldwide.</p>
//           </div>

//           <div className="footer-links">
//             <h3>Quick Links</h3>
//             <ul>
//               <li><Link to="/">Home</Link></li>
//               <li><Link to="/hotels">Hotels</Link></li>
//               <li><Link to="/destinations">Destinations</Link></li>
//               <li><Link to="/deals">Deals & Offers</Link></li>
//               <li><Link to="/blog">Blog</Link></li>
//             </ul>
//           </div>

//           <div className="footer-support">
//             <h3>Support</h3>
//             <ul>
//               <li><Link to="/about">About Us</Link></li>
//               <li><Link to="/contact">Contact Us</Link></li>
//               <li><Link to="/faq">FAQs</Link></li>
//               <li><Link to="/terms">Terms of Service</Link></li>
//               <li><Link to="/privacy">Privacy Policy</Link></li>
//             </ul>
//           </div>

//           <div className="footer-contact">
//             <h3>Contact Info</h3>
//             <div className="contact-info"><i className="fas fa-envelope"></i><span>support@staynest.com</span></div>
//             <div className="contact-info"><i className="fas fa-phone"></i><span>+1 (555) 123-4567</span></div>
//             <div className="contact-info"><i className="fas fa-map-marker-alt"></i><span>123 Hotel Street, Tourism City</span></div>
//           </div>

//           <div className="copyright">© 2025 StayNest. All rights reserved.</div>
//         </div>
//       </footer>
//     </>
//   );
// }










// // src/components/Cart.jsx
// import React, { useEffect, useState } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import { readJSON, writeJSON } from '../utils/storage';
// import './Cart.css';

// const PROMO_CODE = 'STAYNEST10';

// function formatDate(dateString) {
//   if (!dateString) return '';
//   const date = new Date(dateString);
//   const day = String(date.getDate()).padStart(2, '0');
//   const month = String(date.getMonth() + 1).padStart(2, '0');
//   const year = date.getFullYear();
//   return `${day}-${month}-${year}`;
// }

// export default function Cart() {
//   const nav = useNavigate();
//   const [cart, setCart] = useState([]);
//   const [discountFrac, setDiscountFrac] = useState(0);
//   const [toast, setToast] = useState({ show: false, text: '', color: '#4CAF50' });
//   const [promoInput, setPromoInput] = useState('');

//   // Improved cart loading with multiple fallbacks
//   const loadCartFromStorage = () => {
//     console.log('Loading cart from storage...');
    
//     // Try all possible storage locations
//     const storageChecks = [
//       () => {
//         const cu = readJSON('currentUser', null) || readJSON('currentuser', null);
//         return cu?.cart;
//       },
//       () => readJSON('staynest_cart', null),
//       () => readJSON('cart', null),
//       () => readJSON('cartItems', null)
//     ];

//     let cartData = [];
    
//     for (const check of storageChecks) {
//       try {
//         const result = check();
//         if (result && Array.isArray(result) && result.length > 0) {
//           console.log('Found cart data:', result);
//           cartData = result;
//           break;
//         }
//       } catch (error) {
//         console.warn('Error reading from storage:', error);
//       }
//     }

//     console.log('Final cart data to set:', cartData);
//     setCart(cartData);
    
//     // Sync all storage locations
//     syncCartToAllStorages(cartData);
//   };

//   const syncCartToAllStorages = (cartData) => {
//     const cu = readJSON('currentUser', null) || readJSON('currentuser', null);
//     if (cu) {
//       cu.cart = cartData;
//       writeJSON('currentUser', cu);
//     }
//     writeJSON('staynest_cart', cartData);
//     writeJSON('cart', cartData);
//     writeJSON('cartItems', cartData);
//   };

//   useEffect(() => {
//     // Load cart on component mount
//     loadCartFromStorage();

//     // Listen for cart update events
//     const handleCartUpdate = () => {
//       console.log('Cart update event received');
//       loadCartFromStorage();
//     };

//     // Listen for storage events (cross-tab)
//     const handleStorageChange = (e) => {
//       if (e.key === 'staynest_cart' || e.key === 'cart' || e.key === 'currentUser' || e.key === 'cartItems') {
//         console.log('Storage change detected:', e.key);
//         loadCartFromStorage();
//       }
//     };

//     window.addEventListener('cart-updated', handleCartUpdate);
//     window.addEventListener('storage', handleStorageChange);

//     // Also check for cart updates periodically (fallback)
//     const interval = setInterval(loadCartFromStorage, 1000);

//     return () => {
//       window.removeEventListener('cart-updated', handleCartUpdate);
//       window.removeEventListener('storage', handleStorageChange);
//       clearInterval(interval);
//     };
//   }, []);

//   useEffect(() => {
//     // Persist cart changes to all storage locations
//     if (cart.length > 0) {
//       syncCartToAllStorages(cart);
//     }
    
//     // Notify other components
//     window.dispatchEvent(new Event('cart-updated'));
    
//     // Force storage event for cross-tab sync
//     localStorage.setItem('cart_last_updated', Date.now().toString());
//   }, [cart]);

//   const showToast = (text, color = '#4CAF50') => {
//     setToast({ show: true, text, color });
//     setTimeout(() => setToast({ show: false, text: '', color }), 2200);
//   };

//   const removeFromCart = (index) => {
//     if (!window.confirm('Are you sure you want to remove this item from your cart?')) return;
//     const copy = [...cart];
//     copy.splice(index, 1);
//     setCart(copy);
//     showToast('Item removed from cart', '#4CAF50');
//   };

//   const applyPromoCode = () => {
//     const code = promoInput.trim().toUpperCase();
//     if (code === PROMO_CODE) {
//       setDiscountFrac(0.10);
//       setPromoInput('');
//       showToast('Promo code applied successfully!', '#4CAF50');
//     } else {
//       showToast('Invalid promo code', '#e74c3c');
//     }
//   };

//   const computeTotals = () => {
//     const subtotal = cart.reduce((s, item) => s + Number(item.totalPrice || 0), 0);
//     const taxes = Math.round(subtotal * 0.18);
//     const discountAmount = Math.round(subtotal * discountFrac);
//     const total = subtotal + taxes - discountAmount;
//     return { subtotal, taxes, discountAmount, total };
//   };

//   const proceedToCheckout = () => {
//     if (cart.length === 0) {
//       alert('Your cart is empty');
//       return;
//     }
//     const orders = readJSON('staynest_orders', []) || [];
//     const order = {
//       id: Date.now(),
//       createdAt: new Date().toISOString(),
//       items: cart,
//       totals: computeTotals()
//     };
//     orders.unshift(order);
//     writeJSON('staynest_orders', orders);
//     setCart([]);
//     showToast('Order placed successfully!', '#4CAF50');
//     nav('/dashboard');
//   };

//   const { subtotal, taxes, discountAmount, total } = computeTotals();

//   // Debug function to check all storage locations
//   const debugStorage = () => {
//     const storageData = {
//       'currentUser': readJSON('currentUser'),
//       'currentuser': readJSON('currentuser'),
//       'staynest_cart': readJSON('staynest_cart'),
//       'cart': readJSON('cart'),
//       'cartItems': readJSON('cartItems')
//     };
    
//     console.log('=== STORAGE DEBUG ===', storageData);
//     alert(`Storage Debug - Check console for details\n\nCart length in state: ${cart.length}`);
//   };

//   return (
//     <>
//       <div className="top-bar">
//         <div className="top-bar-content">
//           <span>Welcome to StayNest - Book your perfect stay today!</span>
//           <span>Contact: support@staynest.co</span>
//         </div>
//       </div>

//       <header>
//         <div className="nav-container">
//           <Link to="/" className="logo">Stay<span>Nest</span></Link>
//           <nav>
//             <ul>
//               <li><Link to="/">Home</Link></li>
//               <li><Link to="/hotels">Hotels</Link></li>
//               <li><Link to="/account">Account</Link></li>
//               <li><Link to="/blog">Blog</Link></li>
//               <li><Link to="/cart" style={{ color: '#a03ce7' }}>Cart</Link></li>
//               <li><Link to="/dashboard">Dashboard</Link></li>
//             </ul>
//           </nav>
//           <div className="auth-buttons">
//             <Link to="/login" className="btn btn-login">Login</Link>
//             <Link to="/signup" className="btn btn-signup">Sign Up</Link>
//           </div>
//         </div>
//       </header>

//       <div className="cart-container">
//         <div className="cart-header">
//           <h1 className="cart-title">Your Cart</h1>
//           <div className="cart-count" id="cart-count">{cart.length} item{cart.length !== 1 ? 's' : ''}</div>
//         </div>

//         <div className="cart-content">
//           <div className="cart-items" id="cart-items">
//             {cart.length === 0 ? (
//               <div className="empty-cart">
//                 <div className="empty-cart-icon"><i className="fas fa-shopping-cart"></i></div>
//                 <h2>Your cart is empty</h2>
//                 <p>Looks like you haven't added any rooms to your cart yet.</p>
//                 <Link to="/hotels" className="browse-hotels-btn">Browse Hotels</Link>
                
//                 {/* Enhanced debug section */}
//                 <div style={{ marginTop: '20px', padding: '10px', background: '#f8f9fa', borderRadius: '5px' }}>
//                   <h4>Debug Information</h4>
//                   <p>Cart items in state: {cart.length}</p>
//                   <button 
//                     onClick={debugStorage}
//                     style={{
//                       margin: '5px',
//                       padding: '8px 15px',
//                       background: '#6a0dad',
//                       color: 'white',
//                       border: 'none',
//                       borderRadius: '4px',
//                       cursor: 'pointer'
//                     }}
//                   >
//                     Check Storage
//                   </button>
//                   <button 
//                     onClick={loadCartFromStorage}
//                     style={{
//                       margin: '5px',
//                       padding: '8px 15px',
//                       background: '#28a745',
//                       color: 'white',
//                       border: 'none',
//                       borderRadius: '4px',
//                       cursor: 'pointer'
//                     }}
//                   >
//                     Reload Cart
//                   </button>
//                   <button 
//                     onClick={() => {
//                       localStorage.removeItem('staynest_cart');
//                       localStorage.removeItem('cart');
//                       localStorage.removeItem('cartItems');
//                       const cu = readJSON('currentUser') || readJSON('currentuser');
//                       if (cu) {
//                         cu.cart = [];
//                         writeJSON('currentUser', cu);
//                       }
//                       setCart([]);
//                       alert('Storage cleared');
//                     }}
//                     style={{
//                       margin: '5px',
//                       padding: '8px 15px',
//                       background: '#dc3545',
//                       color: 'white',
//                       border: 'none',
//                       borderRadius: '4px',
//                       cursor: 'pointer'
//                     }}
//                   >
//                     Clear Storage
//                   </button>
//                 </div>
//               </div>
//             ) : (
//               cart.map((item, idx) => (
//                 <div className="cart-item" key={item.id ?? idx}>
//                   <img src={item.img || item.image || item.photo || ''} alt={item.hotel || item.name} className="cart-item-image" />
//                   <div className="cart-item-details">
//                     <div className="cart-item-header">
//                       <div>
//                         <h3 className="cart-item-hotel">{item.hotel || item.name}</h3>
//                         <div className="cart-item-room">{item.room || ''}</div>
//                         <div className="cart-item-location"><i className="fas fa-map-marker-alt"></i> <span>{item.location || ''}</span></div>
//                       </div>
//                     </div>

//                     <div className="cart-item-dates">
//                       <div className="date-group">
//                         <span className="date-label">Check-In</span>
//                         <span className="date-value">{formatDate(item.checkIn)}</span>
//                       </div>
//                       <div className="date-group">
//                         <span className="date-label">Check-Out</span>
//                         <span className="date-value">{formatDate(item.checkOut)}</span>
//                       </div>
//                     </div>

//                     <div className="cart-item-guests">
//                       {item.guests} Guests • {item.rooms} Room{item.rooms > 1 ? 's' : ''} • {item.nights} Night{item.nights > 1 ? 's' : ''}
//                     </div>

//                     <div className="cart-item-price">₹{Number(item.totalPrice || 0).toLocaleString()}</div>
//                   </div>

//                   <div className="cart-item-actions">
//                     <button className="remove-item" onClick={() => removeFromCart(idx)} title="Remove">
//                       <i className="fas fa-trash"></i>
//                     </button>
//                   </div>
//                 </div>
//               ))
//             )}
//           </div>

//           <div className="cart-summary">
//             <h2 className="summary-title">Order Summary</h2>
//             <div className="summary-row"><span>Subtotal</span><span id="subtotal">₹{subtotal.toLocaleString()}</span></div>
//             <div className="summary-row"><span>Taxes & Fees</span><span id="taxes">₹{taxes.toLocaleString()}</span></div>
//             <div className="summary-row"><span>Discount</span><span id="discount">-₹{discountAmount.toLocaleString()}</span></div>
//             <div className="summary-row summary-total"><span>Total</span><span id="total">₹{total.toLocaleString()}</span></div>

//             <div className="promo-code">
//               <div className="promo-input">
//                 <input type="text" value={promoInput} onChange={(e) => setPromoInput(e.target.value)} placeholder="Enter promo code" />
//                 <button className="apply-btn" onClick={applyPromoCode}>Apply</button>
//               </div>
//             </div>

//             <button className="checkout-btn" id="checkout-btn" onClick={proceedToCheckout} disabled={cart.length === 0}>Proceed to Checkout</button>
//           </div>
//         </div>

//         <div className="continue-shopping">
//           <h3>Continue Exploring</h3>
//           <p>Discover more amazing hotels for your next trip</p>
//           <div className="hotel-suggestions">
//             <Link to="/hotel/willow-banks" className="hotel-suggestion">
//               <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80" alt="Hotel Willow Banks" className="suggestion-image" />
//               <div className="suggestion-info"><div className="suggestion-name">Hotel Willow Banks</div><div className="suggestion-price">From ₹8,499/night</div></div>
//             </Link>
//             <Link to="#" className="hotel-suggestion">
//               <img src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80" alt="Regenta Hotel" className="suggestion-image" />
//               <div className="suggestion-info"><div className="suggestion-name">Regenta Hotel</div><div className="suggestion-price">From ₹5,000/night</div></div>
//             </Link>
//             <Link to="#" className="hotel-suggestion">
//               <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1170&q=80" alt="JW Marriott" className="suggestion-image" />
//               <div className="suggestion-info"><div className="suggestion-name">JW Marriott</div><div className="suggestion-price">From ₹12,000/night</div></div>
//             </Link>
//             <Link to="#" className="hotel-suggestion">
//               <img src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1170&q=80" alt="ITC Grand" className="suggestion-image" />
//               <div className="suggestion-info"><div className="suggestion-name">ITC Grand</div><div className="suggestion-price">From ₹9,000/night</div></div>
//             </Link>
//           </div>
//           {/* This link should navigate to the Hotels page */}
//           <Link to="/hotels" className="browse-hotels-btn" style={{ marginTop: 20 }}>Browse All Hotels</Link>
//         </div>
//       </div>

//       <div className="toast" id="toast" style={{ display: toast.show ? 'block' : 'none', background: toast.color }}>{toast.text}</div>

//       <footer>
//         <div className="footer-content">
//           <div className="footer-about">
//             <div className="footer-logo">Stay<span>Nest</span></div>
//             <p className="footer-description">Book your perfect stay with us. We offer the best hotels and accommodations worldwide.</p>
//           </div>

//           <div className="footer-links">
//             <h3>Quick Links</h3>
//             <ul>
//               <li><Link to="/">Home</Link></li>
//               <li><Link to="/hotels">Hotels</Link></li>
//               <li><Link to="/destinations">Destinations</Link></li>
//               <li><Link to="/deals">Deals & Offers</Link></li>
//               <li><Link to="/blog">Blog</Link></li>
//             </ul>
//           </div>

//           <div className="footer-support">
//             <h3>Support</h3>
//             <ul>
//               <li><Link to="/about">About Us</Link></li>
//               <li><Link to="/contact">Contact Us</Link></li>
//               <li><Link to="/faq">FAQs</Link></li>
//               <li><Link to="/terms">Terms of Service</Link></li>
//               <li><Link to="/privacy">Privacy Policy</Link></li>
//             </ul>
//           </div>

//           <div className="footer-contact">
//             <h3>Contact Info</h3>
//             <div className="contact-info"><i className="fas fa-envelope"></i><span>support@staynest.com</span></div>
//             <div className="contact-info"><i className="fas fa-phone"></i><span>+1 (555) 123-4567</span></div>
//             <div className="contact-info"><i className="fas fa-map-marker-alt"></i><span>123 Hotel Street, Tourism City</span></div>
//           </div>

//           <div className="copyright">© 2025 StayNest. All rights reserved.</div>
//         </div>
//       </footer>
//     </>
//   );
// }




// src/components/Cart.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { readJSON, writeJSON } from '../utils/storage';
import './Cart.css';

const PROMO_CODE = 'STAYNEST10';

function formatDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
}

export default function Cart() {
  const nav = useNavigate();
  const [cart, setCart] = useState([]);
  const [discountFrac, setDiscountFrac] = useState(0);
  const [toast, setToast] = useState({ show: false, text: '', color: '#4CAF50' });
  const [promoInput, setPromoInput] = useState('');

  // Improved cart loading with multiple fallbacks
  const loadCartFromStorage = () => {
    console.log('Loading cart from storage...');
    
    // Try all possible storage locations
    const storageChecks = [
      () => {
        const cu = readJSON('currentUser', null) || readJSON('currentuser', null);
        return cu?.cart;
      },
      () => readJSON('staynest_cart', null),
      () => readJSON('cart', null),
      () => readJSON('cartItems', null)
    ];

    let cartData = [];
    
    for (const check of storageChecks) {
      try {
        const result = check();
        if (result && Array.isArray(result) && result.length > 0) {
          console.log('Found cart data:', result);
          cartData = result;
          break;
        }
      } catch (error) {
        console.warn('Error reading from storage:', error);
      }
    }

    console.log('Final cart data to set:', cartData);
    setCart(cartData);
    
    // Sync all storage locations
    syncCartToAllStorages(cartData);
  };

  const syncCartToAllStorages = (cartData) => {
    const cu = readJSON('currentUser', null) || readJSON('currentuser', null);
    if (cu) {
      cu.cart = cartData;
      writeJSON('currentUser', cu);
    }
    writeJSON('staynest_cart', cartData);
    writeJSON('cart', cartData);
    writeJSON('cartItems', cartData);
  };

  useEffect(() => {
    // Load cart on component mount
    loadCartFromStorage();

    // Listen for cart update events
    const handleCartUpdate = () => {
      console.log('Cart update event received');
      loadCartFromStorage();
    };

    // Listen for storage events (cross-tab)
    const handleStorageChange = (e) => {
      if (e.key === 'staynest_cart' || e.key === 'cart' || e.key === 'currentUser' || e.key === 'cartItems') {
        console.log('Storage change detected:', e.key);
        loadCartFromStorage();
      }
    };

    window.addEventListener('cart-updated', handleCartUpdate);
    window.addEventListener('storage', handleStorageChange);

    // Also check for cart updates periodically (fallback)
    const interval = setInterval(loadCartFromStorage, 1000);

    return () => {
      window.removeEventListener('cart-updated', handleCartUpdate);
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    // Persist cart changes to all storage locations
    if (cart.length > 0) {
      syncCartToAllStorages(cart);
    }
    
    // Notify other components
    window.dispatchEvent(new Event('cart-updated'));
    
    // Force storage event for cross-tab sync
    localStorage.setItem('cart_last_updated', Date.now().toString());
  }, [cart]);

  const showToast = (text, color = '#4CAF50') => {
    setToast({ show: true, text, color });
    setTimeout(() => setToast({ show: false, text: '', color }), 2200);
  };

  const removeFromCart = (index) => {
    if (!window.confirm('Are you sure you want to remove this item from your cart?')) return;
    const copy = [...cart];
    copy.splice(index, 1);
    setCart(copy);
    showToast('Item removed from cart', '#4CAF50');
  };

  const applyPromoCode = () => {
    const code = promoInput.trim().toUpperCase();
    if (code === PROMO_CODE) {
      setDiscountFrac(0.10);
      setPromoInput('');
      showToast('Promo code applied successfully!', '#4CAF50');
    } else {
      showToast('Invalid promo code', '#e74c3c');
    }
  };

  const computeTotals = () => {
    const subtotal = cart.reduce((s, item) => s + Number(item.totalPrice || 0), 0);
    const taxes = Math.round(subtotal * 0.18);
    const discountAmount = Math.round(subtotal * discountFrac);
    const total = subtotal + taxes - discountAmount;
    return { subtotal, taxes, discountAmount, total };
  };

  const proceedToCheckout = () => {
    if (cart.length === 0) {
      alert('Your cart is empty');
      return;
    }
    const orders = readJSON('staynest_orders', []) || [];
    const order = {
      id: Date.now(),
      createdAt: new Date().toISOString(),
      items: cart,
      totals: computeTotals()
    };
    orders.unshift(order);
    writeJSON('staynest_orders', orders);
    setCart([]);
    showToast('Order placed successfully!', '#4CAF50');
    nav('/dashboard');
  };

  const { subtotal, taxes, discountAmount, total } = computeTotals();

  // Debug function to check all storage locations
  const debugStorage = () => {
    const storageData = {
      'currentUser': readJSON('currentUser'),
      'currentuser': readJSON('currentuser'),
      'staynest_cart': readJSON('staynest_cart'),
      'cart': readJSON('cart'),
      'cartItems': readJSON('cartItems')
    };
    
    console.log('=== STORAGE DEBUG ===', storageData);
    alert(`Storage Debug - Check console for details\n\nCart length in state: ${cart.length}`);
  };

  return (
    <>
      <div className="top-bar">
        <div className="top-bar-content">
          <span>Welcome to StayNest - Book your perfect stay today!</span>
          <span>Contact: support@staynest.co</span>
        </div>
      </div>

      <header>
        <div className="nav-container">
          <Link to="/" className="logo">Stay<span>Nest</span></Link>
          <nav>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/hotels">Hotels</Link></li>
              <li><Link to="/account">Account</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/cart" style={{ color: '#a03ce7' }}>Cart</Link></li>
              <li><Link to="/dashboard">Dashboard</Link></li>
            </ul>
          </nav>
          <div className="auth-buttons">
            <Link to="/login" className="btn btn-login">Login</Link>
            <Link to="/signup" className="btn btn-signup">Sign Up</Link>
          </div>
        </div>
      </header>

      <div className="cart-container">
        <div className="cart-header">
          <h1 className="cart-title">Your Cart</h1>
          <div className="cart-count" id="cart-count">{cart.length} item{cart.length !== 1 ? 's' : ''}</div>
        </div>

        <div className="cart-content">
          <div className="cart-items" id="cart-items">
            {cart.length === 0 ? (
              <div className="empty-cart">
                <div className="empty-cart-icon"><i className="fas fa-shopping-cart"></i></div>
                <h2>Your cart is empty</h2>
                <p>Looks like you haven't added any rooms to your cart yet.</p>
                <Link to="/hotels" className="browse-hotels-btn">Browse Hotels</Link>
                
                {/* Enhanced debug section */}
                <div style={{ marginTop: '20px', padding: '10px', background: '#f8f9fa', borderRadius: '5px' }}>
                  <h4>Debug Information</h4>
                  <p>Cart items in state: {cart.length}</p>
                  <button 
                    onClick={debugStorage}
                    style={{
                      margin: '5px',
                      padding: '8px 15px',
                      background: '#6a0dad',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    Check Storage
                  </button>
                  <button 
                    onClick={loadCartFromStorage}
                    style={{
                      margin: '5px',
                      padding: '8px 15px',
                      background: '#28a745',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    Reload Cart
                  </button>
                  <button 
                    onClick={() => {
                      localStorage.removeItem('staynest_cart');
                      localStorage.removeItem('cart');
                      localStorage.removeItem('cartItems');
                      const cu = readJSON('currentUser') || readJSON('currentuser');
                      if (cu) {
                        cu.cart = [];
                        writeJSON('currentUser', cu);
                      }
                      setCart([]);
                      alert('Storage cleared');
                    }}
                    style={{
                      margin: '5px',
                      padding: '8px 15px',
                      background: '#dc3545',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    Clear Storage
                  </button>
                </div>
              </div>
            ) : (
              cart.map((item, idx) => (
                <div className="cart-item" key={item.id ?? idx}>
                  <img src={item.img || item.image || item.photo || ''} alt={item.hotel || item.name} className="cart-item-image" />
                  <div className="cart-item-details">
                    <div className="cart-item-header">
                      <div>
                        <h3 className="cart-item-hotel">{item.hotel || item.name}</h3>
                        <div className="cart-item-room">{item.room || ''}</div>
                        <div className="cart-item-location"><i className="fas fa-map-marker-alt"></i> <span>{item.location || ''}</span></div>
                      </div>
                    </div>

                    <div className="cart-item-dates">
                      <div className="date-group">
                        <span className="date-label">Check-In</span>
                        <span className="date-value">{formatDate(item.checkIn)}</span>
                      </div>
                      <div className="date-group">
                        <span className="date-label">Check-Out</span>
                        <span className="date-value">{formatDate(item.checkOut)}</span>
                      </div>
                    </div>

                    <div className="cart-item-guests">
                      {item.guests} Guests • {item.rooms} Room{item.rooms > 1 ? 's' : ''} • {item.nights} Night{item.nights > 1 ? 's' : ''}
                    </div>

                    <div className="cart-item-price">₹{Number(item.totalPrice || 0).toLocaleString()}</div>
                  </div>

                  {/* Delete Button - Red Bin Icon */}
                  <div className="cart-item-actions">
                    <button 
                      className="remove-item" 
                      onClick={() => removeFromCart(idx)} 
                      title="Remove from cart"
                      style={{
                        background: '#ff4444',
                        color: 'white',
                        border: 'none',
                        borderRadius: '50%',
                        width: '40px',
                        height: '40px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        fontSize: '16px',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      <i className="fas fa-trash-alt"></i>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="cart-summary">
            <h2 className="summary-title">Order Summary</h2>
            <div className="summary-row"><span>Subtotal</span><span id="subtotal">₹{subtotal.toLocaleString()}</span></div>
            <div className="summary-row"><span>Taxes & Fees</span><span id="taxes">₹{taxes.toLocaleString()}</span></div>
            <div className="summary-row"><span>Discount</span><span id="discount">-₹{discountAmount.toLocaleString()}</span></div>
            <div className="summary-row summary-total"><span>Total</span><span id="total">₹{total.toLocaleString()}</span></div>

            <div className="promo-code">
              <div className="promo-input">
                <input type="text" value={promoInput} onChange={(e) => setPromoInput(e.target.value)} placeholder="Enter promo code" />
                <button className="apply-btn" onClick={applyPromoCode}>Apply</button>
              </div>
            </div>

            <button className="checkout-btn" id="checkout-btn" onClick={proceedToCheckout} disabled={cart.length === 0}>Proceed to Checkout</button>
          </div>
        </div>

        <div className="continue-shopping">
          <h3>Continue Exploring</h3>
          <p>Discover more amazing hotels for your next trip</p>
          <div className="hotel-suggestions">
            <Link to="/hotel/willow-banks" className="hotel-suggestion">
              <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80" alt="Hotel Willow Banks" className="suggestion-image" />
              <div className="suggestion-info"><div className="suggestion-name">Hotel Willow Banks</div><div className="suggestion-price">From ₹8,499/night</div></div>
            </Link>
            <Link to="#" className="hotel-suggestion">
              <img src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80" alt="Regenta Hotel" className="suggestion-image" />
              <div className="suggestion-info"><div className="suggestion-name">Regenta Hotel</div><div className="suggestion-price">From ₹5,000/night</div></div>
            </Link>
            <Link to="#" className="hotel-suggestion">
              <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1170&q=80" alt="JW Marriott" className="suggestion-image" />
              <div className="suggestion-info"><div className="suggestion-name">JW Marriott</div><div className="suggestion-price">From ₹12,000/night</div></div>
            </Link>
            <Link to="#" className="hotel-suggestion">
              <img src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1170&q=80" alt="ITC Grand" className="suggestion-image" />
              <div className="suggestion-info"><div className="suggestion-name">ITC Grand</div><div className="suggestion-price">From ₹9,000/night</div></div>
            </Link>
          </div>
          <Link to="/hotels" className="browse-hotels-btn" style={{ marginTop: 20 }}>Browse All Hotels</Link>
        </div>
      </div>

      <div className="toast" id="toast" style={{ display: toast.show ? 'block' : 'none', background: toast.color }}>{toast.text}</div>

      <footer>
        <div className="footer-content">
          <div className="footer-about">
            <div className="footer-logo">Stay<span>Nest</span></div>
            <p className="footer-description">Book your perfect stay with us. We offer the best hotels and accommodations worldwide.</p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/hotels">Hotels</Link></li>
              <li><Link to="/destinations">Destinations</Link></li>
              <li><Link to="/deals">Deals & Offers</Link></li>
              <li><Link to="/blog">Blog</Link></li>
            </ul>
          </div>

          <div className="footer-support">
            <h3>Support</h3>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/faq">FAQs</Link></li>
              <li><Link to="/terms">Terms of Service</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h3>Contact Info</h3>
            <div className="contact-info"><i className="fas fa-envelope"></i><span>support@staynest.com</span></div>
            <div className="contact-info"><i className="fas fa-phone"></i><span>+1 (555) 123-4567</span></div>
            <div className="contact-info"><i className="fas fa-map-marker-alt"></i><span>123 Hotel Street, Tourism City</span></div>
          </div>

          <div className="copyright">© 2025 StayNest. All rights reserved.</div>
        </div>
      </footer>
    </>
  );
}


