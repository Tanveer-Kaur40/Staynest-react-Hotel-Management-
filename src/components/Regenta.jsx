// import React, { useEffect, useState } from "react";

// // Single-file React component converted from regenta.html
// // - It injects the original page CSS into the document head so you get the same visuals
// // - It uses React state/effects for countdown, current time and modal behavior
// // - To use icons, add the Font Awesome CDN link to your public/index.html or let this component inject it

// export default function Regenta() {
//   const [timeLeft, setTimeLeft] = useState({ days: "00", hours: "00", minutes: "00", seconds: "00" });
//   const [nowStr, setNowStr] = useState("");
//   const [modalOpen, setModalOpen] = useState(false);

//   // target date (December 5, 2025 23:59:59)
//   const target = new Date("December 5, 2025 23:59:59").getTime();

//   useEffect(() => {
//     // Inject Font Awesome CDN if not present
//     const id = "fa-cdn-link";
//     if (!document.getElementById(id)) {
//       const link = document.createElement("link");
//       link.id = id;
//       link.rel = "stylesheet";
//       link.href = "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css";
//       document.head.appendChild(link);
//     }

//     // Inject original CSS (scoped as global styles)
//     const styleId = "regenta-styles";
//     if (!document.getElementById(styleId)) {
//       const style = document.createElement("style");
//       style.id = styleId;
//       style.innerHTML = `
//         *{margin:0;padding:0;box-sizing:border-box;font-family:'Segoe UI',Tahoma,Geneva,Verdana,sans-serif}
//         body{background-color:#f8f9fa;color:#333;line-height:1.6}
//         header{background-color:#fff;box-shadow:0 2px 10px rgba(0,0,0,0.1);position:sticky;top:0;z-index:100}
//         .top-bar{background-color:#000;color:white;padding:8px 0;font-size:.9rem}
//         .top-bar-content{max-width:1200px;margin:0 auto;display:flex;justify-content:space-between;padding:0 20px}
//         .nav-container{max-width:1200px;margin:0 auto;display:flex;justify-content:space-between;align-items:center;padding:15px 20px}
//         .logo{font-size:2rem;font-weight:700;color:#000}
//         .logo span{color:#a03ce7}
//         nav ul{display:flex;list-style:none}
//         nav ul li{margin-left:25px}
//         nav ul li a{text-decoration:none;color:#000;font-weight:500;transition:color .3s}
//         nav ul li a:hover{color:#a03ce7}
//         .auth-buttons{display:flex;gap:15px}
//         .btn{padding:8px 20px;border-radius:4px;text-decoration:none;font-weight:500;transition:all .3s}
//         .btn-login,.btn-signup{background-color:#a03ce7;color:white;border:1px solid #a03ce7}
//         .btn-login:hover,.btn-signup:hover{background-color:#8a2fc9}
//         .hero{background:linear-gradient(rgba(0,0,0,.5),rgba(0,0,0,.5)), url('https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80');background-size:cover;background-position:center;color:white;padding:80px 20px;text-align:center}
//         .hero-content{max-width:800px;margin:0 auto}
//         .hero h1{font-size:2.5rem;margin-bottom:20px}
//         .hero p{font-size:1.2rem;margin-bottom:30px;opacity:.9}
//         .regenta-banner{background:linear-gradient(45deg,#a03ce7,#8a2fc9);color:white;padding:30px 20px;text-align:center;margin:20px 0;border-radius:10px;box-shadow:0 5px 15px rgba(160,60,231,.3)}
//         .regenta-banner h2{font-size:2.2rem;margin-bottom:10px}
//         .regenta-banner p{font-size:1.3rem;opacity:.9}
//         .discount-section{background-color:#fff;padding:60px 20px;text-align:center;position:relative;overflow:hidden}
//         .container{max-width:1200px;margin:0 auto;position:relative;z-index:2}
//         .discount-badge{background:linear-gradient(45deg,#a03ce7,#8a2fc9);display:inline-block;padding:20px 40px;border-radius:12px;font-size:3rem;font-weight:800;margin-bottom:20px;color:white;box-shadow:0 10px 25px rgba(160,60,231,.3);animation:popIn 1s ease-out,float 3s ease-in-out infinite;position:relative;transform-style:preserve-3d;transform:perspective(500px) rotateX(5deg);text-shadow:2px 2px 4px rgba(0,0,0,.2)}
//         .discount-badge::before{content:'';position:absolute;top:-5px;left:-5px;right:-5px;bottom:-5px;background:linear-gradient(45deg,#a03ce7,#8a2fc9,#a03ce7);border-radius:15px;z-index:-1;filter:blur(15px);opacity:.7;animation:glow 2s ease-in-out infinite alternate}
//         @keyframes popIn{0%{transform:scale(.5) perspective(500px) rotateX(10deg);opacity:0}70%{transform:scale(1.1) perspective(500px) rotateX(-2deg)}100%{transform:scale(1) perspective(500px) rotateX(5deg);opacity:1}}
//         @keyframes float{0%,100%{transform:perspective(500px) rotateX(5deg) translateY(0)}50%{transform:perspective(500px) rotateX(5deg) translateY(-10px)}}
//         @keyframes glow{from{opacity:.5;transform:scale(1)}to{opacity:.8;transform:scale(1.05)}}
//         .discount-subtitle{font-size:1.3rem;margin:15px 0;color:#000}
//         .validity{font-size:1.2rem;margin-top:20px;background-color:#f8f9fa;display:inline-block;padding:10px 20px;border-radius:6px;border-left:4px solid #a03ce7}
//         .offer-status{display:inline-block;background:linear-gradient(45deg,#2ecc71,#27ae60);padding:12px 25px;border-radius:30px;margin-top:20px;font-weight:700;color:white;font-size:1.1rem;box-shadow:0 5px 15px rgba(46,204,113,.3);animation:statusPop 1.5s ease-out,statusPulse 2s infinite;position:relative;overflow:hidden}
//         .offer-status::before{content:'';position:absolute;top:0;left:-100%;width:100%;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.3),transparent);animation:shine 3s infinite}
//         @keyframes statusPop{0%{transform:scale(0);opacity:0}70%{transform:scale(1.1)}100%{transform:scale(1);opacity:1}}
//         @keyframes statusPulse{0%{box-shadow:0 5px 15px rgba(46,204,113,.3)}50%{box-shadow:0 8px 25px rgba(46,204,113,.5)}100%{box-shadow:0 5px 15px rgba(46,204,113,.3)}}
//         @keyframes shine{0%{left:-100%}100%{left:100%}}
//         .countdown{display:flex;justify-content:center;gap:20px;margin-top:30px;flex-wrap:wrap}
//         .countdown-item{background-color:#000;color:white;padding:20px 15px;border-radius:8px;min-width:100px;text-align:center;transition:transform .3s;box-shadow:0 5px 15px rgba(0,0,0,.1)}
//         .countdown-item:hover{transform:translateY(-5px)}
//         .countdown-value{font-size:2rem;font-weight:700;display:block;margin-bottom:5px}
//         .countdown-label{font-size:.9rem;opacity:.8;text-transform:uppercase;letter-spacing:1px}
//         .features{display:flex;flex-wrap:wrap;justify-content:center;gap:25px;margin:60px 0}
//         .feature-card{background-color:#fff;border-radius:8px;padding:25px 20px;width:270px;text-align:center;transition:transform .3s,box-shadow .3s;box-shadow:0 5px 15px rgba(0,0,0,.05)}
//         .feature-card:hover{transform:translateY(-10px);box-shadow:0 15px 30px rgba(0,0,0,.1)}
//         .feature-icon{font-size:2.5rem;margin-bottom:15px;color:#a03ce7}
//         .feature-card h3{font-size:1.3rem;margin-bottom:10px;color:#000}
//         .cta-section{text-align:center;margin-bottom:60px}
//         .cta-button{background:linear-gradient(45deg,#a03ce7,#8a2fc9);border:none;color:white;padding:15px 40px;font-size:1.2rem;border-radius:6px;cursor:pointer;transition:all .3s;font-weight:600;box-shadow:0 5px 15px rgba(0,0,0,.1);position:relative;overflow:hidden}
//         .cta-button:hover{transform:translateY(-3px);box-shadow:0 10px 20px rgba(0,0,0,.2)}
//         .cta-button::before{content:'';position:absolute;top:0;left:-100%;width:100%;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.3),transparent);transition:left .5s}
//         .cta-button:hover::before{left:100%}
//         footer{background-color:#000;color:white;padding:40px 20px;text-align:center}
//         .footer-content{max-width:1200px;margin:0 auto}
//         .footer-logo{font-size:2rem;font-weight:700;margin-bottom:20px}
//         .footer-logo span{color:#a03ce7}
//         .footer-links{display:flex;justify-content:center;gap:30px;margin:20px 0;flex-wrap:wrap}
//         .footer-links a{color:#ecf0f1;text-decoration:none;transition:color .3s}
//         .footer-links a:hover{color:#a03ce7}
//         .copyright{margin-top:20px;opacity:.7;font-size:.9rem}
//         @media (max-width:768px){.nav-container{flex-direction:column;padding:15px}nav ul{margin-top:15px;flex-wrap:wrap;justify-content:center}nav ul li{margin:5px 10px}.auth-buttons{margin-top:15px}.discount-badge{font-size:2rem;padding:15px 30px}.features{flex-direction:column;align-items:center}.feature-card{width:100%;max-width:350px}.countdown-item{min-width:70px;padding:15px 10px}.countdown-value{font-size:1.5rem}}
//         .bg-element{position:absolute;border-radius:50%;opacity:.1;z-index:1}
//         .bg-1{width:200px;height:200px;background:#a03ce7;top:-100px;right:-50px}
//         .bg-2{width:150px;height:150px;background:#2ecc71;bottom:-75px;left:-50px}
//         .bg-3{width:100px;height:100px;background:#a03ce7;top:50%;left:10%}
//         .current-time{margin-top:20px;font-size:1rem;color:#666;background-color:#f8f9fa;padding:10px 15px;border-radius:6px;display:inline-block}
//       `;
//       document.head.appendChild(style);
//     }

