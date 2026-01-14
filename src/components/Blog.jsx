// // src/components/Blog.jsx
// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";

// /*
//   Blog.jsx - Converted from blog.html
//   - Self-contained CSS injected on mount (keeps styles scoped)
//   - Renders hero, categories, blog cards and responsive behavior
//   - Use <Link to="/somewhere"> for internal navigation where appropriate
// */

// export default function Blog() {
//   const [activeCategory, setActiveCategory] = useState("All");

//   const blogs = [
//     {
//       id: 1,
//       title: "Royal Heritage Hotels of Jaipur",
//       desc: "Step into the royal past with luxury heritage hotels in Jaipur.",
//       category: "Heritage",
//       img:
//         "https://s7ap1.scene7.com/is/image/incredibleindia/hawa-mahal-jaipur-rajasthan-city-1-hero?qlt=82&ts=1742200253577",
//     },
//     {
//       id: 2,
//       title: "Beach Resorts in Goa",
//       desc: "Relax on the sunny beaches of Goa while staying at top beach resorts.",
//       category: "Beach",
//       img:
//         "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=60",
//     },
//     {
//       id: 3,
//       title: "Luxury Stays in Mumbai",
//       desc: "Discover Mumbai's top luxury hotels for a premium city experience.",
//       category: "Luxury",
//       img:
//         "https://images.unsplash.com/photo-1523301343968-8f7b5d7e874b?auto=format&fit=crop&w=1400&q=60",
//     },
//     {
//       id: 4,
//       title: "Budget Hotels in Delhi",
//       desc: "Affordable stays with great amenities in India's capital city.",
//       category: "Budget",
//       img:
//         "https://www.jaypeehotels.com/images/hotelpic.jpg",
//     },
//     {
//       id: 5,
//       title: "Palace Hotels in Udaipur",
//       desc: "Live like royalty in Udaipur's majestic palace hotels.",
//       category: "Heritage",
//       img:
//         "https://media-cdn.tripadvisor.com/media/photo-s/22/2e/e2/dc/swaroop-vilas-boutique.jpg",
//     },
//     {
//       id: 6,
//       title: "Luxury Hotels in Bengaluru",
//       desc: "Experience modern luxury and comfort in the tech city of Bengaluru.",
//       category: "Luxury",
//       img:
//         "https://images.unsplash.com/photo-1542317854-30a5b4e8f3b1?auto=format&fit=crop&w=1400&q=60",
//     },
//     {
//       id: 7,
//       title: "Hilltop Hotels in Manali",
//       desc: "Enjoy serene views and cozy stays in the mountains of Manali.",
//       category: "Luxury",
//       img:
//         "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c0?auto=format&fit=crop&w=1400&q=60",
//     },
//   ];

//   const categories = ["All", "Luxury", "Budget", "Heritage", "Beach"];

//   useEffect(() => {
//     // Inject Font Awesome if not present (used for arrows/icons)
//     const id = "fa-cdn";
//     if (!document.getElementById(id)) {
//       const link = document.createElement("link");
//       link.id = id;
//       link.rel = "stylesheet";
//       link.href =
//         "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css";
//       document.head.appendChild(link);
//     }

//     // Scoped CSS (single injection)
//     const cssId = "blog-component-css";
//     if (!document.getElementById(cssId)) {
//       const style = document.createElement("style");
//       style.id = cssId;
//       style.innerHTML = `
// /* Blog.jsx injected CSS - scoped visual styles */
// .blog-page { background:#faf9ff; color:#222; min-height:100vh; }
// .container { max-width:1200px; margin:30px auto; padding:0 20px; }
// .page-heading { text-align:center; margin: 60px auto 40px; padding:0 20px; animation: fadeIn 350ms ease; }
// .page-heading h1 { font-size:2.4rem; color:#000; letter-spacing:0.4px; }
// .page-heading h1 span { color:#a03ce7; }
// .page-heading p { color:#555; margin-top:10px; }

