// import React from 'react';

// function Header() {
//   return (
//     <header>
//       <div className="logo">
//         <span className="stay">Stay</span><span className="nest">Nest</span>
//       </div>
//       <div className="nav-left">
//         <a href="index.html">Home</a>
//         <a href="#">Hotels</a>
//         <a href="#">Account</a>
//         <a href="blog.html">Blog</a>
//         <a href="#">Cart</a>
//         <a href="dashboard.html">Dashboard</a>
        
//       </div>

//       <div className="nav-right">
//         <a href="login-selection.html"><button>Login</button></a>
//         <a href="signup.html"><button>Sign Up</button></a>
//       </div>
//     </header>
//   );
// }

// export default Header;






// import React from 'react';
// import { Link, useNavigate } from 'react-router-dom';

// function Header() {
//   const navigate = useNavigate();
//   const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';

//   const handleLogout = () => {
//     localStorage.removeItem('userLoggedIn');
//     localStorage.removeItem('userProfile');
//     localStorage.removeItem('hasSeenWelcomeModal');
//     navigate('/');
//     window.location.reload(); // Refresh to update the UI
//   };

//   return (
//     <header>
//       <div className="logo">
//         <span className="stay">Stay</span><span className="nest">Nest</span>
//       </div>
//       <div className="nav-left">
//         <Link to="/">Home</Link>
//         <a href="#hotels">Hotels</a>
//         <a href="#account">Account</a>
//         <a href="#blog">Blog</a>
//         <a href="#cart">Cart</a>
//         <Link to="/dashboard">Dashboard</Link>
//       </div>

//       <div className="nav-right">
//         {isLoggedIn ? (
//           <button onClick={handleLogout}>Logout</button>
//         ) : (
//           <>
//             <Link to="/login"><button>Login</button></Link>
//             <Link to="/signup"><button>Sign Up</button></Link>
//           </>
//         )}
//       </div>
//     </header>
//   );
// }

// export default Header;



// import React from 'react';
// import { Link } from 'react-router-dom';

// const Header = ({ isLoggedIn, onLogout }) => {
//   return (
//     <header>
//       <div className="nav-container">
//         <div className="logo">Stay<span>Nest</span></div>
//         <nav>
//           <ul>
//             <li><Link to="/">Home</Link></li>
//             <li><a href="#">Hotels</a></li>
//             <li><a href="#">Account</a></li>
//             <li><a href="/blog">Blog</a></li>
//             <li><a href="#">Cart</a></li>
//             <li><Link to="/dashboard">Dashboard</Link></li>
//           </ul>
//         </nav>
//         <div className="auth-buttons">
//           {isLoggedIn ? (
//             <>
//               <span>Welcome, {JSON.parse(localStorage.getItem('currentUser')).fullName}</span>
//               <button onClick={onLogout} className="btn btn-login">Logout</button>
//             </>
//           ) : (
//             <>
//               <Link to="/login" className="btn btn-login">Login</Link>
//               <Link to="/signup" className="btn btn-signup">Sign Up</Link>
//             </>
//           )}
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;


// import React from 'react';
// import { Link } from 'react-router-dom';
// import './Header.css'; // Make sure you have this CSS file

// const Header = ({ isLoggedIn, onLogout }) => {
//   const user = isLoggedIn ? JSON.parse(localStorage.getItem('currentUser')) : null;

//   return (
//     <header>
//       <div className="nav-container">
//         <div className="logo">
//           <Link to="/">Stay<span>Nest</span></Link>
//         </div>
//         <nav>
//           <ul>
//             <li><Link to="/">Home</Link></li>
//             <li><Link to="/hotels">Hotels</Link></li>
//             <li><a href="#">Account</a></li>
//             <li><a href="/blog">Blog</a></li>
//             <li><a href="#">Cart</a></li>
//             <li><Link to="/dashboard">Dashboard</Link></li>
//           </ul>
//         </nav>
//         <div className="auth-buttons">
//           {isLoggedIn ? (
//             <>
//               <span className="welcome-user">Welcome, {user?.fullName || 'User'}</span>
//               <Link to="/dashboard" className="btn btn-dashboard">Dashboard</Link>
//               <button onClick={onLogout} className="btn btn-logout">Logout</button>
//             </>
//           ) : (
//             <>
//               <Link to="/login" className="btn btn-login">Login</Link>
//               <Link to="/signup" className="btn btn-signup">Sign Up</Link>
//             </>
//           )}
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;