//     // Countdown + current time updater
//     const interval = setInterval(() => {
//       const now = new Date().getTime();
//       const left = target - now;

//       // current time display
//       const currentDate = new Date();
//       const hours = String(currentDate.getHours()).padStart(2, "0");
//       const minutes = String(currentDate.getMinutes()).padStart(2, "0");
//       const day = String(currentDate.getDate()).padStart(2, "0");
//       const month = String(currentDate.getMonth() + 1).padStart(2, "0");
//       const year = currentDate.getFullYear();
//       setNowStr(`ENG IN | ${hours}:${minutes} | ${day}-${month}-${year}`);

//       if (left < 0) {
//         setTimeLeft({ days: "00", hours: "00", minutes: "00", seconds: "00" });
//       } else {
//         const days = Math.floor(left / (1000 * 60 * 60 * 24));
//         const hours = Math.floor((left % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
//         const minutes = Math.floor((left % (1000 * 60 * 60)) / (1000 * 60));
//         const seconds = Math.floor((left % (1000 * 60)) / 1000);
//         setTimeLeft({ days: String(days).padStart(2, "0"), hours: String(hours).padStart(2, "0"), minutes: String(minutes).padStart(2, "0"), seconds: String(seconds).padStart(2, "0") });
//       }
//     }, 1000);

//     return () => clearInterval(interval);
//   }, [target]);

//   function openModal() {
//     setModalOpen(true);
//   }
//   function closeModal() {
//     setModalOpen(false);
//   }

//   return (
//     <div>
//       <div className="top-bar">
//         <div className="top-bar-content">
//           <div>Welcome to StayNest - Book your perfect stay today!</div>
//           <div>Contact: support@staynest.com</div>
//         </div>
//       </div>

//       <header>
//         <div className="nav-container">
//           <div className="logo">Stay<span>Nest</span></div>
//           <nav>
//             <ul>
//               <li><a href="#">Home</a></li>
//               <li><a href="#">Hotels</a></li>
//               <li><a href="#">Account</a></li>
//               <li><a href="#">Blog</a></li>
//               <li><a href="#">Cart</a></li>
//               <li><a href="#">Dashboard</a></li>
//             </ul>
//           </nav>
//           <div className="auth-buttons">
//             <a className="btn btn-login" href="#">Login</a>
//             <a className="btn btn-signup" href="#">Sign Up</a>
//           </div>
//         </div>
//       </header>

//       <section className="hero">
//         <div className="hero-content">
//           <h1>Book Unique Experiences</h1>
//           <p>Discover top rated hotels, shops and restaurants around the world.</p>
//         </div>
//       </section>

//       <section className="container">
//         <div className="regenta-banner">
//           <h2>Up to 30% off on Regenta Hotels</h2>
//           <p>Valid till: 5th December '25</p>
//         </div>
//       </section>

//       <section className="discount-section">
//         <div className="bg-element bg-1" />
//         <div className="bg-element bg-2" />
//         <div className="bg-element bg-3" />

//         <div className="container">
//           <div className="discount-badge">UP TO 30% OFF</div>
//           <p className="discount-subtitle">Book your stay now and enjoy exclusive discounts</p>
//           <div className="validity">Valid till: 5th December 2025</div>
//           <div className="offer-status">{new Date().getTime() > target ? 'OFFER EXPIRED ' : 'OFFER EXTENDED! '}<i className="fas fa-gift" /></div>

//           <div className="countdown">
//             <div className="countdown-item">
//               <span className="countdown-value">{timeLeft.days}</span>
//               <span className="countdown-label">Days</span>
//             </div>
//             <div className="countdown-item">
//               <span className="countdown-value">{timeLeft.hours}</span>
//               <span className="countdown-label">Hours</span>
//             </div>
//             <div className="countdown-item">
//               <span className="countdown-value">{timeLeft.minutes}</span>
//               <span className="countdown-label">Minutes</span>
//             </div>
//             <div className="countdown-item">
//               <span className="countdown-value">{timeLeft.seconds}</span>
//               <span className="countdown-label">Seconds</span>
//             </div>
//           </div>

//           <div className="current-time">{nowStr}</div>
//         </div>
//       </section>

//       <section className="container">
//         <div className="features">
//           <div className="feature-card">
//             <div className="feature-icon"><i className="fas fa-bed" /></div>
//             <h3>Luxury Rooms</h3>
//             <p>Spacious and elegantly designed rooms with premium amenities for your comfort</p>
//           </div>

//           <div className="feature-card">
//             <div className="feature-icon"><i className="fas fa-utensils" /></div>
//             <h3>Fine Dining</h3>
//             <p>Exquisite culinary experiences with world-class chefs and diverse cuisines</p>
//           </div>

//           <div className="feature-card">
//             <div className="feature-icon"><i className="fas fa-swimming-pool" /></div>
//             <h3>Premium Facilities</h3>
//             <p>Swimming pool, spa, fitness center and more for your relaxation</p>
//           </div>

//           <div className="feature-card">
//             <div className="feature-icon"><i className="fas fa-map-marker-alt" /></div>
//             <h3>Prime Locations</h3>
//             <p>Strategically located in major cities and popular tourist destinations</p>
//           </div>
//         </div>
//       </section>

//       <section className="cta-section">
//         <button className="cta-button" onClick={openModal}>
//           <i className="fas fa-calendar-check" /> BOOK NOW & SAVE
//         </button>
//       </section>

//       <footer>
//         <div className="footer-content">
//           <div className="footer-logo">StayNest</div>
//           <h2 style={{ marginBottom: 15, color: "#a03ce7" }}>About Us</h2>
//           <div className="footer-links">
//             <a href="#">Contact</a>
//             <a href="#">Privacy Policy</a>
//             <a href="#">Terms of Service</a>
//             <a href="#">FAQ</a>
//           </div>
//           <div className="copyright">© 2025 StayNest. All rights reserved. | Book your perfect stay with us</div>
//         </div>
//       </footer>

//       {/* Modal */}
//       {modalOpen && (
//         <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", backgroundColor: "rgba(0,0,0,0.7)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000 }}>
//           <div style={{ background: "linear-gradient(135deg,#a03ce7,#8a2fc9)", padding: 30, borderRadius: 8, textAlign: "center", maxWidth: 500, width: "90%", color: "white" }}>
//             <h2 style={{ marginBottom: 15 }}>Special Offer Applied!</h2>
//             <p style={{ marginBottom: 20 }}>You're being redirected to our booking page with your 30% discount automatically applied.</p>
//             <button onClick={closeModal} style={{ background: "#fff", color: "#a03ce7", border: "none", padding: "10px 25px", borderRadius: 4, cursor: "pointer", fontWeight: 600 }}>Continue</button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }


//2)

// import React, { useEffect, useState } from "react";
// import { useLocation } from "react-router-dom";

// /**
//  * Regenta page — standalone scoped styles inside this component to avoid
//  * conflicts with global CSS. Overwrite your existing src/components/Regenta.jsx
//  * with this file.
//  */

// export default function Regenta() {
//   const [timeLeft, setTimeLeft] = useState({
//     days: "00",
//     hours: "00",
//     minutes: "00",
//     seconds: "00",
//   });
//   const [nowStr, setNowStr] = useState("");
//   const [modalOpen, setModalOpen] = useState(false);
//   const location = useLocation();

//   // target date (December 5, 2025 23:59:59) — update if needed
//   const target = new Date("December 5, 2025 23:59:59").getTime();

//   // open modal if navigated here with state.openModal
//   useEffect(() => {
//     if (location?.state?.openModal) {
//       setTimeout(() => setModalOpen(true), 200);
//     }
//   }, [location]);

//   // inject Font Awesome (if not already present)
//   useEffect(() => {
//     const id = "fa-cdn-link";
//     if (!document.getElementById(id)) {
//       const link = document.createElement("link");
//       link.id = id;
//       link.rel = "stylesheet";
//       link.href =
//         "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css";
//       document.head.appendChild(link);
//     }

//     // scoped CSS for Regenta page
//     const styleId = "regenta-scoped-styles";
//     if (!document.getElementById(styleId)) {
//       const style = document.createElement("style");
//       style.id = styleId;
//       style.innerHTML = `
//         /* Scoped to .regenta-page to avoid breaking other pages */
//         .regenta-page * { box-sizing: border-box; }
//         .regenta-page { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #222; background: #fff; }

//         /* Header/top spacing (keeps sticky header from overlapping content) */
//         .regenta-hero-spacer { height: 90px; } /* tweak if your header height differs */

//         /* Banner */
//         .regenta-banner-wrap { max-width: 1200px; margin: 28px auto; padding: 40px 28px; border-radius: 14px;
//           background: linear-gradient(135deg,#a03ce7,#8a2fc9); color: #fff; box-shadow: 0 18px 40px rgba(160,60,231,0.18);
//           text-align:center; position: relative;
//         }
//         .regenta-banner-wrap h1 { font-size: 36px; margin: 0 0 8px; font-weight:700; letter-spacing:0.2px; }
//         .regenta-banner-wrap p { font-size: 18px; margin: 0; opacity: 0.95; }

//         /* Main container */
//         .regenta-container { max-width: 1200px; margin: 40px auto; padding: 0 20px; }

//         /* Big badge */
//         .regenta-badge {
//           display: inline-block;
//           background: linear-gradient(90deg,#8a2fc9,#a03ce7);
//           color: #fff;
//           padding: 28px 48px;
//           border-radius: 12px;
//           font-weight: 800;
//           font-size: 36px;
//           letter-spacing: 1px;
//           box-shadow: 0 30px 60px rgba(160,60,231,0.18), 0 6px 18px rgba(0,0,0,0.05);
//           transform: translateY(10px);
//         }

//         .regenta-subtitle { text-align:center; margin-top:22px; font-size:18px; color:#222; opacity:0.95; }