// .hero { display:flex; flex-wrap:wrap; gap:30px; align-items:center; margin-bottom:50px; }
// .hero img { flex:1 1 50%; border-radius:15px; max-height:400px; object-fit:cover; box-shadow:0 5px 20px rgba(0,0,0,0.1); }
// .hero-content { flex:1 1 45%; }
// .hero-content h2 { font-size:1.9rem; margin-bottom:14px; color:#6a0dad; }
// .hero-content p { color:#555; margin-bottom:18px; line-height:1.5; }
// .hero-content a { background:#6a0dad; color:white; padding:10px 20px; border-radius:30px; text-decoration:none; font-weight:500; display:inline-block; }
// .hero-content a:hover { background:#9b30ff; }

// .categories { margin-bottom:30px; display:flex; flex-wrap:wrap; gap:12px; justify-content:center; }
// .categories button { padding:8px 16px; border:none; border-radius:25px; background:#eee; cursor:pointer; transition:.18s; font-weight:500; }
// .categories button.active, .categories button:hover { background:#6a0dad; color:white; }

// .blog-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(280px,1fr)); gap:25px; margin-bottom:40px; }
// .blog-card { background:#fff; border-radius:15px; overflow:hidden; box-shadow:0 4px 15px rgba(0,0,0,0.08); transition:transform .28s, box-shadow .28s; }
// .blog-card:hover { transform:translateY(-6px); box-shadow:0 10px 30px rgba(0,0,0,0.12); }
// .blog-card img { width:100%; height:190px; object-fit:cover; display:block; }
// .blog-content { padding:16px; }
// .blog-content h3 { color:#6a0dad; margin-bottom:10px; font-size:1.15rem; }
// .blog-content p { color:#555; font-size:0.95rem; margin-bottom:12px; }
// .blog-content .btn { display:inline-block; background:#6a0dad; color:white; padding:8px 14px; border-radius:25px; text-decoration:none; font-size:0.9rem; }
// .blog-content .btn:hover { background:#9b30ff; }

// .footer-simple { text-align:center; padding:28px 12px; color:#666; font-size:0.95rem; }

// /* small responsive adjustments */
// @media (max-width: 900px) {
//   .hero { flex-direction:column; }
//   .hero img, .hero-content { flex:1 1 100%; }
//   .page-heading h1 { font-size:2rem; }
// }
// @keyframes fadeIn { from {opacity:0; transform:translateY(10px)} to {opacity:1; transform:translateY(0)} }
//       `;
//       document.head.appendChild(style);
//     }
//   }, []);

//   const filtered =
//     activeCategory === "All"
//       ? blogs
//       : blogs.filter((b) => b.category === activeCategory);

//   return (
//     <div className="blog-page" role="main">
//       <div className="page-heading">
//         <h1>
//           Welcome to the <span>StayNest</span> India Hotels Blog
//         </h1>
//         <p>
//           Explore the finest hotels, resorts, and heritage stays across India —
//           curated just for you.
//         </p>
//       </div>

//       <div className="container">
//         <div className="hero" aria-label="Featured article">
//           <img
//             src="https://media-cdn.tripadvisor.com/media/photo-s/22/2e/e2/dc/swaroop-vilas-boutique.jpg"
//             alt="Udaipur Royal Hotel"
//           />
//           <div className="hero-content">
//             <h2>Experience Royal Stays in Udaipur</h2>
//             <p>
//               Stay like a king in the palaces of Udaipur. Discover heritage
//               hotels that combine luxury with Indian culture.
//             </p>
//             <Link to="/blog/udaipur-royal" className="btn">
//               Read More <i className="fas fa-arrow-right" style={{ marginLeft: 8 }} />
//             </Link>
//           </div>
//         </div>

//         <div className="categories" role="tablist" aria-label="Blog categories">
//           {categories.map((c) => (
//             <button
//               key={c}
//               className={c === activeCategory ? "active" : ""}
//               onClick={() => setActiveCategory(c)}
//               aria-pressed={c === activeCategory}
//             >
//               {c}
//             </button>
//           ))}
//         </div>

//         <div className="blog-grid" aria-live="polite">
//           {filtered.map((b) => (
//             <article className="blog-card" key={b.id}>
//               <img src={b.img} alt={b.title} />
//               <div className="blog-content">
//                 <h3>{b.title}</h3>
//                 <p>{b.desc}</p>
//                 <Link to={`/blog/${b.id}`} className="btn">
//                   Read More <i className="fas fa-arrow-right" style={{ marginLeft: 8 }} />
//                 </Link>
//               </div>
//             </article>
//           ))}
//         </div>