// import React, { useEffect, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { readJSON } from "../utils/storage";
// import "./Header.css";

// export default function Header({ isLoggedIn, onLogout }) {
//   const nav = useNavigate();

//   const [cartCount, setCartCount] = useState(0);
//   const [user, setUser] = useState(null);

//   // Read user + cart whenever page loads
//   useEffect(() => {
//     const refresh = () => {
//       const cu =
//         readJSON("currentUser", null) || readJSON("currentuser", null);

//       if (cu) {
//         setUser(cu);
//         if (Array.isArray(cu.cart)) {
//           setCartCount(cu.cart.length);
//         }
//       }

//       const canonical = readJSON("staynest_cart", null);
//       if (Array.isArray(canonical)) {
//         setCartCount(canonical.length);
//       }
//     };

//     refresh();

//     // Listen for updates from Cart page
//     window.addEventListener("cart-updated", refresh);

//     // Listen for localStorage changes
//     window.addEventListener("storage", (e) => {
//       if (e.key && e.key.toLowerCase().includes("cart")) {
//         refresh();
//       }
//     });

//     return () => {
//       window.removeEventListener("cart-updated", refresh);
//       window.removeEventListener("storage", refresh);
//     };
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("isLoggedIn");
//     if (onLogout) onLogout();
//     nav("/login");
//   };

//   return (
//     <header className="header">
//       <div className="nav-container">
//         {/* LOGO */}
//         <Link to="/" className="logo">
//           Stay<span>Nest</span>
//         </Link>

//         {/* NAV LINKS */}
//         <nav>
//           <ul>
//             <li><Link to="/">Home</Link></li>
//             <li><Link to="/hotels">Hotels</Link></li>
//             <li><Link to="/blog">Blog</Link></li>
//             <li><Link to="/account">Account</Link></li>

//             {/* ⭐ CART LINK WORKING */}
//             <li>
//               <Link to="/cart">
//                 Cart{" "}
//                 {cartCount > 0 && (
//                   <span style={{ color: "#a03ce7", fontWeight: "bold" }}>
//                     ({cartCount})
//                   </span>
//                 )}
//               </Link>
//             </li>

//             <li><Link to="/dashboard">Dashboard</Link></li>
//           </ul>
//         </nav>

//         {/* RIGHT SIDE BUTTONS */}
//         <div className="auth-buttons">
//           {isLoggedIn ? (
//             <>
//               <button className="btn btn-login" onClick={handleLogout}>
//                 Logout
//               </button>
//             </>
//           ) : (
//             <>
//               <Link to="/login" className="btn btn-login">
//                 Login
//               </Link>
//               <Link to="/signup" className="btn btn-signup">
//                 Sign Up
//               </Link>
//             </>
//           )}
//         </div>
//       </div>
//     </header>
//   );
// }













// // src/components/Header.jsx
// import React, { useEffect, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { readJSON } from "../utils/storage";
// import "./Header.css";

// export default function Header({ isLoggedIn, onLogout }) {
//   const nav = useNavigate();

//   const [cartCount, setCartCount] = useState(0);
//   const [user, setUser] = useState(null);

//   // Read user + cart whenever page loads
//   useEffect(() => {
//     const refresh = () => {
//       const cu =
//         readJSON("currentUser", null) || readJSON("currentuser", null);

//       if (cu) {
//         setUser(cu);
//         if (Array.isArray(cu.cart)) {
//           setCartCount(cu.cart.length);
//         }
//       }

//       const canonical = readJSON("staynest_cart", null);
//       if (Array.isArray(canonical)) {
//         setCartCount(canonical.length);
//       }
//     };

//     refresh();

//     // Listen for updates from Cart page
//     window.addEventListener("cart-updated", refresh);