//         /* validity + status row */
//         .regenta-status-row { display:flex; gap:20px; align-items:center; justify-content:center; margin-top:28px; flex-wrap:wrap; }
//         .regenta-validity {
//           background: #f6f9f8;
//           padding: 12px 18px;
//           border-radius: 8px;
//           border-left: 4px solid #a03ce7;
//           font-size:16px;
//           box-shadow: 0 6px 18px rgba(0,0,0,0.03);
//         }
//         .regenta-offer-status {
//           background: linear-gradient(90deg,#2ecc71,#27ae60);
//           padding: 12px 20px;
//           color: white;
//           border-radius: 30px;
//           font-weight:700;
//           display:inline-flex;
//           align-items:center;
//           gap:10px;
//           box-shadow: 0 12px 30px rgba(46,204,113,0.18);
//         }

//         /* Countdown grid */
//         .regenta-countdown { display:flex; gap:18px; align-items:center; justify-content:center; margin-top:30px; flex-wrap:wrap; }
//         .regenta-countdown-item {
//           background:#0b0b0b;
//           color:#fff;
//           padding:20px 22px;
//           min-width:110px;
//           border-radius:10px;
//           text-align:center;
//           box-shadow: 0 18px 30px rgba(0,0,0,0.12);
//         }
//         .regenta-countdown-value { font-size:28px; font-weight:800; display:block; margin-bottom:6px; letter-spacing:1px; }
//         .regenta-countdown-label { font-size:12px; opacity:0.8; text-transform:uppercase; letter-spacing:1px; }

//         /* current time */
//         .regenta-current-time { display:block; text-align:center; margin-top:18px; color:#666; font-size:14px; }

//         /* features grid */
//         .regenta-features { display:grid; grid-template-columns: repeat(4,1fr); gap:24px; margin-top:50px; }
//         .regenta-feature-card {
//           background:#fff; border-radius:12px; padding:28px; text-align:center; box-shadow: 0 18px 30px rgba(0,0,0,0.06);
//         }
//         .regenta-feature-icon { font-size:28px; color:#a03ce7; margin-bottom:12px; }
//         .regenta-feature-card h3 { margin:6px 0 10px; font-size:18px; }
//         .regenta-feature-card p { color:#666; line-height:1.6; font-size:14px; }

//         /* CTA */
//         .regenta-cta { text-align:center; margin:48px 0 80px; }
//         .regenta-cta-button {
//           background: linear-gradient(90deg,#a03ce7,#8a2fc9);
//           color:#fff; padding:14px 36px; border-radius:10px; border:none; font-weight:700; font-size:18px;
//           box-shadow: 0 16px 40px rgba(160,60,231,0.14);
//         }

//         /* Footer spacer for mobile */
//         .regenta-footer-spacer { height:60px; }

//         /* Responsive */
//         @media (max-width: 980px) {
//           .regenta-features { grid-template-columns: repeat(2,1fr); }
//           .regenta-badge { font-size:28px; padding: 20px 36px; }
//           .regenta-banner-wrap h1 { font-size:28px; }
//         }
//         @media (max-width: 560px) {
//           .regenta-features { grid-template-columns: 1fr; }
//           .regenta-countdown-item { min-width:80px; padding:14px; }
//           .regenta-badge { width: 90%; display:block; margin: 0 auto; font-size:22px; }
//           .regenta-banner-wrap { padding: 28px 18px; border-radius:12px; }
//           .regenta-container { padding: 0 14px; }
//         }
//       `;
//       document.head.appendChild(style);
//     }
//   }, []);

//   // countdown + current time
//   useEffect(() => {
//     const interval = setInterval(() => {
//       const now = new Date().getTime();
//       const left = target - now;

//       // current time
//       const currentDate = new Date();
//       const hours = String(currentDate.getHours()).padStart(2, "0");
//       const minutes = String(currentDate.getMinutes()).padStart(2, "0");
//       const day = String(currentDate.getDate()).padStart(2, "0");
//       const month = String(currentDate.getMonth() + 1).padStart(2, "0");
//       const year = currentDate.getFullYear();
//       setNowStr(`ENG IN | ${hours}:${minutes} | ${day}-${month}-${year}`);

//       if (left < 0) {
//         setTimeLeft({ days: "00", hours: "00", minutes: "00", seconds: "00" });
//       } else {
//         const days = Math.floor(left / (1000 * 60 * 60 * 24));
//         const hours = Math.floor((left % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
//         const minutes = Math.floor((left % (1000 * 60 * 60)) / (1000 * 60));
//         const seconds = Math.floor((left % (1000 * 60)) / 1000);
//         setTimeLeft({
//           days: String(days).padStart(2, "0"),
//           hours: String(hours).padStart(2, "0"),
//           minutes: String(minutes).padStart(2, "0"),
//           seconds: String(seconds).padStart(2, "0"),
//         });
//       }
//     }, 1000);

//     return () => clearInterval(interval);
//   }, [target]);

//   function openModal() {
//     setModalOpen(true);
//   }
//   function closeModal() {
//     setModalOpen(false);
//   }

//   return (
//     <div className="regenta-page">
//       {/* small spacer to avoid header overlap (tweak in case your header size differs) */}
//       <div className="regenta-hero-spacer" />

//       {/* Banner */}
//       <div className="regenta-banner-wrap" role="banner" aria-label="Regenta offer banner">
//         <h1>Up to 30% off on Regenta Hotels</h1>
//         <p>Valid till: 5th December '25</p>
//       </div>

//       <main className="regenta-container">
//         <div style={{ textAlign: "center", marginTop: 30 }}>
//           <div className="regenta-badge">UP TO 30% OFF</div>
//           <div className="regenta-subtitle">Book your stay now and enjoy exclusive discounts</div>
//         </div>

//         <div className="regenta-status-row">
//           <div className="regenta-validity">Valid till: 5th December 2025</div>
//           <div className="regenta-offer-status">
//             {new Date().getTime() > target ? "OFFER EXPIRED" : "OFFER EXTENDED!"}
//             <i className="fas fa-gift" aria-hidden="true"></i>
//           </div>
//         </div>

//         <div className="regenta-countdown" aria-live="polite">
//           <div className="regenta-countdown-item">
//             <span className="regenta-countdown-value">{timeLeft.days}</span>
//             <span className="regenta-countdown-label">Days</span>
//           </div>
//           <div className="regenta-countdown-item">
//             <span className="regenta-countdown-value">{timeLeft.hours}</span>
//             <span className="regenta-countdown-label">Hours</span>
//           </div>
//           <div className="regenta-countdown-item">
//             <span className="regenta-countdown-value">{timeLeft.minutes}</span>
//             <span className="regenta-countdown-label">Minutes</span>
//           </div>
//           <div className="regenta-countdown-item">
//             <span className="regenta-countdown-value">{timeLeft.seconds}</span>
//             <span className="regenta-countdown-label">Seconds</span>
//           </div>
//         </div>

//         <div className="regenta-current-time">{nowStr}</div>

//         {/* Features */}
//         <div className="regenta-features" role="list">
//           <div className="regenta-feature-card" role="listitem">
//             <div className="regenta-feature-icon"><i className="fas fa-bed" /></div>
//             <h3>Luxury Rooms</h3>
//             <p>Spacious and elegantly designed rooms with premium amenities for your comfort</p>
//           </div>

//           <div className="regenta-feature-card" role="listitem">
//             <div className="regenta-feature-icon"><i className="fas fa-utensils" /></div>
//             <h3>Fine Dining</h3>
//             <p>Exquisite culinary experiences with world-class chefs and diverse cuisines</p>
//           </div>

//           <div className="regenta-feature-card" role="listitem">
//             <div className="regenta-feature-icon"><i className="fas fa-swimming-pool" /></div>
//             <h3>Premium Facilities</h3>
//             <p>Swimming pool, spa, fitness center and more for your relaxation</p>
//           </div>

//           <div className="regenta-feature-card" role="listitem">
//             <div className="regenta-feature-icon"><i className="fas fa-map-marker-alt" /></div>
//             <h3>Prime Locations</h3>
//             <p>Strategically located in major cities and popular tourist destinations</p>
//           </div>
//         </div>

//         {/* CTA */}
//         <div className="regenta-cta">
//           <button className="regenta-cta-button" onClick={openModal}>
//             <i className="fas fa-calendar-check" style={{ marginRight: 10 }}></i>
//             BOOK NOW & SAVE
//           </button>
//         </div>
//       </main>

//       <div className="regenta-footer-spacer" />

//       {/* Modal */}
//       {modalOpen && (
//         <div
//           style={{
//             position: "fixed",
//             top: 0,
//             left: 0,
//             width: "100%",
//             height: "100%",
//             backgroundColor: "rgba(0,0,0,0.7)",
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//             zIndex: 9999,
//             padding: 20,
//           }}
//           role="dialog"
//           aria-modal="true"
//         >
//           <div
//             style={{
//               background: "linear-gradient(135deg,#a03ce7,#8a2fc9)",
//               padding: 26,
//               borderRadius: 10,
//               textAlign: "center",
//               maxWidth: 520,
//               width: "100%",
//               color: "#fff",
//             }}
//           >
//             <h2 style={{ marginBottom: 12 }}>Special Offer Applied!</h2>
//             <p style={{ marginBottom: 18 }}>
//               You're being redirected to our booking page with your 30% discount
//               automatically applied.
//             </p>
//             <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
//               <button
//                 onClick={() => {
//                   // placeholder: replace with booking navigation if needed
//                   closeModal();
//                 }}
//                 style={{
//                   background: "#fff",
//                   color: "#a03ce7",
//                   border: "none",
//                   padding: "10px 22px",
//                   borderRadius: 8,
//                   fontWeight: 700,
//                   cursor: "pointer",
//                 }}
//               >
//                 Continue
//               </button>
//               <button
//                 onClick={() => setModalOpen(false)}
//                 style={{
//                   background: "rgba(255,255,255,0.15)",
//                   color: "#fff",
//                   border: "none",
//                   padding: "10px 18px",
//                   borderRadius: 8,
//                   cursor: "pointer",
//                 }}
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }





// // src/components/Regenta.jsx
// import React, { useEffect, useState, useRef } from "react";
// import { useLocation } from "react-router-dom";
// import Header from "./Header";
// import Footer from "./Footer";