//         <div className="footer-simple">© 2025 StayNest. All rights reserved.</div>
//       </div>
//     </div>
//   );
// }




// // src/components/Blog.jsx
// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";

// /*
//   Improved Blog.jsx — cleaner UI to match provided screenshot:
//   - Big centered page title
//   - Large, rounded hero image centered in container
//   - Generous spacing and subtle shadows
//   - Category buttons + responsive grid for cards
//   - No header/footer rendered here (component only)
// */

// export default function Blog() {
//   const [activeCategory, setActiveCategory] = useState("All");

//   const blogs = [
//     {
//       id: 1,
//       title: "Royal Heritage Hotels of Jaipur",
//       desc: "Step into the royal past with luxury heritage hotels in Jaipur.",
//       category: "Heritage",
//       img:
//         "https://s7ap1.scene7.com/is/image/incredibleindia/hawa-mahal-jaipur-rajasthan-city-1-hero?qlt=82&ts=1742200253577",
//     },
//     {
//       id: 2,
//       title: "Beach Resorts in Goa",
//       desc: "Relax on the sunny beaches of Goa while staying at top beach resorts.",
//       category: "Beach",
//       img:
//         "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=60",
//     },
//     {
//       id: 3,
//       title: "Luxury Stays in Mumbai",
//       desc: "Discover Mumbai's top luxury hotels for a premium city experience.",
//       category: "Luxury",
//       img:
//         "https://images.unsplash.com/photo-1523301343968-8f7b5d7e874b?auto=format&fit=crop&w=1400&q=60",
//     },
//     {
//       id: 4,
//       title: "Budget Hotels in Delhi",
//       desc: "Affordable stays with great amenities in India's capital city.",
//       category: "Budget",
//       img:
//         "https://www.jaypeehotels.com/images/hotelpic.jpg",
//     },
//     {
//       id: 5,
//       title: "Palace Hotels in Udaipur",
//       desc: "Live like royalty in Udaipur's majestic palace hotels.",
//       category: "Heritage",
//       img:
//         "https://media-cdn.tripadvisor.com/media/photo-s/22/2e/e2/dc/swaroop-vilas-boutique.jpg",
//     },
//     {
//       id: 6,
//       title: "Luxury Hotels in Bengaluru",
//       desc: "Experience modern luxury and comfort in the tech city of Bengaluru.",
//       category: "Luxury",
//       img:
//         "https://images.unsplash.com/photo-1542317854-30a5b4e8f3b1?auto=format&fit=crop&w=1400&q=60",
//     },
//     {
//       id: 7,
//       title: "Hilltop Hotels in Manali",
//       desc: "Enjoy serene views and cozy stays in the mountains of Manali.",
//       category: "Luxury",
//       img:
//         "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c0?auto=format&fit=crop&w=1400&q=60",
//     },
//   ];

//   const categories = ["All", "Luxury", "Budget", "Heritage", "Beach"];

//   useEffect(() => {
//     // only inject styles once
//     if (!document.getElementById("blog-styles")) {
//       const s = document.createElement("style");
//       s.id = "blog-styles";
//       s.innerHTML = `
// /* ===== Blog component styles (scoped) ===== */
// .blog-root { background: #faf9ff; color: #1d1d1f; padding-bottom: 80px; min-height: 100vh; }
// .blog-container { max-width: 1100px; margin: 0 auto; padding: 40px 20px; }
// .page-heading { text-align: center; margin: 48px 0 24px; }
// .page-heading h1 { font-size: 3.2rem; line-height: 1.05; margin-bottom: 10px; font-weight: 800; color: #0b0b0b; }
// .page-heading h1 span { color: #a03ce7; }
// .page-heading p { color: #626262; font-size: 1.05rem; margin-top: 8px; }

// /* big centered hero image (full container width-ish) */
// .hero-wrap { display:flex; justify-content:center; margin:36px 0 50px; }
// .hero-card { width: 100%; max-width: 900px; border-radius: 18px; overflow: hidden; box-shadow: 0 18px 40px rgba(12,12,14,0.06); background:white; }
// .hero-card img { width:100%; display:block; height:520px; object-fit:cover; }