//     // Listen for localStorage changes
//     const onStorageChange = (e) => {
//       // Some browsers provide e.key === null for storage clear; we refresh anyway
//       if (!e.key || e.key.toLowerCase().includes("cart") || e.key.toLowerCase().includes("currentuser") ) {
//         refresh();
//       }
//     };
//     window.addEventListener("storage", onStorageChange);

//     return () => {
//       window.removeEventListener("cart-updated", refresh);
//       window.removeEventListener("storage", onStorageChange);
//     };
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("isLoggedIn");
//     if (onLogout) onLogout();
//     nav("/login");
//   };

//   return (
//     <header className="header">
//       <div className="nav-container">
//         {/* LOGO */}
//         <Link to="/" className="logo" aria-label="StayNest home">
//           Stay<span>Nest</span>
//         </Link>

//         {/* NAV LINKS */}
//         <nav aria-label="Main navigation">
//           <ul>
//             <li><Link to="/">Home</Link></li>
//             <li><Link to="/hotels">Hotels</Link></li>
//             <li><Link to="/blog">Blog</Link></li>
//             <li><Link to="/account">Account</Link></li>

//             {/* ⭐ CART LINK WORKING */}
//             <li>
//               <Link to="/cart">
//                 Cart{" "}
//                 {cartCount > 0 && (
//                   <span style={{ color: "#a03ce7", fontWeight: "bold" }}>
//                     ({cartCount})
//                   </span>
//                 )}
//               </Link>
//             </li>

//             <li><Link to="/dashboard">Dashboard</Link></li>
//           </ul>
//         </nav>

//         {/* RIGHT SIDE BUTTONS */}
//         <div className="auth-buttons">
//           {isLoggedIn ? (
//             <>
//               <button className="btn btn-login" onClick={handleLogout} aria-label="Logout">
//                 Logout
//               </button>
//             </>
//           ) : (
//             <>
//               <Link to="/login" className="btn btn-login">Login</Link>
//               <Link to="/signup" className="btn btn-signup">Sign Up</Link>
//             </>
//           )}
//         </div>
//       </div>
//     </header>
//   );
// }




// // src/components/Header.jsx
// import React, { useEffect, useState } from "react";
// import { Link, useNavigate, useLocation } from "react-router-dom";
// import { readJSON } from "../utils/storage";
// import "./Header.css";

// export default function Header({ isLoggedIn, onLogout }) {
//   const nav = useNavigate();
//   const location = useLocation();

//   const [cartCount, setCartCount] = useState(0);
//   const [user, setUser] = useState(null);

//   // Read user + cart whenever page loads
//   useEffect(() => {
//     const refresh = () => {
//       const cu =
//         readJSON("currentUser", null) || readJSON("currentuser", null);

//       if (cu) {
//         setUser(cu);
//         if (Array.isArray(cu.cart)) {
//           setCartCount(cu.cart.length);
//         }
//       }

//       const canonical = readJSON("staynest_cart", null);
//       if (Array.isArray(canonical)) {
//         setCartCount(canonical.length);
//       }
//     };

//     refresh();

//     // Listen for updates from Cart page
//     window.addEventListener("cart-updated", refresh);

//     // Listen for localStorage changes
//     const onStorageChange = (e) => {
//       if (!e.key || e.key.toLowerCase().includes("cart") || e.key.toLowerCase().includes("currentuser") ) {
//         refresh();
//       }
//     };
//     window.addEventListener("storage", onStorageChange);

//     return () => {
//       window.removeEventListener("cart-updated", refresh);
//       window.removeEventListener("storage", onStorageChange);
//     };
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("isLoggedIn");
//     if (onLogout) onLogout();
//     nav("/login");
//   };

//   return (
//     <header className="header">
//       <div className="nav-container">
//         {/* LOGO */}
//         <Link to="/" className="logo" aria-label="StayNest home">
//           Stay<span>Nest</span>
//         </Link>