// export default function Regenta() {
//   const location = useLocation();
//   const [isLoggedIn, setIsLoggedIn] = useState(
//     localStorage.getItem("isLoggedIn") === "true"
//   );

//   const [timeLeft, setTimeLeft] = useState({
//     days: "00",
//     hours: "00",
//     minutes: "00",
//     seconds: "00",
//   });
//   const [nowStr, setNowStr] = useState("");
//   const [modalOpen, setModalOpen] = useState(false);
//   const target = new Date("December 5, 2025 23:59:59").getTime();

//   // refs for animation observer
//   const featuresRef = useRef(null);
//   const countdownRef = useRef(null);
//   const badgeRef = useRef(null);

//   useEffect(() => {
//     // Open modal if navigated with state.openModal
//     if (location?.state?.openModal) {
//       setTimeout(() => setModalOpen(true), 220);
//     }

//     // Font Awesome injection (if not already present)
//     const faId = "fa-cdn-link";
//     if (!document.getElementById(faId)) {
//       const link = document.createElement("link");
//       link.id = faId;
//       link.rel = "stylesheet";
//       link.href =
//         "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css";
//       document.head.appendChild(link);
//     }

//     // Scoped styles - high specificity inside .regenta-page to avoid breaking other pages
//     const styleId = "regenta-enhanced-styles";
//     if (!document.getElementById(styleId)) {
//       const style = document.createElement("style");
//       style.id = styleId;
//       style.innerHTML = `
//       /* ---------- Scoped Regenta page styles ---------- */
//       .regenta-page * { box-sizing: border-box; }
//       .regenta-page { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #222; background: #fff; }

//       /* header spacer so banner lined below header */
//       .regenta-hero-spacer { height: 96px; }

//       /* banner */
//       .regenta-banner-wrap { max-width: 1200px; margin: 22px auto; padding: 44px 28px; border-radius: 14px;
//         background: linear-gradient(135deg,#a03ce7,#8a2fc9); color: #fff; box-shadow: 0 22px 50px rgba(160,60,231,0.18);
//         text-align:center; position: relative; transition: transform .45s ease;
//       }
//       .regenta-banner-wrap:hover { transform: translateY(-6px); }
//       .regenta-banner-wrap h1 { font-size: 36px; margin: 0 0 8px; font-weight:700; letter-spacing:0.2px; }
//       .regenta-banner-wrap p { font-size: 18px; margin: 0; opacity: 0.95; }

//       .regenta-container { max-width: 1200px; margin: 36px auto; padding: 0 20px; }

//       /* animated badge */
//       .regenta-badge {
//         display:inline-block;
//         background: linear-gradient(90deg,#8a2fc9,#a03ce7);
//         color:#fff;
//         padding: 26px 44px;
//         border-radius: 12px;
//         font-weight: 800;
//         font-size: 32px;
//         letter-spacing: 1px;
//         box-shadow: 0 30px 70px rgba(160,60,231,0.16);
//         transform: translateY(0);
//         transition: transform .5s cubic-bezier(.2,.9,.3,1), box-shadow .3s;
//         animation: badgeFloat 4s ease-in-out infinite;
//       }
//       @keyframes badgeFloat {
//         0% { transform: translateY(0) rotateX(0); }
//         50% { transform: translateY(-12px) rotateX(0.5deg); }
//         100% { transform: translateY(0) rotateX(0); }
//       }
//       .regenta-badge:hover { transform: translateY(-6px) scale(1.02); }

//       .regenta-subtitle { text-align:center; margin-top:18px; font-size:18px; color:#222; opacity:0.95; }

//       .regenta-status-row { display:flex; gap:20px; align-items:center; justify-content:center; margin-top:26px; flex-wrap:wrap; }
//       .regenta-validity {
//         background: #f8fbfb; padding: 12px 18px; border-radius: 10px;
//         border-left: 4px solid #a03ce7; font-size:16px; box-shadow: 0 10px 24px rgba(0,0,0,0.04);
//       }

//       .regenta-offer-status {
//         background: linear-gradient(90deg,#ff6b5a,#d84c3f); /* red/orange for expired */
//         padding: 12px 20px; color: white; border-radius: 30px; font-weight:700; display:inline-flex; align-items:center; gap:10px;
//         box-shadow: 0 14px 40px rgba(216,76,63,0.12); position:relative; overflow:hidden;
//       }
//       .regenta-offer-status.active { background: linear-gradient(90deg,#2ecc71,#27ae60); box-shadow: 0 14px 40px rgba(46,204,113,0.12); }
//       .regenta-offer-status::before { content: ''; position:absolute; left:-120%; top:0; width:40%; height:100%; background: linear-gradient(90deg, rgba(255,255,255,0.14), rgba(255,255,255,0.05), rgba(255,255,255,0.14)); transform: skewX(-15deg); animation: shine 3.2s linear infinite; opacity:.3; }
//       @keyframes shine { 0% { left:-120%; } 100% { left:120%; } }

//       .regenta-countdown { display:flex; gap:18px; align-items:center; justify-content:center; margin-top:28px; flex-wrap:wrap; }
//       .regenta-countdown-item {
//         background:#0b0b0b; color:#fff; padding:18px 20px; min-width:110px; border-radius:10px; text-align:center;
//         box-shadow: 0 20px 40px rgba(0,0,0,0.12); transform: translateY(20px); opacity:0; transition: transform .6s ease, opacity .6s ease;
//       }
//       .regenta-countdown-item.visible { transform: translateY(0); opacity:1; }
//       .regenta-countdown-value { font-size:26px; font-weight:800; display:block; margin-bottom:6px; letter-spacing:1px; }
//       .regenta-countdown-label { font-size:12px; opacity:0.85; text-transform:uppercase; letter-spacing:1px; }

//       .regenta-current-time { text-align:center; margin-top:14px; color:#666; font-size:14px; opacity:.95; }

//       .regenta-features { display:grid; grid-template-columns: repeat(4,1fr); gap:24px; margin-top:44px; }
//       .regenta-feature-card {
//         background:#fff; border-radius:12px; padding:24px; text-align:center; box-shadow: 0 20px 40px rgba(0,0,0,0.06);
//         transform: translateY(18px); opacity:0; transition: transform .6s cubic-bezier(.2,.9,.3,1), opacity .6s;
//       }
//       .regenta-feature-card.visible { transform: translateY(0); opacity:1; }
//       .regenta-feature-icon { font-size:28px; color:#a03ce7; margin-bottom:12px; }
//       .regenta-feature-card h3 { margin:6px 0 10px; font-size:18px; }
//       .regenta-feature-card p { color:#666; line-height:1.6; font-size:14px; }

//       .regenta-cta { text-align:center; margin:44px 0 84px; }
//       .regenta-cta-button {
//         position: relative;
//         background: linear-gradient(90deg,#a03ce7,#8a2fc9);
//         color:#fff; padding:14px 36px; border-radius:12px; border:none; font-weight:800; font-size:18px;
//         box-shadow: 0 20px 50px rgba(160,60,231,0.14); cursor:pointer; overflow:hidden;
//       }
//       .regenta-cta-button::after {
//         content: ''; position:absolute; left:-100%; top:0; width:100%; height:100%; background: linear-gradient(90deg, rgba(255,255,255,0.2), rgba(255,255,255,0.06), rgba(255,255,255,0.2)); transform: skewX(-18deg); transition: left .5s;
//       }
//       .regenta-cta-button:hover::after { left:100%; }
//       .regenta-cta-button:active { transform: translateY(2px); }

//       /* Footer overrides but only for when this page rendered */
//       .regenta-page footer { background: #000 !important; color: #fff !important; padding: 48px 20px !important; box-shadow: none !important; }
//       .regenta-page footer .footer-content { max-width:1200px; margin:0 auto; display:flex; flex-direction:column; align-items:center; gap:18px; }
//       .regenta-page footer .footer-logo { font-size:36px; font-weight:800; color:#fff; }
//       .regenta-page footer h2 { color:#a03ce7; margin:0; }
//       .regenta-page footer .footer-links { display:flex; gap:28px; flex-wrap:wrap; justify-content:center; }
//       .regenta-page footer .footer-links a { color:#ecf0f1; text-decoration:none; transition: color .2s; }
//       .regenta-page footer .footer-links a:hover { color:#a03ce7; }
//       .regenta-page footer .copyright { color:#b8b8b8; margin-top:8px; font-size:15px; opacity:0.95; }

//       /* small thin separator for footer (keeps look similar to home) */
//       .regenta-page footer::before { content:''; display:block; width:92%; height:1px; background: rgba(255,255,255,0.06); margin: 18px auto 0; }

//       /* Responsive tweaks */
//       @media (max-width: 980px) {
//         .regenta-features { grid-template-columns: repeat(2,1fr); }
//         .regenta-banner-wrap h1 { font-size:28px; }
//         .regenta-badge { font-size:28px; padding: 20px 30px; }
//       }
//       @media (max-width: 560px) {
//         .regenta-features { grid-template-columns: 1fr; }
//         .regenta-countdown-item { min-width:80px; padding:14px; }
//         .regenta-banner-wrap { padding: 26px 12px; border-radius:12px; }
//         .regenta-hero-spacer { height: 112px; } /* sometimes header grows on mobile */
//       }
//       `;
//       document.head.appendChild(style);
//     }

//     // Intersection observer to reveal cards when visible
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             entry.target.classList.add("visible");
//           }
//         });
//       },
//       { threshold: 0.15 }
//     );

//     // observe feature cards and countdown items
//     const featureCards = featuresRef.current?.querySelectorAll(".regenta-feature-card") || [];
//     featureCards.forEach((el, i) => {
//       // stagger entrance
//       el.style.transitionDelay = `${i * 120}ms`;
//       observer.observe(el);
//     });

//     const countdownItems = countdownRef.current?.querySelectorAll(".regenta-countdown-item") || [];
//     countdownItems.forEach((el, i) => {
//       el.style.transitionDelay = `${i * 100}ms`;
//       observer.observe(el);
//     });