// /* smaller headline to the right of hero on wider screens (kept simple for screenshot look) */
// .hero-caption { padding: 28px 34px; background: transparent; text-align: left; }
// .hero-caption h2 { color:#6a0dad; font-size:1.8rem; margin-bottom:12px; }
// .hero-caption p { color:#505050; font-size:1rem; line-height:1.6; }

// /* categories */
// .categories { display:flex; gap:12px; justify-content:center; flex-wrap:wrap; margin: 30px 0 18px; }
// .cat-btn { background:#eee; border:none; padding:8px 14px; border-radius:24px; cursor:pointer; font-weight:600; transition:all .18s; color:#222; }
// .cat-btn.active, .cat-btn:hover { background:#6a0dad; color:#fff; transform:translateY(-2px); box-shadow: 0 10px 22px rgba(106,13,173,0.10); }

// /* grid of cards */
// .blog-grid { display:grid; grid-template-columns: repeat( auto-fit, minmax(260px, 1fr) ); gap:26px; margin-top:18px; }
// .blog-card { background:#fff; border-radius:14px; overflow:hidden; box-shadow: 0 8px 24px rgba(18,18,20,0.04); transition: transform .24s, box-shadow .24s; }
// .blog-card:hover { transform: translateY(-8px); box-shadow: 0 20px 46px rgba(18,18,20,0.08); }
// .blog-card img { width:100%; height:180px; object-fit:cover; display:block; }
// .blog-card .card-body { padding:16px 18px; }
// .blog-card h3 { color:#4d0d8a; margin-bottom:10px; font-size:1.05rem; }
// .blog-card p { color:#666; font-size:0.95rem; margin-bottom:12px; }
// .blog-card .read-btn { display:inline-block; background:#6a0dad; color:white; padding:8px 14px; border-radius:20px; text-decoration:none; font-weight:600; }

// /* footer note inside component */
// .blog-note { text-align:center; color:#7a7a7a; margin-top:28px; font-size:0.95rem; }

// /* responsive tweaks */
// @media (min-width:1100px) {
//   .hero-wrap { margin-top: 12px; display:grid; grid-template-columns: 1fr 380px; gap:34px; align-items:center; }
//   .hero-card { max-width:100%; height:auto; box-shadow: 0 18px 40px rgba(12,12,14,0.06); }
//   .hero-card img { height: 420px; }
// }
// @media (max-width: 720px) {
//   .page-heading h1 { font-size: 2rem; }
//   .hero-card img { height: 320px; }
//   .hero-wrap { margin: 18px 0; }
// }
//       `;
//       document.head.appendChild(s);
//     }
//   }, []);

//   const filtered =
//     activeCategory === "All"
//       ? blogs
//       : blogs.filter((b) => b.category === activeCategory);

//   return (
//     <main className="blog-root" aria-label="Blog page">
//       <div className="blog-container">
//         <header className="page-heading" role="banner">
//           <h1>
//             Welcome to the <span>StayNest</span> India Hotels Blog
//           </h1>
//           <p>Explore the finest hotels, resorts, and heritage stays across India — curated just for you.</p>
//         </header>

//         <section className="hero-wrap" aria-labelledby="featured-title">
//           {/* main large hero image on left, caption on right for wide screens */}
//           <div className="hero-card" role="img" aria-label="Udaipur palace image">
//             <img src="https://media-cdn.tripadvisor.com/media/photo-s/22/2e/e2/dc/swaroop-vilas-boutique.jpg" alt="Udaipur Royal Hotel" />
//           </div>

//           <aside className="hero-caption" aria-hidden="false">
//             <h2 id="featured-title">Experience Royal Stays in Udaipur</h2>
//             <p>Stay like a king in the palaces of Udaipur. Discover heritage hotels that combine luxury with Indian culture.</p>
//             <div style={{ marginTop: 18 }}>
//               <Link to="/blog/udaipur-royal" className="read-btn" style={{ textDecoration: "none" }}>
//                 Read More &nbsp; <span style={{ opacity: 0.9 }}>→</span>
//               </Link>
//             </div>
//           </aside>
//         </section>