//         {/* NAV LINKS */}
//         <nav aria-label="Main navigation">
//           <ul>
//             <li><Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link></li>
//             <li><Link to="/hotels" className={location.pathname === '/hotels' ? 'active' : ''}>Hotels</Link></li>
//             <li><Link to="/blog" className={location.pathname === '/blog' ? 'active' : ''}>Blog</Link></li>
//             <li><Link to="/account" className={location.pathname === '/account' ? 'active' : ''}>Account</Link></li>

//             {/* CART LINK */}
//             <li>
//               <Link to="/cart" className={location.pathname === '/cart' ? 'active' : ''}>
//                 Cart{" "}
//                 {cartCount > 0 && (
//                   <span style={{ color: "#a03ce7", fontWeight: "bold" }}>
//                     ({cartCount})
//                   </span>
//                 )}
//               </Link>
//             </li>

//             <li><Link to="/dashboard" className={location.pathname === '/dashboard' ? 'active' : ''}>Dashboard</Link></li>
//           </ul>
//         </nav>

//         {/* RIGHT SIDE BUTTONS */}
//         <div className="auth-buttons">
//           {isLoggedIn ? (
//             <>
//               <button className="btn btn-login" onClick={handleLogout} aria-label="Logout">
//                 Logout
//               </button>
//             </>
//           ) : (
//             <>
//               <Link to="/login" className="btn btn-login">Login</Link>
//               <Link to="/signup" className="btn btn-signup">Sign Up</Link>
//             </>
//           )}
//         </div>
//       </div>
//     </header>
//   );
// }







// src/components/Header.jsx
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { readJSON } from "../utils/storage";
import "./Header.css";

export default function Header({ isLoggedIn, onLogout }) {
  const nav = useNavigate();
  const location = useLocation();

  const [cartCount, setCartCount] = useState(0);
  const [user, setUser] = useState(null);

  // Read user + cart whenever page loads
  useEffect(() => {
    const refresh = () => {
      const cu = readJSON("currentUser", null) || readJSON("currentuser", null);

      if (cu) {
        setUser(cu);
        if (Array.isArray(cu.cart)) {
          setCartCount(cu.cart.length);
        }
      }

      const canonical = readJSON("staynest_cart", null);
      if (Array.isArray(canonical)) {
        setCartCount(canonical.length);
      }
    };

    refresh();

    // Listen for updates from Cart page
    window.addEventListener("cart-updated", refresh);

    // Listen for localStorage changes
    const onStorageChange = (e) => {
      if (!e.key || e.key.toLowerCase().includes("cart") || e.key.toLowerCase().includes("currentuser") ) {
        refresh();
      }
    };
    window.addEventListener("storage", onStorageChange);

    return () => {
      window.removeEventListener("cart-updated", refresh);
      window.removeEventListener("storage", onStorageChange);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    if (onLogout) onLogout();
    nav("/login");
  };

  return (
    <header className="header">
      <div className="nav-container">
        {/* LOGO */}
        <Link to="/" className="logo" aria-label="StayNest home">
          Stay<span>Nest</span>
        </Link>

        {/* NAV LINKS */}
        <nav aria-label="Main navigation">
          <ul>
            <li><Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link></li>
            <li><Link to="/hotels" className={location.pathname === '/hotels' ? 'active' : ''}>Hotels</Link></li>
            <li><Link to="/blog" className={location.pathname === '/blog' ? 'active' : ''}>Blog</Link></li>
            <li><Link to="/account" className={location.pathname === '/account' ? 'active' : ''}>Account</Link></li>

            {/* CART LINK */}
            <li>
              <Link to="/cart" className={location.pathname === '/cart' ? 'active' : ''}>
                Cart{" "}
                {cartCount > 0 && (
                  <span style={{ color: "#a03ce7", fontWeight: "bold" }}>
                    ({cartCount})
                  </span>
                )}
              </Link>
            </li>

            <li><Link to="/dashboard" className={location.pathname === '/dashboard' ? 'active' : ''}>Dashboard</Link></li>
          </ul>
        </nav>

        {/* RIGHT SIDE BUTTONS */}
        <div className="auth-buttons">
          {isLoggedIn ? (
            <>
              <button className="btn btn-login" onClick={handleLogout} aria-label="Logout">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-login">Login</Link>
              <Link to="/signup" className="btn btn-signup">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}