//     // animate the badge slightly on initial load
//     if (badgeRef.current) {
//       badgeRef.current.animate([{ transform: "translateY(10px)" }, { transform: "translateY(0)" }], {
//         duration: 700,
//         easing: "cubic-bezier(.2,.9,.3,1)",
//       });
//     }

//     return () => observer.disconnect();
//   }, [location]);

//   // countdown + current time
//   useEffect(() => {
//     const interval = setInterval(() => {
//       const now = new Date().getTime();
//       const left = target - now;

//       // current time
//       const currentDate = new Date();
//       const hours = String(currentDate.getHours()).padStart(2, "0");
//       const minutes = String(currentDate.getMinutes()).padStart(2, "0");
//       const day = String(currentDate.getDate()).padStart(2, "0");
//       const month = String(currentDate.getMonth() + 1).padStart(2, "0");
//       const year = currentDate.getFullYear();
//       setNowStr(`ENG IN | ${hours}:${minutes} | ${day}-${month}-${year}`);

//       if (left < 0) {
//         setTimeLeft({ days: "00", hours: "00", minutes: "00", seconds: "00" });
//       } else {
//         const days = Math.floor(left / (1000 * 60 * 60 * 24));
//         const hours = Math.floor((left % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
//         const minutes = Math.floor((left % (1000 * 60 * 60)) / (1000 * 60));
//         const seconds = Math.floor((left % (1000 * 60)) / 1000);
//         setTimeLeft({
//           days: String(days).padStart(2, "0"),
//           hours: String(hours).padStart(2, "0"),
//           minutes: String(minutes).padStart(2, "0"),
//           seconds: String(seconds).padStart(2, "0"),
//         });
//       }
//     }, 1000);

//     return () => clearInterval(interval);
//   }, [target]);

//   // storage listener (keeps header login state in sync)
//   useEffect(() => {
//     const onStorage = () => setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
//     window.addEventListener("storage", onStorage);
//     return () => window.removeEventListener("storage", onStorage);
//   }, []);

//   // handlers
//   function handleLogout() {
//     localStorage.removeItem("isLoggedIn");
//     setIsLoggedIn(false);
//   }
//   function openModal() {
//     setModalOpen(true);
//   }
//   function closeModal() {
//     setModalOpen(false);
//   }

//   const isExpired = new Date().getTime() > target;

//   return (
//     <div className="regenta-page">
//       {/* Header */}
//       <Header isLoggedIn={isLoggedIn} onLogout={handleLogout} />

//       {/* spacer so header doesn't overlap */}
//       <div className="regenta-hero-spacer" />

//       {/* Banner */}
//       <div className="regenta-banner-wrap" role="banner" aria-label="Regenta banner">
//         <h1>Up to 30% off on Regenta Hotels</h1>
//         <p>Valid till: 5th December '25</p>
//       </div>

//       <main className="regenta-container" role="main" aria-live="polite">
//         <div style={{ textAlign: "center", marginTop: 32 }}>
//           <div className="regenta-badge" ref={badgeRef}>
//             UP TO 30% OFF
//           </div>
//           <div className="regenta-subtitle">Book your stay now and enjoy exclusive discounts</div>
//         </div>

//         <div className="regenta-status-row" style={{ marginTop: 28 }}>
//           <div className="regenta-validity">Valid till: 5th December 2025</div>
//           <div className={`regenta-offer-status ${!isExpired ? "active" : ""}`}>
//             {!isExpired ? "OFFER EXTENDED!" : "OFFER EXPIRED"}
//             <i className="fas fa-gift" style={{ marginLeft: 8 }} />
//           </div>
//         </div>

//         <div ref={countdownRef} className="regenta-countdown" style={{ marginTop: 26 }}>
//           <div className="regenta-countdown-item">
//             <span className="regenta-countdown-value">{timeLeft.days}</span>
//             <span className="regenta-countdown-label">Days</span>
//           </div>
//           <div className="regenta-countdown-item">
//             <span className="regenta-countdown-value">{timeLeft.hours}</span>
//             <span className="regenta-countdown-label">Hours</span>
//           </div>
//           <div className="regenta-countdown-item">
//             <span className="regenta-countdown-value">{timeLeft.minutes}</span>
//             <span className="regenta-countdown-label">Minutes</span>
//           </div>
//           <div className="regenta-countdown-item">
//             <span className="regenta-countdown-value">{timeLeft.seconds}</span>
//             <span className="regenta-countdown-label">Seconds</span>
//           </div>
//         </div>

//         <div className="regenta-current-time">{nowStr}</div>

//         <section ref={featuresRef} className="regenta-features" aria-label="Features">
//           <div className="regenta-feature-card">
//             <div className="regenta-feature-icon"><i className="fas fa-bed" /></div>
//             <h3>Luxury Rooms</h3>
//             <p>Spacious and elegantly designed rooms with premium amenities for your comfort</p>
//           </div>

//           <div className="regenta-feature-card">
//             <div className="regenta-feature-icon"><i className="fas fa-utensils" /></div>
//             <h3>Fine Dining</h3>
//             <p>Exquisite culinary experiences with world-class chefs and diverse cuisines</p>
//           </div>

//           <div className="regenta-feature-card">
//             <div className="regenta-feature-icon"><i className="fas fa-swimming-pool" /></div>
//             <h3>Premium Facilities</h3>
//             <p>Swimming pool, spa, fitness center and more for your relaxation</p>
//           </div>

//           <div className="regenta-feature-card">
//             <div className="regenta-feature-icon"><i className="fas fa-map-marker-alt" /></div>
//             <h3>Prime Locations</h3>
//             <p>Strategically located in major cities and popular tourist destinations</p>
//           </div>
//         </section>

//         <div className="regenta-cta">
//           <button className="regenta-cta-button" onClick={openModal}>
//             <i className="fas fa-calendar-check" style={{ marginRight: 10 }} />
//             BOOK NOW & SAVE
//           </button>
//         </div>
//       </main>

//       <div style={{ height: 28 }} />

//       {/* Footer (we render Footer but our scoped CSS aligns it nicely) */}
//       <Footer />

//       {/* Modal */}
//       {modalOpen && (
//         <div
//           style={{
//             position: "fixed",
//             top: 0,
//             left: 0,
//             width: "100%",
//             height: "100%",
//             backgroundColor: "rgba(0,0,0,0.7)",
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//             zIndex: 9999,
//             padding: 20,
//           }}
//           role="dialog"
//           aria-modal="true"
//         >
//           <div
//             style={{
//               background: "linear-gradient(135deg,#a03ce7,#8a2fc9)",
//               padding: 26,
//               borderRadius: 10,
//               textAlign: "center",
//               maxWidth: 520,
//               width: "100%",
//               color: "#fff",
//             }}
//           >
//             <h2 style={{ marginBottom: 12 }}>Special Offer Applied!</h2>
//             <p style={{ marginBottom: 18 }}>
//               You're being redirected to our booking page with your 30% discount automatically applied.
//             </p>
//             <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
//               <button
//                 onClick={() => {
//                   closeModal();
//                 }}
//                 style={{
//                   background: "#fff",
//                   color: "#a03ce7",
//                   border: "none",
//                   padding: "10px 22px",
//                   borderRadius: 8,
//                   fontWeight: 700,
//                   cursor: "pointer",
//                 }}
//               >
//                 Continue
//               </button>
//               <button
//                 onClick={() => setModalOpen(false)}
//                 style={{
//                   background: "rgba(255,255,255,0.12)",
//                   color: "#fff",
//                   border: "none",
//                   padding: "10px 18px",
//                   borderRadius: 8,
//                   cursor: "pointer",
//                 }}
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
//****** */










// // src/components/Regenta.jsx
// import React, { useEffect, useState, useRef } from "react";
// import { useLocation } from "react-router-dom";
// import Header from "./Header";
// import Footer from "./Footer";

// export default function Regenta() {
//   const location = useLocation();
//   const [isLoggedIn, setIsLoggedIn] = useState(
//     localStorage.getItem("isLoggedIn") === "true"
//   );

//   const [timeLeft, setTimeLeft] = useState({
//     days: "00",
//     hours: "00",
//     minutes: "00",
//     seconds: "00",
//   });
//   const [nowStr, setNowStr] = useState("");
//   const [modalOpen, setModalOpen] = useState(false);
//   const target = new Date("December 5, 2025 23:59:59").getTime();

//   const featuresRef = useRef(null);
//   const countdownRef = useRef(null);
//   const badgeRef = useRef(null);

//   useEffect(() => {
//     if (location?.state?.openModal) {
//       setTimeout(() => setModalOpen(true), 220);
//     }

//     const faId = "fa-cdn-link";
//     if (!document.getElementById(faId)) {
//       const link = document.createElement("link");
//       link.id = faId;
//       link.rel = "stylesheet";
//       link.href =
//         "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css";
//       document.head.appendChild(link);
//     }

//     const styleId = "regenta-enhanced-styles";
//     if (!document.getElementById(styleId)) {
//       const style = document.createElement("style");
//       style.id = styleId;
//       style.innerHTML = `
//       /* ---------- Scoped Regenta page styles ---------- */
//       .regenta-page * { box-sizing: border-box; }
//       .regenta-page { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #222; background: #fff; }

//       /* Hero (top image same look as home) */
//       .regenta-hero {
//         width:100%;
//         height:360px;
//         background-image: url('https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80');
//         background-size: cover;
//         background-position: center;
//         position: relative;
//         display:flex;
//         align-items:center;
//         justify-content:center;
//         color:white;
//       }
//       .regenta-hero::after {
//         content:'';
//         position:absolute;
//         inset:0;
//         background: linear-gradient(to bottom, rgba(0,0,0,0.45), rgba(0,0,0,0.35));
//       }
//       .regenta-hero .hero-content {
//         position: relative;
//         text-align:center;
//         z-index:2;
//         max-width:1000px;
//         padding: 0 20px;
//       }
//       .regenta-hero h1 { font-size:48px; margin:0; font-weight:800; text-shadow:0 6px 20px rgba(0,0,0,0.35); }
//       .regenta-hero p { margin-top:14px; font-size:18px; opacity:0.95; }