//         <div className="categories" role="tablist" aria-label="Categories">
//           {categories.map((c) => (
//             <button
//               key={c}
//               className={`cat-btn ${c === activeCategory ? "active" : ""}`}
//               onClick={() => setActiveCategory(c)}
//               aria-pressed={c === activeCategory}
//             >
//               {c}
//             </button>
//           ))}
//         </div>

//         <section className="blog-grid" aria-live="polite">
//           {filtered.map((b) => (
//             <article key={b.id} className="blog-card" aria-labelledby={`blog-${b.id}-title`}>
//               <img src={b.img} alt={b.title} />
//               <div className="card-body">
//                 <h3 id={`blog-${b.id}-title`}>{b.title}</h3>
//                 <p>{b.desc}</p>
//                 <Link className="read-btn" to={`/blog/${b.id}`}>Read More</Link>
//               </div>
//             </article>
//           ))}
//         </section>

//         <div className="blog-note">© 2025 StayNest. All rights reserved.</div>
//       </div>
//     </main>
//   );
// }




// import React, { useState } from 'react';
// import './Blog.css'; // We'll create this CSS file

// const Blog = () => {
//   const [activeCategory, setActiveCategory] = useState('All');

//   const blogs = [
//     {id:1, title:'Royal Heritage Hotels of Jaipur', desc:'Step into the royal past with luxury heritage hotels in Jaipur.', category:'Heritage', img:'https://s7ap1.scene7.com/is/image/incredibleindia/hawa-mahal-jaipur-rajasthan-city-1-hero?qlt=82&ts=1742200253577'},
//     {id:2, title:'Beach Resorts in Goa', desc:'Relax on the sunny beaches of Goa while staying at top beach resorts.', category:'Beach', img:'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400&h=250&fit=crop'},
//     {id:3, title:'Luxury Stays in Mumbai', desc:'Discover Mumbai\'s top luxury hotels for a premium city experience.', category:'Luxury', img:'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=400&h=250&fit=crop'},
//     {id:4, title:'Budget Hotels in Delhi', desc:'Affordable stays with great amenities in India\'s capital city.', category:'Budget', img:'https://www.jaypeehotels.com/images/hotelpic.jpg'},
//     {id:5, title:'Palace Hotels in Udaipur', desc:'Live like royalty in Udaipur\'s majestic palace hotels.', category:'Heritage', img:'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=250&fit=crop'},
//     {id:6, title:'Luxury Hotels in Bengaluru', desc:'Experience modern luxury and comfort in the tech city of Bengaluru.', category:'Luxury', img:'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=250&fit=crop'},
//     {id:7, title:'Hilltop Hotels in Manali', desc:'Enjoy serene views and cozy stays in the mountains of Manali.', category:'Luxury', img:'https://images.unsplash.com/photo-1589553416264-f586c40f51cb?w=400&h=250&fit=crop'}
//   ];

//   const filteredBlogs = activeCategory === 'All' 
//     ? blogs 
//     : blogs.filter(blog => blog.category === activeCategory);

//   const categories = ['All', 'Luxury', 'Budget', 'Heritage', 'Beach'];

//   return (
//     <div className="blog-page">
//       {/* Top Bar */}
//       <div className="top-bar">
//         <div className="top-bar-content">
//           <div>Welcome to StayNest - Book your perfect stay today!</div>
//           <div>Contact: support@staynest.com</div>
//         </div>
//       </div>

//       {/* Centered Heading */}
//       <section className="page-heading">
//         <h1>Welcome to the <span>StayNest</span> India Hotels Blog</h1>
//         <p>Explore the finest hotels, resorts, and heritage stays across India — curated just for you.</p>
//       </section>

//       <div className="container">
//         {/* Hero Featured Blog */}
//         <div className="hero">
//           <img src="https://media-cdn.tripadvisor.com/media/photo-s/22/2e/e2/dc/swaroop-vilas-boutique.jpg" alt="Udaipur Royal Hotel" />
//           <div className="hero-content">
//             <h2>Experience Royal Stays in Udaipur</h2>
//             <p>Stay like a king in the palaces of Udaipur. Discover heritage hotels that combine luxury with Indian culture.</p>
//             <a href="#">Read More <i className="fas fa-arrow-right"></i></a>
//           </div>
//         </div>

//         {/* Categories */}
//         <div className="categories">
//           {categories.map(category => (
//             <button
//               key={category}
//               className={activeCategory === category ? 'active' : ''}
//               onClick={() => setActiveCategory(category)}
//             >
//               {category}
//             </button>
//           ))}
//         </div>

//         {/* Blog Cards */}
//         <div className="blog-grid">
//           {filteredBlogs.map(blog => (
//             <div key={blog.id} className="blog-card">
//               <img src={blog.img} alt={blog.title} />
//               <div className="blog-content">
//                 <h3>{blog.title}</h3>
//                 <p>{blog.desc}</p>
//                 <a href="#" className="btn">Read More <i className="fas fa-arrow-right"></i></a>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       <footer>
//         <p>© 2025 StayNest. All rights reserved.</p>
//       </footer>
//     </div>
//   );
// };

// export default Blog;










import React, { useState } from 'react';
import './Blog.css';

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const blogs = [
    {id:1, title:'Royal Heritage Hotels of Jaipur', desc:'Step into the royal past with luxury heritage hotels in Jaipur.', category:'Heritage', img:'https://s7ap1.scene7.com/is/image/incredibleindia/hawa-mahal-jaipur-rajasthan-city-1-hero?qlt=82&ts=1742200253577'},
    {id:2, title:'Beach Resorts in Goa', desc:'Relax on the sunny beaches of Goa while staying at top beach resorts.', category:'Beach', img:'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400&h=250&fit=crop'},
    {id:3, title:'Luxury Stays in Mumbai', desc:'Discover Mumbai\'s top luxury hotels for a premium city experience.', category:'Luxury', img:'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=400&h=250&fit=crop'},
    {id:4, title:'Budget Hotels in Delhi', desc:'Affordable stays with great amenities in India\'s capital city.', category:'Budget', img:'https://www.jaypeehotels.com/images/hotelpic.jpg'},
    {id:5, title:'Palace Hotels in Udaipur', desc:'Live like royalty in Udaipur\'s majestic palace hotels.', category:'Heritage', img:'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=250&fit=crop'},
    {id:6, title:'Luxury Hotels in Bengaluru', desc:'Experience modern luxury and comfort in the tech city of Bengaluru.', category:'Luxury', img:'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=250&fit=crop'},
    {id:7, title:'Hilltop Hotels in Manali', desc:'Enjoy serene views and cozy stays in the mountains of Manali.', category:'Luxury', img:'https://images.unsplash.com/photo-1589553416264-f586c40f51cb?w=400&h=250&fit=crop'}
  ];

  const filteredBlogs = activeCategory === 'All' 
    ? blogs 
    : blogs.filter(blog => blog.category === activeCategory);

  const categories = ['All', 'Luxury', 'Budget', 'Heritage', 'Beach'];

  return (
    <div className="blog-page">
      {/* Centered Heading */}
      <section className="page-heading">
        <h1>Welcome to the <span>StayNest</span> India Hotels Blog</h1>
        <p>Explore the finest hotels, resorts, and heritage stays across India — curated just for you.</p>
      </section>

      <div className="container">
        {/* Hero Featured Blog */}
        <div className="hero">
          <img src="https://media-cdn.tripadvisor.com/media/photo-s/22/2e/e2/dc/swaroop-vilas-boutique.jpg" alt="Udaipur Royal Hotel" />
          <div className="hero-content">
            <h2>Experience Royal Stays in Udaipur</h2>
            <p>Stay like a king in the palaces of Udaipur. Discover heritage hotels that combine luxury with Indian culture.</p>
            <a href="#">Read More <i className="fas fa-arrow-right"></i></a>
          </div>
        </div>

        {/* Categories */}
        <div className="categories">
          {categories.map(category => (
            <button
              key={category}
              className={activeCategory === category ? 'active' : ''}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Blog Cards */}
        <div className="blog-grid">
          {filteredBlogs.map(blog => (
            <div key={blog.id} className="blog-card">
              <img src={blog.img} alt={blog.title} />
              <div className="blog-content">
                <h3>{blog.title}</h3>
                <p>{blog.desc}</p>
                <a href="#" className="btn">Read More <i className="fas fa-arrow-right"></i></a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <footer>
        <p>© 2025 StayNest. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Blog;