//       /* header spacer (keeps banner aligned below header) */
//       .regenta-hero-spacer { height:0; } /* header already present - hero sits directly under header */

//       /* banner (purple) */
//       .regenta-banner-wrap { max-width: 1200px; margin: 28px auto; padding: 44px 28px; border-radius: 14px;
//         background: linear-gradient(135deg,#a03ce7,#8a2fc9); color: #fff; box-shadow: 0 22px 50px rgba(160,60,231,0.18);
//         text-align:center; position: relative; transition: transform .45s ease;
//       }
//       .regenta-banner-wrap h1 { font-size:36px; margin:0 0 8px; font-weight:700; letter-spacing:0.2px; }
//       .regenta-banner-wrap p { font-size:18px; margin:0; opacity:0.95; }

//       .regenta-container { max-width: 1200px; margin: 36px auto; padding: 0 20px; }

//       .regenta-badge {
//         display:inline-block;
//         background: linear-gradient(90deg,#8a2fc9,#a03ce7);
//         color:#fff;
//         padding: 26px 44px;
//         border-radius: 12px;
//         font-weight: 800;
//         font-size: 32px;
//         letter-spacing: 1px;
//         box-shadow: 0 30px 70px rgba(160,60,231,0.16);
//         animation: badgeFloat 4s ease-in-out infinite;
//       }
//       @keyframes badgeFloat {
//         0% { transform: translateY(0); }
//         50% { transform: translateY(-10px); }
//         100% { transform: translateY(0); }
//       }

//       .regenta-subtitle { text-align:center; margin-top:18px; font-size:18px; color:#222; opacity:0.95; }

//       .regenta-status-row { display:flex; gap:20px; align-items:center; justify-content:center; margin-top:26px; flex-wrap:wrap; }
//       .regenta-validity {
//         background: #f8fbfb; padding: 12px 18px; border-radius: 10px;
//         border-left: 4px solid #a03ce7; font-size:16px; box-shadow: 0 10px 24px rgba(0,0,0,0.04);
//       }

//       .regenta-offer-status {
//         background: linear-gradient(90deg,#ff6b5a,#d84c3f);
//         padding: 12px 20px; color: white; border-radius: 30px; font-weight:700; display:inline-flex; align-items:center; gap:10px;
//         box-shadow: 0 14px 40px rgba(216,76,63,0.12); position:relative; overflow:hidden;
//       }
//       .regenta-offer-status.active { background: linear-gradient(90deg,#2ecc71,#27ae60); box-shadow: 0 14px 40px rgba(46,204,113,0.12); }

//       .regenta-countdown { display:flex; gap:18px; align-items:center; justify-content:center; margin-top:28px; flex-wrap:wrap; }
//       .regenta-countdown-item {
//         background:#0b0b0b; color:#fff; padding:18px 20px; min-width:110px; border-radius:10px; text-align:center;
//         box-shadow: 0 20px 40px rgba(0,0,0,0.12);
//       }
//       .regenta-countdown-value { font-size:26px; font-weight:800; display:block; margin-bottom:6px; letter-spacing:1px; }
//       .regenta-countdown-label { font-size:12px; opacity:0.85; text-transform:uppercase; letter-spacing:1px; }

//       .regenta-current-time { text-align:center; margin-top:14px; color:#666; font-size:14px; opacity:.95; }

//       .regenta-features { display:grid; grid-template-columns: repeat(4,1fr); gap:24px; margin-top:44px; }
//       .regenta-feature-card {
//         background:#fff; border-radius:12px; padding:24px; text-align:center; box-shadow: 0 20px 40px rgba(0,0,0,0.06);
//       }
//       .regenta-feature-icon { font-size:28px; color:#a03ce7; margin-bottom:12px; }
//       .regenta-feature-card h3 { margin:6px 0 10px; font-size:18px; }
//       .regenta-feature-card p { color:#666; line-height:1.6; font-size:14px; }

//       .regenta-cta { text-align:center; margin:44px 0 84px; }
//       .regenta-cta-button {
//         background: linear-gradient(90deg,#a03ce7,#8a2fc9);
//         color:#fff; padding:14px 36px; border-radius:12px; border:none; font-weight:800; font-size:18px;
//         box-shadow: 0 20px 50px rgba(160,60,231,0.14); cursor:pointer; overflow:hidden;
//       }
//       .regenta-cta-button::after { content:''; position:absolute; left:-100%; top:0; width:100%; height:100%; background: linear-gradient(90deg, rgba(255,255,255,0.15), rgba(255,255,255,0.06), rgba(255,255,255,0.15)); transform: skewX(-18deg); transition: left .5s; }
//       .regenta-cta-button:hover::after { left:100%; }

//       /* Footer overrides but only for when this page is rendered */
//       .regenta-page footer { background: #000 !important; color: #fff !important; padding: 36px 20px !important; box-shadow: none !important; }
//       .regenta-page footer .footer-content { max-width:1200px; margin:0 auto; display:flex; flex-direction:column; align-items:center; gap:8px; }
//       .regenta-page footer .footer-logo { font-size:32px; font-weight:700; color:#fff; margin-top:0; }
//       .regenta-page footer h2 { color:#a03ce7; margin:0; font-size:20px; }
//       .regenta-page footer .footer-links { display:flex; gap:20px; flex-wrap:wrap; justify-content:center; margin-top:6px; }
//       .regenta-page footer .footer-links a { color:#ecf0f1; text-decoration:none; transition: color .2s; font-size:15px; }
//       .regenta-page footer .footer-links a:hover { color:#a03ce7; }
//       .regenta-page footer .copyright { color:#b8b8b8; margin-top:6px; font-size:14px; opacity:0.95; }

//       .regenta-page footer::before { content:''; display:block; width:92%; height:1px; background: rgba(255,255,255,0.06); margin: 12px auto 0; }

//       @media (max-width: 980px) {
//         .regenta-features { grid-template-columns: repeat(2,1fr); }
//         .regenta-banner-wrap h1 { font-size:28px; }
//         .regenta-badge { font-size:28px; padding: 20px 30px; }
//         .regenta-hero { height: 300px; }
//       }
//       @media (max-width: 560px) {
//         .regenta-features { grid-template-columns: 1fr; }
//         .regenta-countdown-item { min-width:80px; padding:14px; }
//         .regenta-banner-wrap { padding: 26px 12px; border-radius:12px; }
//         .regenta-hero { height: 220px; background-position: center 30%; }
//         .regenta-hero h1 { font-size: 28px; }
//       }
//       `;
//       document.head.appendChild(style);
//     }

//     // animate reveal for cards & countdown
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             entry.target.classList.add("visible");
//           }
//         });
//       },
//       { threshold: 0.12 }
//     );

//     const featureCards = featuresRef.current?.querySelectorAll(".regenta-feature-card") || [];
//     featureCards.forEach((el, i) => {
//       el.style.transition = `transform .55s ease ${i * 90}ms, opacity .55s ease ${i * 90}ms`;
//       el.style.transform = "translateY(12px)";
//       el.style.opacity = "0";
//       observer.observe(el);
//     });

//     const countdownItems = countdownRef.current?.querySelectorAll(".regenta-countdown-item") || [];
//     countdownItems.forEach((el, i) => {
//       el.style.transition = `transform .55s ease ${i * 80}ms, opacity .55s ease ${i * 80}ms`;
//       el.style.transform = "translateY(12px)";
//       el.style.opacity = "0";
//       observer.observe(el);
//     });

//     if (badgeRef.current) {
//       badgeRef.current.animate([{ transform: "translateY(12px)" }, { transform: "translateY(0)" }], {
//         duration: 650,
//         easing: "ease-out",
//       });
//     }

//     return () => observer.disconnect();
//   }, [location]);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       const now = new Date().getTime();
//       const left = target - now;

//       const currentDate = new Date();
//       const hours = String(currentDate.getHours()).padStart(2, "0");
//       const minutes = String(currentDate.getMinutes()).padStart(2, "0");
//       const day = String(currentDate.getDate()).padStart(2, "0");
//       const month = String(currentDate.getMonth() + 1).padStart(2, "0");
//       const year = currentDate.getFullYear();
//       setNowStr(`ENG IN | ${hours}:${minutes} | ${day}-${month}-${year}`);

//       if (left < 0) {
//         setTimeLeft({ days: "00", hours: "00", minutes: "00", seconds: "00" });
//       } else {
//         const days = Math.floor(left / (1000 * 60 * 60 * 24));
//         const hours = Math.floor((left % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
//         const minutes = Math.floor((left % (1000 * 60 * 60)) / (1000 * 60));
//         const seconds = Math.floor((left % (1000 * 60)) / 1000);
//         setTimeLeft({
//           days: String(days).padStart(2, "0"),
//           hours: String(hours).padStart(2, "0"),
//           minutes: String(minutes).padStart(2, "0"),
//           seconds: String(seconds).padStart(2, "0"),
//         });
//       }
//     }, 1000);
//     return () => clearInterval(interval);
//   }, [target]);

//   useEffect(() => {
//     const onStorage = () => setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
//     window.addEventListener("storage", onStorage);
//     return () => window.removeEventListener("storage", onStorage);
//   }, []);

//   function handleLogout() {
//     localStorage.removeItem("isLoggedIn");
//     setIsLoggedIn(false);
//   }
//   function openModal() {
//     setModalOpen(true);
//   }
//   function closeModal() {
//     setModalOpen(false);
//   }

//   const isExpired = new Date().getTime() > target;

//   return (
//     <div className="regenta-page">
//       {/* Header */}
//       <Header isLoggedIn={isLoggedIn} onLogout={handleLogout} />

//       {/* Hero (same style as your home hero) */}
//       <div className="regenta-hero" role="img" aria-label="Regenta hero image">
//         <div className="hero-content">
//           <h1>Book Unique Experiences</h1>
//           <p>Discover top rated hotels, shops and restaurants around the world.</p>
//         </div>
//       </div>

//       {/* Banner */}
//       <div className="regenta-banner-wrap" role="banner" aria-label="Regenta banner">
//         <h1>Up to 30% off on Regenta Hotels</h1>
//         <p>Valid till: 5th December '25</p>
//       </div>

//       <main className="regenta-container" role="main" aria-live="polite">
//         <div style={{ textAlign: "center", marginTop: 18 }}>
//           <div className="regenta-badge" ref={badgeRef}>
//             UP TO 30% OFF
//           </div>
//           <div className="regenta-subtitle">Book your stay now and enjoy exclusive discounts</div>
//         </div>

//         <div className="regenta-status-row" style={{ marginTop: 24 }}>
//           <div className="regenta-validity">Valid till: 5th December 2025</div>
//           <div className={`regenta-offer-status ${!isExpired ? "active" : ""}`}>
//             {!isExpired ? "OFFER EXTENDED!" : "OFFER EXPIRED"}
//             <i className="fas fa-gift" style={{ marginLeft: 8 }} />
//           </div>
//         </div>

//         <div ref={countdownRef} className="regenta-countdown" style={{ marginTop: 24 }}>
//           <div className="regenta-countdown-item">
//             <span className="regenta-countdown-value">{timeLeft.days}</span>
//             <span className="regenta-countdown-label">Days</span>
//           </div>
//           <div className="regenta-countdown-item">
//             <span className="regenta-countdown-value">{timeLeft.hours}</span>
//             <span className="regenta-countdown-label">Hours</span>
//           </div>
//           <div className="regenta-countdown-item">
//             <span className="regenta-countdown-value">{timeLeft.minutes}</span>
//             <span className="regenta-countdown-label">Minutes</span>
//           </div>
//           <div className="regenta-countdown-item">
//             <span className="regenta-countdown-value">{timeLeft.seconds}</span>
//             <span className="regenta-countdown-label">Seconds</span>
//           </div>
//         </div>

//         <div className="regenta-current-time">{nowStr}</div>

//         <section ref={featuresRef} className="regenta-features" aria-label="Features">
//           <div className="regenta-feature-card">
//             <div className="regenta-feature-icon"><i className="fas fa-bed" /></div>
//             <h3>Luxury Rooms</h3>
//             <p>Spacious and elegantly designed rooms with premium amenities for your comfort</p>
//           </div>

//           <div className="regenta-feature-card">
//             <div className="regenta-feature-icon"><i className="fas fa-utensils" /></div>
//             <h3>Fine Dining</h3>
//             <p>Exquisite culinary experiences with world-class chefs and diverse cuisines</p>
//           </div>

//           <div className="regenta-feature-card">
//             <div className="regenta-feature-icon"><i className="fas fa-swimming-pool" /></div>
//             <h3>Premium Facilities</h3>
//             <p>Swimming pool, spa, fitness center and more for your relaxation</p>
//           </div>

//           <div className="regenta-feature-card">
//             <div className="regenta-feature-icon"><i className="fas fa-map-marker-alt" /></div>
//             <h3>Prime Locations</h3>
//             <p>Strategically located in major cities and popular tourist destinations</p>
//           </div>
//         </section>

//         <div className="regenta-cta">
//           <button className="regenta-cta-button" onClick={openModal}>
//             <i className="fas fa-calendar-check" style={{ marginRight: 10 }} />
//             BOOK NOW & SAVE
//           </button>
//         </div>
//       </main>

//       <div style={{ height: 12 }} />

//       {/* Footer (scoped CSS tightens spacing) */}
//       <Footer />

//       {/* Modal */}
//       {modalOpen && (
//         <div
//           style={{
//             position: "fixed",
//             top: 0,
//             left: 0,
//             width: "100%",
//             height: "100%",
//             backgroundColor: "rgba(0,0,0,0.7)",
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//             zIndex: 9999,
//             padding: 20,
//           }}
//           role="dialog"
//           aria-modal="true"
//         >
//           <div
//             style={{
//               background: "linear-gradient(135deg,#a03ce7,#8a2fc9)",
//               padding: 26,
//               borderRadius: 10,
//               textAlign: "center",
//               maxWidth: 520,
//               width: "100%",
//               color: "#fff",
//             }}
//           >
//             <h2 style={{ marginBottom: 12 }}>Special Offer Applied!</h2>
//             <p style={{ marginBottom: 18 }}>
//               You're being redirected to our booking page with your 30% discount automatically applied.
//             </p>
//             <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
//               <button
//                 onClick={() => {
//                   closeModal();
//                 }}
//                 style={{
//                   background: "#fff",
//                   color: "#a03ce7",
//                   border: "none",
//                   padding: "10px 22px",
//                   borderRadius: 8,
//                   fontWeight: 700,
//                   cursor: "pointer",
//                 }}
//               >
//                 Continue
//               </button>
//               <button
//                 onClick={() => setModalOpen(false)}
//                 style={{
//                   background: "rgba(255,255,255,0.12)",
//                   color: "#fff",
//                   border: "none",
//                   padding: "10px 18px",
//                   borderRadius: 8,
//                   cursor: "pointer",
//                 }}
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }





// src/components/Regenta.jsx
import React, { useEffect, useState, useRef } from "react";
import { useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

export default function Regenta() {
  const location = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });
  const [nowStr, setNowStr] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [revealCountdown, setRevealCountdown] = useState(false); // ensures countdown appears immediately
  const target = new Date("December 5, 2025 23:59:59").getTime();

  const featuresRef = useRef(null);
  const badgeRef = useRef(null);

  useEffect(() => {
    // open modal if requested
    if (location?.state?.openModal) {
      setTimeout(() => setModalOpen(true), 220);
    }

    // inject FontAwesome
    const faId = "fa-cdn-link";
    if (!document.getElementById(faId)) {
      const link = document.createElement("link");
      link.id = faId;
      link.rel = "stylesheet";
      link.href =
        "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css";
      document.head.appendChild(link);
    }

    // scoped styles (keep them unique)
    const styleId = "regenta-enhanced-styles";
    if (!document.getElementById(styleId)) {
      const style = document.createElement("style");
      style.id = styleId;
      style.innerHTML = `
      /* Scoped regenta styles */
      .regenta-page * { box-sizing: border-box; }
      .regenta-page { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #222; background: #fff; }

      .regenta-hero { width:100%; height:360px; background-image: url('https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80'); background-size: cover; background-position: center; position: relative; display:flex; align-items:center; justify-content:center; color:white; }
      .regenta-hero::after { content:''; position:absolute; inset:0; background: linear-gradient(to bottom, rgba(0,0,0,0.45), rgba(0,0,0,0.35)); }
      .regenta-hero .hero-content { position: relative; text-align:center; z-index:2; max-width:1000px; padding: 0 20px; }
      .regenta-hero h1 { font-size:48px; margin:0; font-weight:800; text-shadow:0 6px 20px rgba(0,0,0,0.35); }
      .regenta-hero p { margin-top:14px; font-size:18px; opacity:0.95; }

      .regenta-banner-wrap { max-width: 1200px; margin: 28px auto; padding: 44px 28px; border-radius: 14px;
        background: linear-gradient(135deg,#a03ce7,#8a2fc9); color: #fff; box-shadow: 0 22px 50px rgba(160,60,231,0.18); text-align:center; position: relative; transition: transform .45s ease;
      }
      .regenta-banner-wrap h1 { font-size:36px; margin:0 0 8px; font-weight:700; letter-spacing:0.2px; }
      .regenta-banner-wrap p { font-size:18px; margin:0; opacity:0.95; }

      .regenta-container { max-width: 1200px; margin: 36px auto; padding: 0 20px; }

      .regenta-badge { display:inline-block; background: linear-gradient(90deg,#8a2fc9,#a03ce7); color:#fff; padding: 26px 44px; border-radius: 12px; font-weight: 800; font-size: 32px; letter-spacing: 1px; box-shadow: 0 30px 70px rgba(160,60,231,0.16); animation: badgeFloat 4s ease-in-out infinite; }
      @keyframes badgeFloat { 0% { transform: translateY(0); } 50% { transform: translateY(-10px); } 100% { transform: translateY(0); } }

      .regenta-subtitle { text-align:center; margin-top:18px; font-size:18px; color:#222; opacity:0.95; }

      .regenta-status-row { display:flex; gap:20px; align-items:center; justify-content:center; margin-top:26px; flex-wrap:wrap; }
      .regenta-validity { background: #f8fbfb; padding: 12px 18px; border-radius: 10px; border-left: 4px solid #a03ce7; font-size:16px; box-shadow: 0 10px 24px rgba(0,0,0,0.04); }

      .regenta-offer-status { background: linear-gradient(90deg,#2ecc71,#27ae60); padding: 12px 20px; color: white; border-radius: 30px; font-weight:700; display:inline-flex; align-items:center; gap:10px; box-shadow: 0 14px 40px rgba(46,204,113,0.12); position:relative; overflow:hidden; }
      .regenta-offer-status::before { content: ''; position:absolute; left:-120%; top:0; width:40%; height:100%; background: linear-gradient(90deg, rgba(255,255,255,0.14), rgba(255,255,255,0.05), rgba(255,255,255,0.14)); transform: skewX(-15deg); animation: shine 3.2s linear infinite; opacity:.3; }
      @keyframes shine { 0% { left:-120%; } 100% { left:120%; } }

      .regenta-countdown { display:flex; gap:18px; align-items:center; justify-content:center; margin-top:28px; flex-wrap:wrap; }
      .regenta-countdown-item { background:#0b0b0b; color:#fff; padding:18px 20px; min-width:110px; border-radius:10px; text-align:center; box-shadow: 0 20px 40px rgba(0,0,0,0.12); transform: translateY(12px); opacity:0; transition: transform .55s ease, opacity .55s ease; }
      .regenta-countdown-item.visible { transform: translateY(0); opacity:1; }
      .regenta-countdown-value { font-size:26px; font-weight:800; display:block; margin-bottom:6px; letter-spacing:1px; }
      .regenta-countdown-label { font-size:12px; opacity:0.85; text-transform:uppercase; letter-spacing:1px; }

      .regenta-current-time { text-align:center; margin-top:14px; color:#666; font-size:14px; opacity:.95; }

      .regenta-features { display:grid; grid-template-columns: repeat(4,1fr); gap:24px; margin-top:44px; }
      .regenta-feature-card { background:#fff; border-radius:12px; padding:24px; text-align:center; box-shadow: 0 20px 40px rgba(0,0,0,0.06); transform: translateY(12px); opacity:0; transition: transform .55s ease, opacity .55s ease; }
      .regenta-feature-card.visible { transform: translateY(0); opacity:1; }
      .regenta-feature-icon { font-size:28px; color:#a03ce7; margin-bottom:12px; }
      .regenta-feature-card h3 { margin:6px 0 10px; font-size:18px; }
      .regenta-feature-card p { color:#666; line-height:1.6; font-size:14px; }

      .regenta-cta { text-align:center; margin:44px 0 84px; }
      .regenta-cta-button { background: linear-gradient(90deg,#a03ce7,#8a2fc9); color:#fff; padding:14px 36px; border-radius:12px; border:none; font-weight:800; font-size:18px; box-shadow: 0 20px 50px rgba(160,60,231,0.14); cursor:pointer; overflow:hidden; }
      .regenta-cta-button::after { content:''; position:absolute; left:-100%; top:0; width:100%; height:100%; background: linear-gradient(90deg, rgba(255,255,255,0.15), rgba(255,255,255,0.06), rgba(255,255,255,0.15)); transform: skewX(-18deg); transition: left .5s; }
      .regenta-cta-button:hover::after { left:100%; }

      /* Footer tweaks for compact spacing */
      .regenta-page footer { background: #000 !important; color: #fff !important; padding: 24px 20px !important; box-shadow: none !important; }
      .regenta-page footer .footer-content { max-width:1200px; margin:0 auto; display:flex; flex-direction:column; align-items:center; gap:6px; }
      .regenta-page footer .footer-logo { font-size:28px; font-weight:700; color:#fff; margin-top:0; }
      .regenta-page footer h2 { color:#a03ce7; margin:0; font-size:18px; }
      .regenta-page footer .footer-links { display:flex; gap:16px; flex-wrap:wrap; justify-content:center; margin-top:4px; }
      .regenta-page footer .footer-links a { color:#ecf0f1; text-decoration:none; transition: color .2s; font-size:14px; }
      .regenta-page footer .footer-links a:hover { color:#a03ce7; }
      .regenta-page footer .copyright { color:#b8b8b8; margin-top:6px; font-size:13px; opacity:0.95; }

      .regenta-page footer::before { content:''; display:block; width:92%; height:1px; background: rgba(255,255,255,0.06); margin: 10px auto 0; }

      @media (max-width: 980px) {
        .regenta-features { grid-template-columns: repeat(2,1fr); }
        .regenta-hero { height:300px; }
      }
      @media (max-width: 560px) {
        .regenta-features { grid-template-columns: 1fr; }
        .regenta-countdown-item { min-width:80px; padding:14px; }
        .regenta-banner-wrap { padding: 26px 12px; border-radius:12px; }
        .regenta-hero { height:220px; background-position: center 30%; }
      }
      `;
      document.head.appendChild(style);
    }

    // reveal countdown immediately (with small delay to allow CSS animation)
    const revealTimer = setTimeout(() => setRevealCountdown(true), 100);

    // reveal feature cards by observer (optional)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );

    const featureCards = featuresRef.current?.querySelectorAll(".regenta-feature-card") || [];
    featureCards.forEach((el, i) => {
      el.style.transitionDelay = `${i * 80}ms`;
      observer.observe(el);
    });

    if (badgeRef.current) {
      badgeRef.current.animate([{ transform: "translateY(12px)" }, { transform: "translateY(0)" }], {
        duration: 650,
        easing: "ease-out",
      });
    }

    return () => {
      clearTimeout(revealTimer);
      observer.disconnect();
    };
  }, [location]);

  // countdown + current time
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const left = target - now;

      const currentDate = new Date();
      const hours = String(currentDate.getHours()).padStart(2, "0");
      const minutes = String(currentDate.getMinutes()).padStart(2, "0");
      const day = String(currentDate.getDate()).padStart(2, "0");
      const month = String(currentDate.getMonth() + 1).padStart(2, "0");
      const year = currentDate.getFullYear();
      setNowStr(`ENG IN | ${hours}:${minutes} | ${day}-${month}-${year}`);

      if (left < 0) {
        setTimeLeft({ days: "00", hours: "00", minutes: "00", seconds: "00" });
      } else {
        const days = Math.floor(left / (1000 * 60 * 60 * 24));
        const hours = Math.floor((left % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((left % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((left % (1000 * 60)) / 1000);
        setTimeLeft({
          days: String(days).padStart(2, "0"),
          hours: String(hours).padStart(2, "0"),
          minutes: String(minutes).padStart(2, "0"),
          seconds: String(seconds).padStart(2, "0"),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [target]);

  // sync login state
  useEffect(() => {
    const onStorage = () => setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  function handleLogout() {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
  }
  function openModal() {
    setModalOpen(true);
  }
  function closeModal() {
    setModalOpen(false);
  }

  const isExpired = Date.now() > target;

  return (
    <div className="regenta-page">
      <Header isLoggedIn={isLoggedIn} onLogout={handleLogout} />

      {/* Hero */}
      <div className="regenta-hero" role="img" aria-label="Regenta hero image">
        <div className="hero-content">
          <h1>Book Unique Experiences</h1>
          <p>Discover top rated hotels, shops and restaurants around the world.</p>
        </div>
      </div>

      {/* Banner */}
      <div className="regenta-banner-wrap" role="banner" aria-label="Regenta banner">
        <h1>Up to 30% off on Regenta Hotels</h1>
        <p>Valid till: 5th December '25</p>
      </div>

      <main className="regenta-container" role="main" aria-live="polite">
        <div style={{ textAlign: "center", marginTop: 18 }}>
          <div className="regenta-badge" ref={badgeRef}>UP TO 30% OFF</div>
          <div className="regenta-subtitle">Book your stay now and enjoy exclusive discounts</div>
        </div>

        <div className="regenta-status-row" style={{ marginTop: 24 }}>
          <div className="regenta-validity">Valid till: 5th December 2025</div>
          <div className="regenta-offer-status">{!isExpired ? "OFFER EXTENDED!" : "OFFER EXPIRED"}<i className="fas fa-gift" style={{ marginLeft: 8 }} /></div>
        </div>

        {/* Countdown: always visible (adds 'visible' class on mount for animation) */}
        <div className="regenta-countdown" style={{ marginTop: 28 }}>
          <div className={`regenta-countdown-item ${revealCountdown ? "visible" : ""}`}>
            <span className="regenta-countdown-value">{timeLeft.days}</span>
            <span className="regenta-countdown-label">Days</span>
          </div>
          <div className={`regenta-countdown-item ${revealCountdown ? "visible" : ""}`}>
            <span className="regenta-countdown-value">{timeLeft.hours}</span>
            <span className="regenta-countdown-label">Hours</span>
          </div>
          <div className={`regenta-countdown-item ${revealCountdown ? "visible" : ""}`}>
            <span className="regenta-countdown-value">{timeLeft.minutes}</span>
            <span className="regenta-countdown-label">Minutes</span>
          </div>
          <div className={`regenta-countdown-item ${revealCountdown ? "visible" : ""}`}>
            <span className="regenta-countdown-value">{timeLeft.seconds}</span>
            <span className="regenta-countdown-label">Seconds</span>
          </div>
        </div>

        <div className="regenta-current-time" style={{ marginTop: 18 }}>{nowStr}</div>

        <section ref={featuresRef} className="regenta-features" aria-label="Features">
          <div className="regenta-feature-card">
            <div className="regenta-feature-icon"><i className="fas fa-bed" /></div>
            <h3>Luxury Rooms</h3>
            <p>Spacious and elegantly designed rooms with premium amenities for your comfort</p>
          </div>

          <div className="regenta-feature-card">
            <div className="regenta-feature-icon"><i className="fas fa-utensils" /></div>
            <h3>Fine Dining</h3>
            <p>Exquisite culinary experiences with world-class chefs and diverse cuisines</p>
          </div>

          <div className="regenta-feature-card">
            <div className="regenta-feature-icon"><i className="fas fa-swimming-pool" /></div>
            <h3>Premium Facilities</h3>
            <p>Swimming pool, spa, fitness center and more for your relaxation</p>
          </div>

          <div className="regenta-feature-card">
            <div className="regenta-feature-icon"><i className="fas fa-map-marker-alt" /></div>
            <h3>Prime Locations</h3>
            <p>Strategically located in major cities and popular tourist destinations</p>
          </div>
        </section>

        <div className="regenta-cta">
          <button className="regenta-cta-button" onClick={openModal}>
            <i className="fas fa-calendar-check" style={{ marginRight: 10 }} /> BOOK NOW & SAVE
          </button>
        </div>
      </main>

      <div style={{ height: 12 }} />

      <Footer />

      {modalOpen && (
        <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", backgroundColor: "rgba(0,0,0,0.7)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 9999, padding: 20 }} role="dialog" aria-modal="true">
          <div style={{ background: "linear-gradient(135deg,#a03ce7,#8a2fc9)", padding: 26, borderRadius: 10, textAlign: "center", maxWidth: 520, width: "100%", color: "#fff" }}>
            <h2 style={{ marginBottom: 12 }}>Special Offer Applied!</h2>
            <p style={{ marginBottom: 18 }}>You're being redirected to our booking page with your 30% discount automatically applied.</p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
              <button onClick={() => { closeModal(); }} style={{ background: "#fff", color: "#a03ce7", border: "none", padding: "10px 22px", borderRadius: 8, fontWeight: 700, cursor: "pointer" }}>Continue</button>
              <button onClick={() => setModalOpen(false)} style={{ background: "rgba(255,255,255,0.12)", color: "#fff", border: "none", padding: "10px 18px", borderRadius: 8, cursor: "pointer" }}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
